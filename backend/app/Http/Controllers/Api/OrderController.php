<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $query = Order::with(['user:id,name,email','items.product:id,name,slug,image_url']);
        if (! $request->user()->isAdmin()) {
            $query->where('user_id', $request->user()->id);
        }
        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }
        return $query->latest()->paginate($request->integer('per_page', 50));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'shipping_address' => ['nullable','string','max:255'],
            'items' => ['required','array','min:1'],
            'items.*.product_id' => ['required','exists:products,id'],
            'items.*.quantity' => ['required','integer','min:1'],
        ]);

        $order = DB::transaction(function () use ($request, $data) {
            $total = 0; $lines = [];
            foreach ($data['items'] as $item) {
                $product = Product::lockForUpdate()->findOrFail($item['product_id']);
                if ($product->stock < $item['quantity']) {
                    throw ValidationException::withMessages([
                        'items' => ["Not enough stock for {$product->name} (available: {$product->stock})."],
                    ]);
                }
                $product->decrement('stock', $item['quantity']);
                $total += $product->price * $item['quantity'];
                $lines[] = ['product_id' => $product->id, 'quantity' => $item['quantity'], 'price' => $product->price];
            }
            $order = Order::create([
                'user_id' => $request->user()->id,
                'status' => 'pending',
                'total' => $total,
                'shipping_address' => $data['shipping_address'] ?? $request->user()->address,
            ]);
            $order->items()->createMany($lines);
            return $order;
        });

        return response()->json($order->load(['user:id,name,email','items.product:id,name,slug,image_url']), 201);
    }

    public function show(Request $request, Order $order)
    {
        if (! $request->user()->isAdmin() && $order->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden.'], 403);
        }
        return $order->load(['user:id,name,email,phone,address','items.product:id,name,slug,image_url']);
    }

    public function updateStatus(Request $request, Order $order)
    {
        $data = $request->validate([
            'status' => ['required','in:pending,processing,shipped,delivered,cancelled'],
        ]);
        if ($data['status'] === 'cancelled' && $order->status !== 'cancelled') {
            $this->restoreStock($order);
        }
        $order->update(['status' => $data['status']]);
        return $order->load(['user:id,name,email','items.product:id,name,slug,image_url']);
    }

    public function cancel(Request $request, Order $order)
    {
        if (! $request->user()->isAdmin() && $order->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden.'], 403);
        }
        if ($order->status === 'cancelled') {
            return response()->json(['message' => 'Order already cancelled.'], 422);
        }
        if (in_array($order->status, ['shipped','delivered'])) {
            return response()->json(['message' => 'Shipped or delivered orders cannot be cancelled.'], 422);
        }
        $this->restoreStock($order);
        $order->update(['status' => 'cancelled']);
        return $order->load(['user:id,name,email','items.product:id,name,slug,image_url']);
    }

    private function restoreStock(Order $order): void
    {
        DB::transaction(function () use ($order) {
            foreach ($order->items as $item) {
                Product::where('id', $item->product_id)->increment('stock', $item->quantity);
            }
        });
    }
}
