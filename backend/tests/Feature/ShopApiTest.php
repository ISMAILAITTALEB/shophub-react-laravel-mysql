<?php
namespace Tests\Feature;
use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ShopApiTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        return User::factory()->create(['role' => 'admin']);
    }
    private function customer(): User
    {
        return User::factory()->create(['role' => 'customer']);
    }
    private function product(array $attrs = []): Product
    {
        $category = Category::create(['name' => 'Electronics', 'slug' => 'electronics']);
        return Product::create(array_merge([
            'category_id' => $category->id, 'name' => 'Headphones', 'slug' => 'headphones',
            'description' => 'Nice', 'price' => 100, 'stock' => 10, 'is_active' => true,
        ], $attrs));
    }

    public function test_register_and_login(): void
    {
        $this->postJson('/api/register', [
            'name' => 'Test User', 'email' => 'test@example.com', 'password' => 'secret1',
        ])->assertCreated()->assertJsonStructure(['user', 'token']);

        $this->postJson('/api/login', [
            'email' => 'test@example.com', 'password' => 'secret1',
        ])->assertOk()->assertJsonStructure(['user', 'token']);

        $this->postJson('/api/login', [
            'email' => 'test@example.com', 'password' => 'wrong',
        ])->assertUnprocessable();
    }

    public function test_products_list_is_public(): void
    {
        $this->product();
        $this->getJson('/api/products')
            ->assertOk()
            ->assertJsonPath('data.0.name', 'Headphones');
        $this->getJson('/api/categories')->assertOk();
    }

    public function test_admin_can_create_product_but_customer_cannot(): void
    {
        $category = Category::create(['name' => 'Books', 'slug' => 'books']);
        $payload = ['category_id' => $category->id, 'name' => 'New Book', 'price' => 199, 'stock' => 5];

        $this->actingAs($this->customer(), 'sanctum')
            ->postJson('/api/products', $payload)->assertForbidden();

        $this->actingAs($this->admin(), 'sanctum')
            ->postJson('/api/products', $payload)
            ->assertCreated()->assertJsonPath('name', 'New Book');
    }

    public function test_guest_cannot_create_product(): void
    {
        $category = Category::create(['name' => 'Books', 'slug' => 'books']);
        $this->postJson('/api/products', ['category_id' => $category->id, 'name' => 'X', 'price' => 10])
            ->assertUnauthorized();
    }

    public function test_customer_creates_order_decrements_stock_and_total_is_correct(): void
    {
        $product = $this->product(['price' => 250, 'stock' => 10]);

        $response = $this->actingAs($this->customer(), 'sanctum')
            ->postJson('/api/orders', [
                'shipping_address' => 'Casablanca',
                'items' => [['product_id' => $product->id, 'quantity' => 3]],
            ])->assertCreated();

        $response->assertJsonPath('total', '750.00');
        $this->assertSame(7, $product->fresh()->stock);
        $this->assertDatabaseHas('order_items', ['product_id' => $product->id, 'quantity' => 3]);
    }

    public function test_order_with_insufficient_stock_is_rejected(): void
    {
        $product = $this->product(['stock' => 1]);
        $this->actingAs($this->customer(), 'sanctum')
            ->postJson('/api/orders', ['items' => [['product_id' => $product->id, 'quantity' => 5]]])
            ->assertUnprocessable();
        $this->assertSame(1, $product->fresh()->stock);
    }

    public function test_dashboard_is_admin_only(): void
    {
        $this->product();
        $this->actingAs($this->customer(), 'sanctum')
            ->getJson('/api/dashboard')->assertForbidden();

        $this->actingAs($this->admin(), 'sanctum')
            ->getJson('/api/dashboard')
            ->assertOk()
            ->assertJsonStructure(['total_revenue','orders_count','products_count','customers_count','low_stock','recent_orders','sales_last_7_days']);
    }

    public function test_customer_sees_only_own_orders_and_cancel_restores_stock(): void
    {
        $product = $this->product(['stock' => 10]);
        $alice = $this->customer(); $bob = $this->customer();

        $orderId = $this->actingAs($alice, 'sanctum')
            ->postJson('/api/orders', ['items' => [['product_id' => $product->id, 'quantity' => 2]]])
            ->assertCreated()->json('id');
        $this->assertSame(8, $product->fresh()->stock);

        $this->actingAs($bob, 'sanctum')->getJson('/api/orders')
            ->assertOk()->assertJsonPath('total', 0);
        $this->actingAs($bob, 'sanctum')->getJson("/api/orders/{$orderId}")->assertForbidden();

        $this->actingAs($alice, 'sanctum')
            ->postJson("/api/orders/{$orderId}/cancel")
            ->assertOk()->assertJsonPath('status', 'cancelled');
        $this->assertSame(10, $product->fresh()->stock);
    }
}
