<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;

class DashboardController extends Controller
{
    public function index()
    {
        $sales = [];
        for ($i = 6; $i >= 0; $i--) {
            $day = now()->subDays($i);
            $sales[] = [
                'date' => $day->toDateString(),
                'label' => $day->format('D'),
                'revenue' => (float) Order::where('status','!=','cancelled')
                    ->whereDate('created_at', $day->toDateString())->sum('total'),
                'orders' => Order::whereDate('created_at', $day->toDateString())->count(),
            ];
        }
        return response()->json([
            'total_revenue' => (float) Order::where('status','!=','cancelled')->sum('total'),
            'orders_count' => Order::count(),
            'products_count' => Product::count(),
            'customers_count' => User::where('role','customer')->count(),
            'low_stock' => Product::with('category')->where('stock','<=',5)->orderBy('stock')->limit(8)->get(),
            'recent_orders' => Order::with('user:id,name,email')->latest()->limit(8)->get(),
            'sales_last_7_days' => $sales,
        ]);
    }
}
