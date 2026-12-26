<?php
namespace Database\Seeders;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\Review;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class ShopSeeder extends Seeder
{
    public function run(): void
    {
        mt_srand(42);

        $admin = User::updateOrCreate(
            ['email' => 'admin@shophub.ma'],
            ['name' => 'Ismail Ait taleb', 'password' => Hash::make('password'),
             'role' => 'admin', 'phone' => '+212 600-000000', 'address' => 'Casablanca, Morocco']
        );
        $ismail = User::updateOrCreate(
            ['email' => 'ismail@shophub.ma'],
            ['name' => 'Ismail Ait taleb', 'password' => Hash::make('password'),
             'role' => 'customer', 'phone' => '+212 611-111111', 'address' => 'Bd Mohammed V, Casablanca']
        );

        $customerNames = [
            'Yasmine El Amrani','Omar Benali','Sara Haddad','Mehdi Rami','Khadija Bennani',
            'Youssef El Fassi','Fatima Idrissi','Hamza Tazi','Salma Alaoui','Adam Berrada',
        ];
        $customers = [$ismail];
        foreach ($customerNames as $i => $name) {
            $customers[] = User::updateOrCreate(
                ['email' => Str::slug($name, '.').'@example.com'],
                ['name' => $name, 'password' => Hash::make('password'), 'role' => 'customer',
                 'phone' => '+212 6'.str_pad((string)(20000000 + $i * 111111), 8, '0'),
                 'address' => ['Casablanca','Rabat','Marrakech','Agadir','Tanger','Fès'][$i % 6].', Morocco']
            );
        }

        $categoryData = [
            ['Electronics', 'Phones, laptops, audio and accessories'],
            ['Home & Kitchen', 'Appliances and essentials for your home'],
            ['Fashion', 'Clothing, shoes and accessories'],
            ['Sports & Fitness', 'Gear for training and outdoor activities'],
            ['Beauty & Health', 'Skincare, grooming and wellness'],
            ['Books & Media', 'Books, games and entertainment'],
        ];
        $categories = [];
        foreach ($categoryData as [$name, $desc]) {
            $categories[$name] = Category::updateOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name, 'description' => $desc]
            );
        }

        // [category, name, price MAD, stock]
        $productData = [
            ['Electronics','Wireless Noise-Cancelling Headphones', 899, 42],
            ['Electronics','Smartphone X14 Pro 256GB', 6499, 18],
            ['Electronics','UltraBook Laptop 14" 16GB RAM', 9499, 9],
            ['Electronics','Bluetooth Portable Speaker', 449, 65],
            ['Electronics','Smart Watch Series 7', 1799, 27],
            ['Home & Kitchen','Espresso Coffee Machine', 1299, 14],
            ['Home & Kitchen','Air Fryer XL 5.5L', 799, 33],
            ['Home & Kitchen','Non-Stick Cookware Set 10 pcs', 649, 21],
            ['Home & Kitchen','Robot Vacuum Cleaner', 2199, 7],
            ['Fashion','Men\'s Leather Sneakers', 599, 48],
            ['Fashion','Women\'s Denim Jacket', 449, 36],
            ['Fashion','Classic Sunglasses UV400', 249, 80],
            ['Fashion','Canvas Backpack 20L', 349, 54],
            ['Sports & Fitness','Adjustable Dumbbell Set 24kg', 1099, 12],
            ['Sports & Fitness','Yoga Mat Pro 6mm', 199, 90],
            ['Sports & Fitness','Mountain Bike 27.5"', 3299, 5],
            ['Sports & Fitness','Fitness Resistance Bands Set', 149, 120],
            ['Beauty & Health','Argan Oil Hair Care Set', 279, 64],
            ['Beauty & Health','Electric Toothbrush Sonic', 399, 38],
            ['Beauty & Health','Vitamin C Face Serum 30ml', 229, 3],
            ['Books & Media','"Clean Code" — Robert C. Martin', 329, 25],
            ['Books & Media','"Atomic Habits" — James Clear', 199, 41],
            ['Books & Media','Wireless Game Controller', 549, 29],
            ['Books & Media','Board Game: Strategy Edition', 299, 16],
        ];
        $products = [];
        foreach ($productData as [$cat, $name, $price, $stock]) {
            $products[] = Product::updateOrCreate(
                ['slug' => Str::slug($name)],
                ['category_id' => $categories[$cat]->id, 'name' => $name,
                 'description' => $name.' — quality product from ShopHub, delivered anywhere in Morocco.',
                 'price' => $price, 'stock' => $stock, 'image_url' => null, 'is_active' => true]
            );
        }

        // Orders across the last 30 days (only create once)
        if (Order::count() === 0) {
            $statuses = ['delivered','delivered','delivered','shipped','processing','pending','cancelled'];
            for ($i = 0; $i < 30; $i++) {
                $customer = $customers[mt_rand(0, count($customers) - 1)];
                $itemCount = mt_rand(1, 3);
                $picked = [];
                $total = 0;
                for ($j = 0; $j < $itemCount; $j++) {
                    $product = $products[mt_rand(0, count($products) - 1)];
                    if (isset($picked[$product->id])) continue;
                    $qty = mt_rand(1, 2);
                    $picked[$product->id] = ['product_id' => $product->id, 'quantity' => $qty, 'price' => $product->price];
                    $total += $product->price * $qty;
                }
                $created = now()->subDays(mt_rand(0, 29))->subHours(mt_rand(0, 23));
                $order = Order::create([
                    'user_id' => $customer->id,
                    'status' => $statuses[mt_rand(0, count($statuses) - 1)],
                    'total' => $total,
                    'shipping_address' => $customer->address,
                ]);
                $order->items()->createMany(array_values($picked));
                $order->forceFill(['created_at' => $created, 'updated_at' => $created])->saveQuietly();
            }
        }

        if (Review::count() === 0) {
            $comments = ['Great quality, fast delivery!', 'Very satisfied with this purchase.',
                'Good value for money.', 'Exactly as described, recommended.',
                'Nice product, delivery took a bit long.', 'Excellent, I will order again.'];
            for ($i = 0; $i < 18; $i++) {
                Review::create([
                    'user_id' => $customers[mt_rand(0, count($customers) - 1)]->id,
                    'product_id' => $products[mt_rand(0, count($products) - 1)]->id,
                    'rating' => mt_rand(3, 5),
                    'comment' => $comments[mt_rand(0, count($comments) - 1)],
                ]);
            }
        }
    }
}
