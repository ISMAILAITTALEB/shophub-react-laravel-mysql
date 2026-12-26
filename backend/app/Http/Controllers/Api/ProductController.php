<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::with('category')->withAvg('reviews', 'rating')->withCount('reviews');
        if ($request->filled('search')) {
            $s = $request->input('search');
            $query->where(fn($q) => $q->where('name','like',"%$s%")->orWhere('description','like',"%$s%"));
        }
        if ($request->filled('category_id')) {
            $query->where('category_id', $request->integer('category_id'));
        }
        if ($request->filled('category')) {
            $query->whereHas('category', fn($q) => $q->where('slug', $request->input('category')));
        }
        if (! $request->boolean('all')) {
            $query->where('is_active', true);
        }
        return $query->latest()->paginate($request->integer('per_page', 24));
    }
    public function store(Request $request)
    {
        $data = $this->validated($request);
        $data['slug'] = $this->uniqueSlug($data['name']);
        return response()->json(Product::create($data)->load('category'), 201);
    }
    public function show(Product $product)
    {
        return $product->load('category')->loadAvg('reviews','rating')->loadCount('reviews');
    }
    public function update(Request $request, Product $product)
    {
        $data = $this->validated($request, partial: true);
        if (isset($data['name']) && $data['name'] !== $product->name) {
            $data['slug'] = $this->uniqueSlug($data['name'], $product->id);
        }
        $product->update($data);
        return $product->load('category');
    }
    public function destroy(Product $product)
    {
        $product->delete();
        return response()->json(['message' => 'Product deleted.']);
    }
    private function validated(Request $request, bool $partial = false): array
    {
        $req = $partial ? 'sometimes' : 'required';
        return $request->validate([
            'category_id' => [$req,'exists:categories,id'],
            'name' => [$req,'string','max:255'],
            'description' => ['nullable','string'],
            'price' => [$req,'numeric','min:0'],
            'stock' => ['nullable','integer','min:0'],
            'image_url' => ['nullable','string','max:2048'],
            'is_active' => ['nullable','boolean'],
        ]);
    }
    private function uniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $slug = Str::slug($name); $base = $slug; $i = 2;
        while (Product::where('slug', $slug)->when($ignoreId, fn($q) => $q->where('id','!=',$ignoreId))->exists()) {
            $slug = $base.'-'.$i++;
        }
        return $slug;
    }
}
