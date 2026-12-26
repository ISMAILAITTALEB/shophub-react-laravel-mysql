// Bundled demo data mirroring the Laravel seeder — used when the API is unreachable.
export const demoData = {
 "categories": [
  {
   "id": 1,
   "name": "Electronics",
   "slug": "electronics",
   "description": "Phones, laptops, audio and accessories",
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "products_count": 5,
   "image_url": "https://images.pexels.com/photos/3981749/pexels-photo-3981749.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
   "id": 2,
   "name": "Home & Kitchen",
   "slug": "home-kitchen",
   "description": "Appliances and essentials for your home",
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "products_count": 4,
   "image_url": "https://images.pexels.com/photos/6920443/pexels-photo-6920443.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
   "id": 3,
   "name": "Fashion",
   "slug": "fashion",
   "description": "Clothing, shoes and accessories",
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "products_count": 4,
   "image_url": "https://images.pexels.com/photos/11435536/pexels-photo-11435536.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
   "id": 4,
   "name": "Sports & Fitness",
   "slug": "sports-fitness",
   "description": "Gear for training and outdoor activities",
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "products_count": 4,
   "image_url": "https://images.pexels.com/photos/6455772/pexels-photo-6455772.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
   "id": 5,
   "name": "Beauty & Health",
   "slug": "beauty-health",
   "description": "Skincare, grooming and wellness",
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "products_count": 3,
   "image_url": "https://images.pexels.com/photos/6724353/pexels-photo-6724353.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
   "id": 6,
   "name": "Books & Media",
   "slug": "books-media",
   "description": "Books, games and entertainment",
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "products_count": 4,
   "image_url": "https://images.pexels.com/photos/3747468/pexels-photo-3747468.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
 ],
 "products": [
  {
   "id": 1,
   "category_id": 1,
   "name": "Wireless Noise-Cancelling Headphones",
   "slug": "wireless-noise-cancelling-headphones",
   "description": "Wireless Noise-Cancelling Headphones \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "899.00",
   "stock": 42,
   "image_url": "https://images.pexels.com/photos/7772548/pexels-photo-7772548.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "reviews_avg_rating": 3.3333333333333335,
   "reviews_count": 3,
   "category": {
    "id": 1,
    "name": "Electronics",
    "slug": "electronics",
    "description": "Phones, laptops, audio and accessories",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 2,
   "category_id": 1,
   "name": "Smartphone X14 Pro 256GB",
   "slug": "smartphone-x14-pro-256gb",
   "description": "Smartphone X14 Pro 256GB \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "6499.00",
   "stock": 18,
   "image_url": "https://images.pexels.com/photos/6751554/pexels-photo-6751554.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "reviews_avg_rating": null,
   "reviews_count": 0,
   "category": {
    "id": 1,
    "name": "Electronics",
    "slug": "electronics",
    "description": "Phones, laptops, audio and accessories",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 3,
   "category_id": 1,
   "name": "UltraBook Laptop 14\" 16GB RAM",
   "slug": "ultrabook-laptop-14-16gb-ram",
   "description": "UltraBook Laptop 14\" 16GB RAM \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "9499.00",
   "stock": 9,
   "image_url": "https://images.pexels.com/photos/27200831/pexels-photo-27200831/free-photo-of-bureau-werkplaats-laptop-computer.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "reviews_avg_rating": 4,
   "reviews_count": 2,
   "category": {
    "id": 1,
    "name": "Electronics",
    "slug": "electronics",
    "description": "Phones, laptops, audio and accessories",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 4,
   "category_id": 1,
   "name": "Bluetooth Portable Speaker",
   "slug": "bluetooth-portable-speaker",
   "description": "Bluetooth Portable Speaker \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "449.00",
   "stock": 65,
   "image_url": "https://images.pexels.com/photos/31683433/pexels-photo-31683433.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "reviews_avg_rating": 3,
   "reviews_count": 1,
   "category": {
    "id": 1,
    "name": "Electronics",
    "slug": "electronics",
    "description": "Phones, laptops, audio and accessories",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 5,
   "category_id": 1,
   "name": "Smart Watch Series 7",
   "slug": "smart-watch-series-7",
   "description": "Smart Watch Series 7 \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "1799.00",
   "stock": 27,
   "image_url": "https://images.pexels.com/photos/5081420/pexels-photo-5081420.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "reviews_avg_rating": null,
   "reviews_count": 0,
   "category": {
    "id": 1,
    "name": "Electronics",
    "slug": "electronics",
    "description": "Phones, laptops, audio and accessories",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 6,
   "category_id": 2,
   "name": "Espresso Coffee Machine",
   "slug": "espresso-coffee-machine",
   "description": "Espresso Coffee Machine \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "1299.00",
   "stock": 14,
   "image_url": "https://images.pexels.com/photos/4349957/pexels-photo-4349957.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "reviews_avg_rating": 4,
   "reviews_count": 1,
   "category": {
    "id": 2,
    "name": "Home & Kitchen",
    "slug": "home-kitchen",
    "description": "Appliances and essentials for your home",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 7,
   "category_id": 2,
   "name": "Air Fryer XL 5.5L",
   "slug": "air-fryer-xl-55l",
   "description": "Air Fryer XL 5.5L \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "799.00",
   "stock": 33,
   "image_url": "https://cleanplates.com/wp-content/uploads/Overcrow-Air-Fryer-Tips-Unsplash.jpg",
   "is_active": true,
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "reviews_avg_rating": null,
   "reviews_count": 0,
   "category": {
    "id": 2,
    "name": "Home & Kitchen",
    "slug": "home-kitchen",
    "description": "Appliances and essentials for your home",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 8,
   "category_id": 2,
   "name": "Non-Stick Cookware Set 10 pcs",
   "slug": "non-stick-cookware-set-10-pcs",
   "description": "Non-Stick Cookware Set 10 pcs \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "649.00",
   "stock": 21,
   "image_url": "https://images.pexels.com/photos/4509047/pexels-photo-4509047.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "reviews_avg_rating": null,
   "reviews_count": 0,
   "category": {
    "id": 2,
    "name": "Home & Kitchen",
    "slug": "home-kitchen",
    "description": "Appliances and essentials for your home",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 9,
   "category_id": 2,
   "name": "Robot Vacuum Cleaner",
   "slug": "robot-vacuum-cleaner",
   "description": "Robot Vacuum Cleaner \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "2199.00",
   "stock": 7,
   "image_url": "https://images.pexels.com/photos/8566427/pexels-photo-8566427.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "reviews_avg_rating": 4,
   "reviews_count": 1,
   "category": {
    "id": 2,
    "name": "Home & Kitchen",
    "slug": "home-kitchen",
    "description": "Appliances and essentials for your home",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 10,
   "category_id": 3,
   "name": "Men's Leather Sneakers",
   "slug": "mens-leather-sneakers",
   "description": "Men's Leather Sneakers \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "599.00",
   "stock": 48,
   "image_url": "https://images.pexels.com/photos/18202580/pexels-photo-18202580/free-photo-of-foot-of-a-person-wearing-a-white-shoe.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "reviews_avg_rating": null,
   "reviews_count": 0,
   "category": {
    "id": 3,
    "name": "Fashion",
    "slug": "fashion",
    "description": "Clothing, shoes and accessories",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 11,
   "category_id": 3,
   "name": "Women's Denim Jacket",
   "slug": "womens-denim-jacket",
   "description": "Women's Denim Jacket \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "449.00",
   "stock": 36,
   "image_url": "https://images.pexels.com/photos/36647222/pexels-photo-36647222/free-photo-of-retrat-casual-d-un-jove-amb-jaqueta-texana.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "reviews_avg_rating": 3,
   "reviews_count": 1,
   "category": {
    "id": 3,
    "name": "Fashion",
    "slug": "fashion",
    "description": "Clothing, shoes and accessories",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 12,
   "category_id": 3,
   "name": "Classic Sunglasses UV400",
   "slug": "classic-sunglasses-uv400",
   "description": "Classic Sunglasses UV400 \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "249.00",
   "stock": 80,
   "image_url": "https://images.pexels.com/photos/32942848/pexels-photo-32942848/free-photo-of-elegante-sorte-solbriller-pa-minimalistisk-baggrund.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:37.000000Z",
   "updated_at": "2026-12-26T15:53:37.000000Z",
   "reviews_avg_rating": 4,
   "reviews_count": 2,
   "category": {
    "id": 3,
    "name": "Fashion",
    "slug": "fashion",
    "description": "Clothing, shoes and accessories",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 13,
   "category_id": 3,
   "name": "Canvas Backpack 20L",
   "slug": "canvas-backpack-20l",
   "description": "Canvas Backpack 20L \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "349.00",
   "stock": 54,
   "image_url": "https://images.pexels.com/photos/18886236/pexels-photo-18886236.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:37.000000Z",
   "updated_at": "2026-12-26T15:53:37.000000Z",
   "reviews_avg_rating": null,
   "reviews_count": 0,
   "category": {
    "id": 3,
    "name": "Fashion",
    "slug": "fashion",
    "description": "Clothing, shoes and accessories",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 14,
   "category_id": 4,
   "name": "Adjustable Dumbbell Set 24kg",
   "slug": "adjustable-dumbbell-set-24kg",
   "description": "Adjustable Dumbbell Set 24kg \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "1099.00",
   "stock": 12,
   "image_url": "https://images.pexels.com/photos/8933589/pexels-photo-8933589.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:37.000000Z",
   "updated_at": "2026-12-26T15:53:37.000000Z",
   "reviews_avg_rating": null,
   "reviews_count": 0,
   "category": {
    "id": 4,
    "name": "Sports & Fitness",
    "slug": "sports-fitness",
    "description": "Gear for training and outdoor activities",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 15,
   "category_id": 4,
   "name": "Yoga Mat Pro 6mm",
   "slug": "yoga-mat-pro-6mm",
   "description": "Yoga Mat Pro 6mm \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "199.00",
   "stock": 90,
   "image_url": "https://images.pexels.com/photos/8437015/pexels-photo-8437015.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:37.000000Z",
   "updated_at": "2026-12-26T15:53:37.000000Z",
   "reviews_avg_rating": null,
   "reviews_count": 0,
   "category": {
    "id": 4,
    "name": "Sports & Fitness",
    "slug": "sports-fitness",
    "description": "Gear for training and outdoor activities",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 16,
   "category_id": 4,
   "name": "Mountain Bike 27.5\"",
   "slug": "mountain-bike-275",
   "description": "Mountain Bike 27.5\" \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "3299.00",
   "stock": 5,
   "image_url": "https://images.pexels.com/photos/7614428/pexels-photo-7614428.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:37.000000Z",
   "updated_at": "2026-12-26T15:53:37.000000Z",
   "reviews_avg_rating": 3,
   "reviews_count": 1,
   "category": {
    "id": 4,
    "name": "Sports & Fitness",
    "slug": "sports-fitness",
    "description": "Gear for training and outdoor activities",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 17,
   "category_id": 4,
   "name": "Fitness Resistance Bands Set",
   "slug": "fitness-resistance-bands-set",
   "description": "Fitness Resistance Bands Set \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "149.00",
   "stock": 120,
   "image_url": "https://images.pexels.com/photos/12859461/pexels-photo-12859461.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:37.000000Z",
   "updated_at": "2026-12-26T15:53:37.000000Z",
   "reviews_avg_rating": 4,
   "reviews_count": 1,
   "category": {
    "id": 4,
    "name": "Sports & Fitness",
    "slug": "sports-fitness",
    "description": "Gear for training and outdoor activities",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 18,
   "category_id": 5,
   "name": "Argan Oil Hair Care Set",
   "slug": "argan-oil-hair-care-set",
   "description": "Argan Oil Hair Care Set \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "279.00",
   "stock": 64,
   "image_url": "https://images.pexels.com/photos/30408324/pexels-photo-30408324.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:37.000000Z",
   "updated_at": "2026-12-26T15:53:37.000000Z",
   "reviews_avg_rating": 4,
   "reviews_count": 1,
   "category": {
    "id": 5,
    "name": "Beauty & Health",
    "slug": "beauty-health",
    "description": "Skincare, grooming and wellness",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 19,
   "category_id": 5,
   "name": "Electric Toothbrush Sonic",
   "slug": "electric-toothbrush-sonic",
   "description": "Electric Toothbrush Sonic \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "399.00",
   "stock": 38,
   "image_url": "https://vsreports.com/wp-content/uploads/2025/04/goby-kW1dP_AALDI-unsplash.jpg",
   "is_active": true,
   "created_at": "2026-12-26T15:53:37.000000Z",
   "updated_at": "2026-12-26T15:53:37.000000Z",
   "reviews_avg_rating": 4,
   "reviews_count": 1,
   "category": {
    "id": 5,
    "name": "Beauty & Health",
    "slug": "beauty-health",
    "description": "Skincare, grooming and wellness",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 20,
   "category_id": 5,
   "name": "Vitamin C Face Serum 30ml",
   "slug": "vitamin-c-face-serum-30ml",
   "description": "Vitamin C Face Serum 30ml \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "229.00",
   "stock": 3,
   "image_url": "https://images.pexels.com/photos/11159157/pexels-photo-11159157.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:37.000000Z",
   "updated_at": "2026-12-26T15:53:37.000000Z",
   "reviews_avg_rating": null,
   "reviews_count": 0,
   "category": {
    "id": 5,
    "name": "Beauty & Health",
    "slug": "beauty-health",
    "description": "Skincare, grooming and wellness",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 21,
   "category_id": 6,
   "name": "\"Clean Code\" \u2014 Robert C. Martin",
   "slug": "clean-code-robert-c-martin",
   "description": "\"Clean Code\" \u2014 Robert C. Martin \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "329.00",
   "stock": 25,
   "image_url": "https://images.pexels.com/photos/23833967/pexels-photo-23833967.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:37.000000Z",
   "updated_at": "2026-12-26T15:53:37.000000Z",
   "reviews_avg_rating": 4,
   "reviews_count": 1,
   "category": {
    "id": 6,
    "name": "Books & Media",
    "slug": "books-media",
    "description": "Books, games and entertainment",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 22,
   "category_id": 6,
   "name": "\"Atomic Habits\" \u2014 James Clear",
   "slug": "atomic-habits-james-clear",
   "description": "\"Atomic Habits\" \u2014 James Clear \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "199.00",
   "stock": 41,
   "image_url": "https://images.pexels.com/photos/6633702/pexels-photo-6633702.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:37.000000Z",
   "updated_at": "2026-12-26T15:53:37.000000Z",
   "reviews_avg_rating": 3,
   "reviews_count": 1,
   "category": {
    "id": 6,
    "name": "Books & Media",
    "slug": "books-media",
    "description": "Books, games and entertainment",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 23,
   "category_id": 6,
   "name": "Wireless Game Controller",
   "slug": "wireless-game-controller",
   "description": "Wireless Game Controller \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "549.00",
   "stock": 29,
   "image_url": "https://images.pexels.com/photos/29650302/pexels-photo-29650302.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:37.000000Z",
   "updated_at": "2026-12-26T15:53:37.000000Z",
   "reviews_avg_rating": 4,
   "reviews_count": 1,
   "category": {
    "id": 6,
    "name": "Books & Media",
    "slug": "books-media",
    "description": "Books, games and entertainment",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  },
  {
   "id": 24,
   "category_id": 6,
   "name": "Board Game: Strategy Edition",
   "slug": "board-game-strategy-edition",
   "description": "Board Game: Strategy Edition \u2014 quality product from ShopHub, delivered anywhere in Morocco.",
   "price": "299.00",
   "stock": 16,
   "image_url": "https://images.pexels.com/photos/4114595/pexels-photo-4114595.jpeg?auto=compress&cs=tinysrgb&w=800",
   "is_active": true,
   "created_at": "2026-12-26T15:53:37.000000Z",
   "updated_at": "2026-12-26T15:53:37.000000Z",
   "reviews_avg_rating": null,
   "reviews_count": 0,
   "category": {
    "id": 6,
    "name": "Books & Media",
    "slug": "books-media",
    "description": "Books, games and entertainment",
    "created_at": "2026-12-26T15:53:36.000000Z",
    "updated_at": "2026-12-26T15:53:36.000000Z"
   }
  }
 ],
 "orders": [
  {
   "id": 16,
   "user_id": 3,
   "status": "cancelled",
   "total": "2748.00",
   "shipping_address": "Casablanca, Morocco",
   "created_at": "2026-12-25T23:53:40.000000Z",
   "updated_at": "2026-12-25T23:53:40.000000Z",
   "user": {
    "id": 3,
    "name": "Yasmine El Amrani",
    "email": "yasmine.el.amrani@example.com"
   },
   "items": [
    {
     "id": 29,
     "order_id": 16,
     "product_id": 23,
     "quantity": 1,
     "price": "549.00",
     "created_at": "2026-12-26T15:53:40.000000Z",
     "updated_at": "2026-12-26T15:53:40.000000Z",
     "product": {
      "id": 23,
      "name": "Wireless Game Controller",
      "slug": "wireless-game-controller",
      "image_url": "https://images.pexels.com/photos/29650302/pexels-photo-29650302.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 30,
     "order_id": 16,
     "product_id": 9,
     "quantity": 1,
     "price": "2199.00",
     "created_at": "2026-12-26T15:53:40.000000Z",
     "updated_at": "2026-12-26T15:53:40.000000Z",
     "product": {
      "id": 9,
      "name": "Robot Vacuum Cleaner",
      "slug": "robot-vacuum-cleaner",
      "image_url": "https://images.pexels.com/photos/8566427/pexels-photo-8566427.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 18,
   "user_id": 11,
   "status": "processing",
   "total": "2296.00",
   "shipping_address": "Marrakech, Morocco",
   "created_at": "2026-12-25T20:53:40.000000Z",
   "updated_at": "2026-12-25T20:53:40.000000Z",
   "user": {
    "id": 11,
    "name": "Salma Alaoui",
    "email": "salma.alaoui@example.com"
   },
   "items": [
    {
     "id": 34,
     "order_id": 18,
     "product_id": 13,
     "quantity": 2,
     "price": "349.00",
     "created_at": "2026-12-26T15:53:40.000000Z",
     "updated_at": "2026-12-26T15:53:40.000000Z",
     "product": {
      "id": 13,
      "name": "Canvas Backpack 20L",
      "slug": "canvas-backpack-20l",
      "image_url": "https://images.pexels.com/photos/18886236/pexels-photo-18886236.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 35,
     "order_id": 18,
     "product_id": 7,
     "quantity": 2,
     "price": "799.00",
     "created_at": "2026-12-26T15:53:40.000000Z",
     "updated_at": "2026-12-26T15:53:40.000000Z",
     "product": {
      "id": 7,
      "name": "Air Fryer XL 5.5L",
      "slug": "air-fryer-xl-55l",
      "image_url": "https://cleanplates.com/wp-content/uploads/Overcrow-Air-Fryer-Tips-Unsplash.jpg"
     }
    }
   ]
  },
  {
   "id": 7,
   "user_id": 6,
   "status": "pending",
   "total": "2548.00",
   "shipping_address": "Agadir, Morocco",
   "created_at": "2026-12-25T19:53:38.000000Z",
   "updated_at": "2026-12-25T19:53:38.000000Z",
   "user": {
    "id": 6,
    "name": "Mehdi Rami",
    "email": "mehdi.rami@example.com"
   },
   "items": [
    {
     "id": 13,
     "order_id": 7,
     "product_id": 9,
     "quantity": 1,
     "price": "2199.00",
     "created_at": "2026-12-26T15:53:38.000000Z",
     "updated_at": "2026-12-26T15:53:38.000000Z",
     "product": {
      "id": 9,
      "name": "Robot Vacuum Cleaner",
      "slug": "robot-vacuum-cleaner",
      "image_url": "https://images.pexels.com/photos/8566427/pexels-photo-8566427.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 14,
     "order_id": 7,
     "product_id": 13,
     "quantity": 1,
     "price": "349.00",
     "created_at": "2026-12-26T15:53:38.000000Z",
     "updated_at": "2026-12-26T15:53:38.000000Z",
     "product": {
      "id": 13,
      "name": "Canvas Backpack 20L",
      "slug": "canvas-backpack-20l",
      "image_url": "https://images.pexels.com/photos/18886236/pexels-photo-18886236.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 29,
   "user_id": 10,
   "status": "delivered",
   "total": "9499.00",
   "shipping_address": "Rabat, Morocco",
   "created_at": "2026-12-23T11:53:42.000000Z",
   "updated_at": "2026-12-23T11:53:42.000000Z",
   "user": {
    "id": 10,
    "name": "Hamza Tazi",
    "email": "hamza.tazi@example.com"
   },
   "items": [
    {
     "id": 59,
     "order_id": 29,
     "product_id": 3,
     "quantity": 1,
     "price": "9499.00",
     "created_at": "2026-12-26T15:53:42.000000Z",
     "updated_at": "2026-12-26T15:53:42.000000Z",
     "product": {
      "id": 3,
      "name": "UltraBook Laptop 14\" 16GB RAM",
      "slug": "ultrabook-laptop-14-16gb-ram",
      "image_url": "https://images.pexels.com/photos/27200831/pexels-photo-27200831/free-photo-of-bureau-werkplaats-laptop-computer.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 8,
   "user_id": 5,
   "status": "delivered",
   "total": "1465.00",
   "shipping_address": "Marrakech, Morocco",
   "created_at": "2026-12-22T14:53:38.000000Z",
   "updated_at": "2026-12-22T14:53:38.000000Z",
   "user": {
    "id": 5,
    "name": "Sara Haddad",
    "email": "sara.haddad@example.com"
   },
   "items": [
    {
     "id": 15,
     "order_id": 8,
     "product_id": 4,
     "quantity": 1,
     "price": "449.00",
     "created_at": "2026-12-26T15:53:38.000000Z",
     "updated_at": "2026-12-26T15:53:38.000000Z",
     "product": {
      "id": 4,
      "name": "Bluetooth Portable Speaker",
      "slug": "bluetooth-portable-speaker",
      "image_url": "https://images.pexels.com/photos/31683433/pexels-photo-31683433.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 16,
     "order_id": 8,
     "product_id": 20,
     "quantity": 2,
     "price": "229.00",
     "created_at": "2026-12-26T15:53:38.000000Z",
     "updated_at": "2026-12-26T15:53:38.000000Z",
     "product": {
      "id": 20,
      "name": "Vitamin C Face Serum 30ml",
      "slug": "vitamin-c-face-serum-30ml",
      "image_url": "https://images.pexels.com/photos/11159157/pexels-photo-11159157.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 17,
     "order_id": 8,
     "product_id": 18,
     "quantity": 2,
     "price": "279.00",
     "created_at": "2026-12-26T15:53:39.000000Z",
     "updated_at": "2026-12-26T15:53:39.000000Z",
     "product": {
      "id": 18,
      "name": "Argan Oil Hair Care Set",
      "slug": "argan-oil-hair-care-set",
      "image_url": "https://images.pexels.com/photos/30408324/pexels-photo-30408324.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 28,
   "user_id": 12,
   "status": "delivered",
   "total": "1528.00",
   "shipping_address": "Agadir, Morocco",
   "created_at": "2026-12-21T21:53:42.000000Z",
   "updated_at": "2026-12-21T21:53:42.000000Z",
   "user": {
    "id": 12,
    "name": "Adam Berrada",
    "email": "adam.berrada@example.com"
   },
   "items": [
    {
     "id": 57,
     "order_id": 28,
     "product_id": 6,
     "quantity": 1,
     "price": "1299.00",
     "created_at": "2026-12-26T15:53:42.000000Z",
     "updated_at": "2026-12-26T15:53:42.000000Z",
     "product": {
      "id": 6,
      "name": "Espresso Coffee Machine",
      "slug": "espresso-coffee-machine",
      "image_url": "https://images.pexels.com/photos/4349957/pexels-photo-4349957.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 58,
     "order_id": 28,
     "product_id": 20,
     "quantity": 1,
     "price": "229.00",
     "created_at": "2026-12-26T15:53:42.000000Z",
     "updated_at": "2026-12-26T15:53:42.000000Z",
     "product": {
      "id": 20,
      "name": "Vitamin C Face Serum 30ml",
      "slug": "vitamin-c-face-serum-30ml",
      "image_url": "https://images.pexels.com/photos/11159157/pexels-photo-11159157.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 11,
   "user_id": 9,
   "status": "shipped",
   "total": "896.00",
   "shipping_address": "Casablanca, Morocco",
   "created_at": "2026-12-21T14:53:39.000000Z",
   "updated_at": "2026-12-21T14:53:39.000000Z",
   "user": {
    "id": 9,
    "name": "Fatima Idrissi",
    "email": "fatima.idrissi@example.com"
   },
   "items": [
    {
     "id": 20,
     "order_id": 11,
     "product_id": 12,
     "quantity": 2,
     "price": "249.00",
     "created_at": "2026-12-26T15:53:39.000000Z",
     "updated_at": "2026-12-26T15:53:39.000000Z",
     "product": {
      "id": 12,
      "name": "Classic Sunglasses UV400",
      "slug": "classic-sunglasses-uv400",
      "image_url": "https://images.pexels.com/photos/32942848/pexels-photo-32942848/free-photo-of-elegante-sorte-solbriller-pa-minimalistisk-baggrund.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 21,
     "order_id": 11,
     "product_id": 22,
     "quantity": 2,
     "price": "199.00",
     "created_at": "2026-12-26T15:53:39.000000Z",
     "updated_at": "2026-12-26T15:53:39.000000Z",
     "product": {
      "id": 22,
      "name": "\"Atomic Habits\" \u2014 James Clear",
      "slug": "atomic-habits-james-clear",
      "image_url": "https://images.pexels.com/photos/6633702/pexels-photo-6633702.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 2,
   "user_id": 3,
   "status": "delivered",
   "total": "12798.00",
   "shipping_address": "Casablanca, Morocco",
   "created_at": "2026-12-21T08:53:37.000000Z",
   "updated_at": "2026-12-21T08:53:37.000000Z",
   "user": {
    "id": 3,
    "name": "Yasmine El Amrani",
    "email": "yasmine.el.amrani@example.com"
   },
   "items": [
    {
     "id": 3,
     "order_id": 2,
     "product_id": 3,
     "quantity": 1,
     "price": "9499.00",
     "created_at": "2026-12-26T15:53:37.000000Z",
     "updated_at": "2026-12-26T15:53:37.000000Z",
     "product": {
      "id": 3,
      "name": "UltraBook Laptop 14\" 16GB RAM",
      "slug": "ultrabook-laptop-14-16gb-ram",
      "image_url": "https://images.pexels.com/photos/27200831/pexels-photo-27200831/free-photo-of-bureau-werkplaats-laptop-computer.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 4,
     "order_id": 2,
     "product_id": 16,
     "quantity": 1,
     "price": "3299.00",
     "created_at": "2026-12-26T15:53:37.000000Z",
     "updated_at": "2026-12-26T15:53:37.000000Z",
     "product": {
      "id": 16,
      "name": "Mountain Bike 27.5\"",
      "slug": "mountain-bike-275",
      "image_url": "https://images.pexels.com/photos/7614428/pexels-photo-7614428.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 17,
   "user_id": 3,
   "status": "delivered",
   "total": "10296.00",
   "shipping_address": "Casablanca, Morocco",
   "created_at": "2026-12-19T05:53:40.000000Z",
   "updated_at": "2026-12-19T05:53:40.000000Z",
   "user": {
    "id": 3,
    "name": "Yasmine El Amrani",
    "email": "yasmine.el.amrani@example.com"
   },
   "items": [
    {
     "id": 31,
     "order_id": 17,
     "product_id": 24,
     "quantity": 2,
     "price": "299.00",
     "created_at": "2026-12-26T15:53:40.000000Z",
     "updated_at": "2026-12-26T15:53:40.000000Z",
     "product": {
      "id": 24,
      "name": "Board Game: Strategy Edition",
      "slug": "board-game-strategy-edition",
      "image_url": "https://images.pexels.com/photos/4114595/pexels-photo-4114595.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 32,
     "order_id": 17,
     "product_id": 15,
     "quantity": 1,
     "price": "199.00",
     "created_at": "2026-12-26T15:53:40.000000Z",
     "updated_at": "2026-12-26T15:53:40.000000Z",
     "product": {
      "id": 15,
      "name": "Yoga Mat Pro 6mm",
      "slug": "yoga-mat-pro-6mm",
      "image_url": "https://images.pexels.com/photos/8437015/pexels-photo-8437015.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 33,
     "order_id": 17,
     "product_id": 3,
     "quantity": 1,
     "price": "9499.00",
     "created_at": "2026-12-26T15:53:40.000000Z",
     "updated_at": "2026-12-26T15:53:40.000000Z",
     "product": {
      "id": 3,
      "name": "UltraBook Laptop 14\" 16GB RAM",
      "slug": "ultrabook-laptop-14-16gb-ram",
      "image_url": "https://images.pexels.com/photos/27200831/pexels-photo-27200831/free-photo-of-bureau-werkplaats-laptop-computer.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 19,
   "user_id": 4,
   "status": "pending",
   "total": "5296.00",
   "shipping_address": "Rabat, Morocco",
   "created_at": "2026-12-18T09:53:40.000000Z",
   "updated_at": "2026-12-18T09:53:40.000000Z",
   "user": {
    "id": 4,
    "name": "Omar Benali",
    "email": "omar.benali@example.com"
   },
   "items": [
    {
     "id": 36,
     "order_id": 19,
     "product_id": 4,
     "quantity": 2,
     "price": "449.00",
     "created_at": "2026-12-26T15:53:41.000000Z",
     "updated_at": "2026-12-26T15:53:41.000000Z",
     "product": {
      "id": 4,
      "name": "Bluetooth Portable Speaker",
      "slug": "bluetooth-portable-speaker",
      "image_url": "https://images.pexels.com/photos/31683433/pexels-photo-31683433.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 37,
     "order_id": 19,
     "product_id": 9,
     "quantity": 2,
     "price": "2199.00",
     "created_at": "2026-12-26T15:53:41.000000Z",
     "updated_at": "2026-12-26T15:53:41.000000Z",
     "product": {
      "id": 9,
      "name": "Robot Vacuum Cleaner",
      "slug": "robot-vacuum-cleaner",
      "image_url": "https://images.pexels.com/photos/8566427/pexels-photo-8566427.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 5,
   "user_id": 7,
   "status": "processing",
   "total": "1997.00",
   "shipping_address": "Tanger, Morocco",
   "created_at": "2026-12-17T12:53:38.000000Z",
   "updated_at": "2026-12-17T12:53:38.000000Z",
   "user": {
    "id": 7,
    "name": "Khadija Bennani",
    "email": "khadija.bennani@example.com"
   },
   "items": [
    {
     "id": 9,
     "order_id": 5,
     "product_id": 19,
     "quantity": 1,
     "price": "399.00",
     "created_at": "2026-12-26T15:53:38.000000Z",
     "updated_at": "2026-12-26T15:53:38.000000Z",
     "product": {
      "id": 19,
      "name": "Electric Toothbrush Sonic",
      "slug": "electric-toothbrush-sonic",
      "image_url": "https://vsreports.com/wp-content/uploads/2025/04/goby-kW1dP_AALDI-unsplash.jpg"
     }
    },
    {
     "id": 10,
     "order_id": 5,
     "product_id": 7,
     "quantity": 2,
     "price": "799.00",
     "created_at": "2026-12-26T15:53:38.000000Z",
     "updated_at": "2026-12-26T15:53:38.000000Z",
     "product": {
      "id": 7,
      "name": "Air Fryer XL 5.5L",
      "slug": "air-fryer-xl-55l",
      "image_url": "https://cleanplates.com/wp-content/uploads/Overcrow-Air-Fryer-Tips-Unsplash.jpg"
     }
    }
   ]
  },
  {
   "id": 6,
   "user_id": 7,
   "status": "delivered",
   "total": "1996.00",
   "shipping_address": "Tanger, Morocco",
   "created_at": "2026-12-16T12:53:38.000000Z",
   "updated_at": "2026-12-16T12:53:38.000000Z",
   "user": {
    "id": 7,
    "name": "Khadija Bennani",
    "email": "khadija.bennani@example.com"
   },
   "items": [
    {
     "id": 11,
     "order_id": 6,
     "product_id": 22,
     "quantity": 2,
     "price": "199.00",
     "created_at": "2026-12-26T15:53:38.000000Z",
     "updated_at": "2026-12-26T15:53:38.000000Z",
     "product": {
      "id": 22,
      "name": "\"Atomic Habits\" \u2014 James Clear",
      "slug": "atomic-habits-james-clear",
      "image_url": "https://images.pexels.com/photos/6633702/pexels-photo-6633702.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 12,
     "order_id": 6,
     "product_id": 7,
     "quantity": 2,
     "price": "799.00",
     "created_at": "2026-12-26T15:53:38.000000Z",
     "updated_at": "2026-12-26T15:53:38.000000Z",
     "product": {
      "id": 7,
      "name": "Air Fryer XL 5.5L",
      "slug": "air-fryer-xl-55l",
      "image_url": "https://cleanplates.com/wp-content/uploads/Overcrow-Air-Fryer-Tips-Unsplash.jpg"
     }
    }
   ]
  },
  {
   "id": 24,
   "user_id": 2,
   "status": "delivered",
   "total": "10647.00",
   "shipping_address": "Bd Mohammed V, Casablanca",
   "created_at": "2026-12-15T11:53:41.000000Z",
   "updated_at": "2026-12-15T11:53:41.000000Z",
   "user": {
    "id": 2,
    "name": "Ismail Ait taleb",
    "email": "ismail@shophub.ma"
   },
   "items": [
    {
     "id": 47,
     "order_id": 24,
     "product_id": 7,
     "quantity": 1,
     "price": "799.00",
     "created_at": "2026-12-26T15:53:41.000000Z",
     "updated_at": "2026-12-26T15:53:41.000000Z",
     "product": {
      "id": 7,
      "name": "Air Fryer XL 5.5L",
      "slug": "air-fryer-xl-55l",
      "image_url": "https://cleanplates.com/wp-content/uploads/Overcrow-Air-Fryer-Tips-Unsplash.jpg"
     }
    },
    {
     "id": 48,
     "order_id": 24,
     "product_id": 13,
     "quantity": 1,
     "price": "349.00",
     "created_at": "2026-12-26T15:53:41.000000Z",
     "updated_at": "2026-12-26T15:53:41.000000Z",
     "product": {
      "id": 13,
      "name": "Canvas Backpack 20L",
      "slug": "canvas-backpack-20l",
      "image_url": "https://images.pexels.com/photos/18886236/pexels-photo-18886236.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 49,
     "order_id": 24,
     "product_id": 3,
     "quantity": 1,
     "price": "9499.00",
     "created_at": "2026-12-26T15:53:42.000000Z",
     "updated_at": "2026-12-26T15:53:42.000000Z",
     "product": {
      "id": 3,
      "name": "UltraBook Laptop 14\" 16GB RAM",
      "slug": "ultrabook-laptop-14-16gb-ram",
      "image_url": "https://images.pexels.com/photos/27200831/pexels-photo-27200831/free-photo-of-bureau-werkplaats-laptop-computer.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 9,
   "user_id": 6,
   "status": "delivered",
   "total": "229.00",
   "shipping_address": "Agadir, Morocco",
   "created_at": "2026-12-15T09:53:39.000000Z",
   "updated_at": "2026-12-15T09:53:39.000000Z",
   "user": {
    "id": 6,
    "name": "Mehdi Rami",
    "email": "mehdi.rami@example.com"
   },
   "items": [
    {
     "id": 18,
     "order_id": 9,
     "product_id": 20,
     "quantity": 1,
     "price": "229.00",
     "created_at": "2026-12-26T15:53:39.000000Z",
     "updated_at": "2026-12-26T15:53:39.000000Z",
     "product": {
      "id": 20,
      "name": "Vitamin C Face Serum 30ml",
      "slug": "vitamin-c-face-serum-30ml",
      "image_url": "https://images.pexels.com/photos/11159157/pexels-photo-11159157.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 15,
   "user_id": 5,
   "status": "delivered",
   "total": "4398.00",
   "shipping_address": "Marrakech, Morocco",
   "created_at": "2026-12-14T20:53:40.000000Z",
   "updated_at": "2026-12-14T20:53:40.000000Z",
   "user": {
    "id": 5,
    "name": "Sara Haddad",
    "email": "sara.haddad@example.com"
   },
   "items": [
    {
     "id": 28,
     "order_id": 15,
     "product_id": 9,
     "quantity": 2,
     "price": "2199.00",
     "created_at": "2026-12-26T15:53:40.000000Z",
     "updated_at": "2026-12-26T15:53:40.000000Z",
     "product": {
      "id": 9,
      "name": "Robot Vacuum Cleaner",
      "slug": "robot-vacuum-cleaner",
      "image_url": "https://images.pexels.com/photos/8566427/pexels-photo-8566427.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 23,
   "user_id": 5,
   "status": "processing",
   "total": "4697.00",
   "shipping_address": "Marrakech, Morocco",
   "created_at": "2026-12-14T00:53:41.000000Z",
   "updated_at": "2026-12-14T00:53:41.000000Z",
   "user": {
    "id": 5,
    "name": "Sara Haddad",
    "email": "sara.haddad@example.com"
   },
   "items": [
    {
     "id": 45,
     "order_id": 23,
     "product_id": 24,
     "quantity": 1,
     "price": "299.00",
     "created_at": "2026-12-26T15:53:41.000000Z",
     "updated_at": "2026-12-26T15:53:41.000000Z",
     "product": {
      "id": 24,
      "name": "Board Game: Strategy Edition",
      "slug": "board-game-strategy-edition",
      "image_url": "https://images.pexels.com/photos/4114595/pexels-photo-4114595.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 46,
     "order_id": 23,
     "product_id": 9,
     "quantity": 2,
     "price": "2199.00",
     "created_at": "2026-12-26T15:53:41.000000Z",
     "updated_at": "2026-12-26T15:53:41.000000Z",
     "product": {
      "id": 9,
      "name": "Robot Vacuum Cleaner",
      "slug": "robot-vacuum-cleaner",
      "image_url": "https://images.pexels.com/photos/8566427/pexels-photo-8566427.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 3,
   "user_id": 11,
   "status": "delivered",
   "total": "1256.00",
   "shipping_address": "Marrakech, Morocco",
   "created_at": "2026-12-13T10:53:38.000000Z",
   "updated_at": "2026-12-13T10:53:38.000000Z",
   "user": {
    "id": 11,
    "name": "Salma Alaoui",
    "email": "salma.alaoui@example.com"
   },
   "items": [
    {
     "id": 5,
     "order_id": 3,
     "product_id": 21,
     "quantity": 2,
     "price": "329.00",
     "created_at": "2026-12-26T15:53:38.000000Z",
     "updated_at": "2026-12-26T15:53:38.000000Z",
     "product": {
      "id": 21,
      "name": "\"Clean Code\" \u2014 Robert C. Martin",
      "slug": "clean-code-robert-c-martin",
      "image_url": "https://images.pexels.com/photos/23833967/pexels-photo-23833967.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 6,
     "order_id": 3,
     "product_id": 24,
     "quantity": 2,
     "price": "299.00",
     "created_at": "2026-12-26T15:53:38.000000Z",
     "updated_at": "2026-12-26T15:53:38.000000Z",
     "product": {
      "id": 24,
      "name": "Board Game: Strategy Edition",
      "slug": "board-game-strategy-edition",
      "image_url": "https://images.pexels.com/photos/4114595/pexels-photo-4114595.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 1,
   "user_id": 8,
   "status": "delivered",
   "total": "2597.00",
   "shipping_address": "F\u00e8s, Morocco",
   "created_at": "2026-12-11T17:53:37.000000Z",
   "updated_at": "2026-12-11T17:53:37.000000Z",
   "user": {
    "id": 8,
    "name": "Youssef El Fassi",
    "email": "youssef.el.fassi@example.com"
   },
   "items": [
    {
     "id": 1,
     "order_id": 1,
     "product_id": 5,
     "quantity": 1,
     "price": "1799.00",
     "created_at": "2026-12-26T15:53:37.000000Z",
     "updated_at": "2026-12-26T15:53:37.000000Z",
     "product": {
      "id": 5,
      "name": "Smart Watch Series 7",
      "slug": "smart-watch-series-7",
      "image_url": "https://images.pexels.com/photos/5081420/pexels-photo-5081420.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 2,
     "order_id": 1,
     "product_id": 19,
     "quantity": 2,
     "price": "399.00",
     "created_at": "2026-12-26T15:53:37.000000Z",
     "updated_at": "2026-12-26T15:53:37.000000Z",
     "product": {
      "id": 19,
      "name": "Electric Toothbrush Sonic",
      "slug": "electric-toothbrush-sonic",
      "image_url": "https://vsreports.com/wp-content/uploads/2025/04/goby-kW1dP_AALDI-unsplash.jpg"
     }
    }
   ]
  },
  {
   "id": 27,
   "user_id": 12,
   "status": "processing",
   "total": "3797.00",
   "shipping_address": "Agadir, Morocco",
   "created_at": "2026-12-10T23:53:42.000000Z",
   "updated_at": "2026-12-10T23:53:42.000000Z",
   "user": {
    "id": 12,
    "name": "Adam Berrada",
    "email": "adam.berrada@example.com"
   },
   "items": [
    {
     "id": 55,
     "order_id": 27,
     "product_id": 7,
     "quantity": 2,
     "price": "799.00",
     "created_at": "2026-12-26T15:53:42.000000Z",
     "updated_at": "2026-12-26T15:53:42.000000Z",
     "product": {
      "id": 7,
      "name": "Air Fryer XL 5.5L",
      "slug": "air-fryer-xl-55l",
      "image_url": "https://cleanplates.com/wp-content/uploads/Overcrow-Air-Fryer-Tips-Unsplash.jpg"
     }
    },
    {
     "id": 56,
     "order_id": 27,
     "product_id": 9,
     "quantity": 1,
     "price": "2199.00",
     "created_at": "2026-12-26T15:53:42.000000Z",
     "updated_at": "2026-12-26T15:53:42.000000Z",
     "product": {
      "id": 9,
      "name": "Robot Vacuum Cleaner",
      "slug": "robot-vacuum-cleaner",
      "image_url": "https://images.pexels.com/photos/8566427/pexels-photo-8566427.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 12,
   "user_id": 9,
   "status": "delivered",
   "total": "15294.00",
   "shipping_address": "Casablanca, Morocco",
   "created_at": "2026-12-10T20:53:39.000000Z",
   "updated_at": "2026-12-10T20:53:39.000000Z",
   "user": {
    "id": 9,
    "name": "Fatima Idrissi",
    "email": "fatima.idrissi@example.com"
   },
   "items": [
    {
     "id": 22,
     "order_id": 12,
     "product_id": 23,
     "quantity": 2,
     "price": "549.00",
     "created_at": "2026-12-26T15:53:39.000000Z",
     "updated_at": "2026-12-26T15:53:39.000000Z",
     "product": {
      "id": 23,
      "name": "Wireless Game Controller",
      "slug": "wireless-game-controller",
      "image_url": "https://images.pexels.com/photos/29650302/pexels-photo-29650302.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 23,
     "order_id": 12,
     "product_id": 10,
     "quantity": 2,
     "price": "599.00",
     "created_at": "2026-12-26T15:53:39.000000Z",
     "updated_at": "2026-12-26T15:53:39.000000Z",
     "product": {
      "id": 10,
      "name": "Men's Leather Sneakers",
      "slug": "mens-leather-sneakers",
      "image_url": "https://images.pexels.com/photos/18202580/pexels-photo-18202580/free-photo-of-foot-of-a-person-wearing-a-white-shoe.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 24,
     "order_id": 12,
     "product_id": 2,
     "quantity": 2,
     "price": "6499.00",
     "created_at": "2026-12-26T15:53:39.000000Z",
     "updated_at": "2026-12-26T15:53:39.000000Z",
     "product": {
      "id": 2,
      "name": "Smartphone X14 Pro 256GB",
      "slug": "smartphone-x14-pro-256gb",
      "image_url": "https://images.pexels.com/photos/6751554/pexels-photo-6751554.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 21,
   "user_id": 10,
   "status": "shipped",
   "total": "449.00",
   "shipping_address": "Rabat, Morocco",
   "created_at": "2026-12-09T22:53:41.000000Z",
   "updated_at": "2026-12-09T22:53:41.000000Z",
   "user": {
    "id": 10,
    "name": "Hamza Tazi",
    "email": "hamza.tazi@example.com"
   },
   "items": [
    {
     "id": 41,
     "order_id": 21,
     "product_id": 11,
     "quantity": 1,
     "price": "449.00",
     "created_at": "2026-12-26T15:53:41.000000Z",
     "updated_at": "2026-12-26T15:53:41.000000Z",
     "product": {
      "id": 11,
      "name": "Women's Denim Jacket",
      "slug": "womens-denim-jacket",
      "image_url": "https://images.pexels.com/photos/36647222/pexels-photo-36647222/free-photo-of-retrat-casual-d-un-jove-amb-jaqueta-texana.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 14,
   "user_id": 7,
   "status": "pending",
   "total": "3598.00",
   "shipping_address": "Tanger, Morocco",
   "created_at": "2026-12-09T01:53:40.000000Z",
   "updated_at": "2026-12-09T01:53:40.000000Z",
   "user": {
    "id": 7,
    "name": "Khadija Bennani",
    "email": "khadija.bennani@example.com"
   },
   "items": [
    {
     "id": 26,
     "order_id": 14,
     "product_id": 16,
     "quantity": 1,
     "price": "3299.00",
     "created_at": "2026-12-26T15:53:40.000000Z",
     "updated_at": "2026-12-26T15:53:40.000000Z",
     "product": {
      "id": 16,
      "name": "Mountain Bike 27.5\"",
      "slug": "mountain-bike-275",
      "image_url": "https://images.pexels.com/photos/7614428/pexels-photo-7614428.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 27,
     "order_id": 14,
     "product_id": 24,
     "quantity": 1,
     "price": "299.00",
     "created_at": "2026-12-26T15:53:40.000000Z",
     "updated_at": "2026-12-26T15:53:40.000000Z",
     "product": {
      "id": 24,
      "name": "Board Game: Strategy Edition",
      "slug": "board-game-strategy-edition",
      "image_url": "https://images.pexels.com/photos/4114595/pexels-photo-4114595.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 30,
   "user_id": 2,
   "status": "delivered",
   "total": "697.00",
   "shipping_address": "Bd Mohammed V, Casablanca",
   "created_at": "2026-12-09T00:53:43.000000Z",
   "updated_at": "2026-12-09T00:53:43.000000Z",
   "user": {
    "id": 2,
    "name": "Ismail Ait taleb",
    "email": "ismail@shophub.ma"
   },
   "items": [
    {
     "id": 60,
     "order_id": 30,
     "product_id": 12,
     "quantity": 2,
     "price": "249.00",
     "created_at": "2026-12-26T15:53:43.000000Z",
     "updated_at": "2026-12-26T15:53:43.000000Z",
     "product": {
      "id": 12,
      "name": "Classic Sunglasses UV400",
      "slug": "classic-sunglasses-uv400",
      "image_url": "https://images.pexels.com/photos/32942848/pexels-photo-32942848/free-photo-of-elegante-sorte-solbriller-pa-minimalistisk-baggrund.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 61,
     "order_id": 30,
     "product_id": 15,
     "quantity": 1,
     "price": "199.00",
     "created_at": "2026-12-26T15:53:43.000000Z",
     "updated_at": "2026-12-26T15:53:43.000000Z",
     "product": {
      "id": 15,
      "name": "Yoga Mat Pro 6mm",
      "slug": "yoga-mat-pro-6mm",
      "image_url": "https://images.pexels.com/photos/8437015/pexels-photo-8437015.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 20,
   "user_id": 8,
   "status": "pending",
   "total": "16895.00",
   "shipping_address": "F\u00e8s, Morocco",
   "created_at": "2026-12-08T05:53:41.000000Z",
   "updated_at": "2026-12-08T05:53:41.000000Z",
   "user": {
    "id": 8,
    "name": "Youssef El Fassi",
    "email": "youssef.el.fassi@example.com"
   },
   "items": [
    {
     "id": 38,
     "order_id": 20,
     "product_id": 19,
     "quantity": 2,
     "price": "399.00",
     "created_at": "2026-12-26T15:53:41.000000Z",
     "updated_at": "2026-12-26T15:53:41.000000Z",
     "product": {
      "id": 19,
      "name": "Electric Toothbrush Sonic",
      "slug": "electric-toothbrush-sonic",
      "image_url": "https://vsreports.com/wp-content/uploads/2025/04/goby-kW1dP_AALDI-unsplash.jpg"
     }
    },
    {
     "id": 39,
     "order_id": 20,
     "product_id": 16,
     "quantity": 2,
     "price": "3299.00",
     "created_at": "2026-12-26T15:53:41.000000Z",
     "updated_at": "2026-12-26T15:53:41.000000Z",
     "product": {
      "id": 16,
      "name": "Mountain Bike 27.5\"",
      "slug": "mountain-bike-275",
      "image_url": "https://images.pexels.com/photos/7614428/pexels-photo-7614428.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 40,
     "order_id": 20,
     "product_id": 3,
     "quantity": 1,
     "price": "9499.00",
     "created_at": "2026-12-26T15:53:41.000000Z",
     "updated_at": "2026-12-26T15:53:41.000000Z",
     "product": {
      "id": 3,
      "name": "UltraBook Laptop 14\" 16GB RAM",
      "slug": "ultrabook-laptop-14-16gb-ram",
      "image_url": "https://images.pexels.com/photos/27200831/pexels-photo-27200831/free-photo-of-bureau-werkplaats-laptop-computer.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 10,
   "user_id": 5,
   "status": "processing",
   "total": "549.00",
   "shipping_address": "Marrakech, Morocco",
   "created_at": "2026-12-07T15:53:39.000000Z",
   "updated_at": "2026-12-07T15:53:39.000000Z",
   "user": {
    "id": 5,
    "name": "Sara Haddad",
    "email": "sara.haddad@example.com"
   },
   "items": [
    {
     "id": 19,
     "order_id": 10,
     "product_id": 23,
     "quantity": 1,
     "price": "549.00",
     "created_at": "2026-12-26T15:53:39.000000Z",
     "updated_at": "2026-12-26T15:53:39.000000Z",
     "product": {
      "id": 23,
      "name": "Wireless Game Controller",
      "slug": "wireless-game-controller",
      "image_url": "https://images.pexels.com/photos/29650302/pexels-photo-29650302.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 26,
   "user_id": 8,
   "status": "delivered",
   "total": "1794.00",
   "shipping_address": "F\u00e8s, Morocco",
   "created_at": "2026-12-06T18:53:42.000000Z",
   "updated_at": "2026-12-06T18:53:42.000000Z",
   "user": {
    "id": 8,
    "name": "Youssef El Fassi",
    "email": "youssef.el.fassi@example.com"
   },
   "items": [
    {
     "id": 52,
     "order_id": 26,
     "product_id": 22,
     "quantity": 2,
     "price": "199.00",
     "created_at": "2026-12-26T15:53:42.000000Z",
     "updated_at": "2026-12-26T15:53:42.000000Z",
     "product": {
      "id": 22,
      "name": "\"Atomic Habits\" \u2014 James Clear",
      "slug": "atomic-habits-james-clear",
      "image_url": "https://images.pexels.com/photos/6633702/pexels-photo-6633702.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 53,
     "order_id": 26,
     "product_id": 4,
     "quantity": 2,
     "price": "449.00",
     "created_at": "2026-12-26T15:53:42.000000Z",
     "updated_at": "2026-12-26T15:53:42.000000Z",
     "product": {
      "id": 4,
      "name": "Bluetooth Portable Speaker",
      "slug": "bluetooth-portable-speaker",
      "image_url": "https://images.pexels.com/photos/31683433/pexels-photo-31683433.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 54,
     "order_id": 26,
     "product_id": 12,
     "quantity": 2,
     "price": "249.00",
     "created_at": "2026-12-26T15:53:42.000000Z",
     "updated_at": "2026-12-26T15:53:42.000000Z",
     "product": {
      "id": 12,
      "name": "Classic Sunglasses UV400",
      "slug": "classic-sunglasses-uv400",
      "image_url": "https://images.pexels.com/photos/32942848/pexels-photo-32942848/free-photo-of-elegante-sorte-solbriller-pa-minimalistisk-baggrund.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 25,
   "user_id": 10,
   "status": "delivered",
   "total": "1796.00",
   "shipping_address": "Rabat, Morocco",
   "created_at": "2026-12-05T11:53:42.000000Z",
   "updated_at": "2026-12-05T11:53:42.000000Z",
   "user": {
    "id": 10,
    "name": "Hamza Tazi",
    "email": "hamza.tazi@example.com"
   },
   "items": [
    {
     "id": 50,
     "order_id": 25,
     "product_id": 11,
     "quantity": 2,
     "price": "449.00",
     "created_at": "2026-12-26T15:53:42.000000Z",
     "updated_at": "2026-12-26T15:53:42.000000Z",
     "product": {
      "id": 11,
      "name": "Women's Denim Jacket",
      "slug": "womens-denim-jacket",
      "image_url": "https://images.pexels.com/photos/36647222/pexels-photo-36647222/free-photo-of-retrat-casual-d-un-jove-amb-jaqueta-texana.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 51,
     "order_id": 25,
     "product_id": 4,
     "quantity": 2,
     "price": "449.00",
     "created_at": "2026-12-26T15:53:42.000000Z",
     "updated_at": "2026-12-26T15:53:42.000000Z",
     "product": {
      "id": 4,
      "name": "Bluetooth Portable Speaker",
      "slug": "bluetooth-portable-speaker",
      "image_url": "https://images.pexels.com/photos/31683433/pexels-photo-31683433.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 13,
   "user_id": 6,
   "status": "delivered",
   "total": "1598.00",
   "shipping_address": "Agadir, Morocco",
   "created_at": "2026-12-05T01:53:39.000000Z",
   "updated_at": "2026-12-05T01:53:39.000000Z",
   "user": {
    "id": 6,
    "name": "Mehdi Rami",
    "email": "mehdi.rami@example.com"
   },
   "items": [
    {
     "id": 25,
     "order_id": 13,
     "product_id": 7,
     "quantity": 2,
     "price": "799.00",
     "created_at": "2026-12-26T15:53:39.000000Z",
     "updated_at": "2026-12-26T15:53:39.000000Z",
     "product": {
      "id": 7,
      "name": "Air Fryer XL 5.5L",
      "slug": "air-fryer-xl-55l",
      "image_url": "https://cleanplates.com/wp-content/uploads/Overcrow-Air-Fryer-Tips-Unsplash.jpg"
     }
    }
   ]
  },
  {
   "id": 4,
   "user_id": 5,
   "status": "processing",
   "total": "807.00",
   "shipping_address": "Marrakech, Morocco",
   "created_at": "2026-12-03T11:53:38.000000Z",
   "updated_at": "2026-12-03T11:53:38.000000Z",
   "user": {
    "id": 5,
    "name": "Sara Haddad",
    "email": "sara.haddad@example.com"
   },
   "items": [
    {
     "id": 7,
     "order_id": 4,
     "product_id": 13,
     "quantity": 1,
     "price": "349.00",
     "created_at": "2026-12-26T15:53:38.000000Z",
     "updated_at": "2026-12-26T15:53:38.000000Z",
     "product": {
      "id": 13,
      "name": "Canvas Backpack 20L",
      "slug": "canvas-backpack-20l",
      "image_url": "https://images.pexels.com/photos/18886236/pexels-photo-18886236.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 8,
     "order_id": 4,
     "product_id": 20,
     "quantity": 2,
     "price": "229.00",
     "created_at": "2026-12-26T15:53:38.000000Z",
     "updated_at": "2026-12-26T15:53:38.000000Z",
     "product": {
      "id": 20,
      "name": "Vitamin C Face Serum 30ml",
      "slug": "vitamin-c-face-serum-30ml",
      "image_url": "https://images.pexels.com/photos/11159157/pexels-photo-11159157.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  },
  {
   "id": 22,
   "user_id": 9,
   "status": "pending",
   "total": "2796.00",
   "shipping_address": "Casablanca, Morocco",
   "created_at": "2026-12-03T04:53:41.000000Z",
   "updated_at": "2026-12-03T04:53:41.000000Z",
   "user": {
    "id": 9,
    "name": "Fatima Idrissi",
    "email": "fatima.idrissi@example.com"
   },
   "items": [
    {
     "id": 42,
     "order_id": 22,
     "product_id": 7,
     "quantity": 1,
     "price": "799.00",
     "created_at": "2026-12-26T15:53:41.000000Z",
     "updated_at": "2026-12-26T15:53:41.000000Z",
     "product": {
      "id": 7,
      "name": "Air Fryer XL 5.5L",
      "slug": "air-fryer-xl-55l",
      "image_url": "https://cleanplates.com/wp-content/uploads/Overcrow-Air-Fryer-Tips-Unsplash.jpg"
     }
    },
    {
     "id": 43,
     "order_id": 22,
     "product_id": 1,
     "quantity": 1,
     "price": "899.00",
     "created_at": "2026-12-26T15:53:41.000000Z",
     "updated_at": "2026-12-26T15:53:41.000000Z",
     "product": {
      "id": 1,
      "name": "Wireless Noise-Cancelling Headphones",
      "slug": "wireless-noise-cancelling-headphones",
      "image_url": "https://images.pexels.com/photos/7772548/pexels-photo-7772548.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    },
    {
     "id": 44,
     "order_id": 22,
     "product_id": 23,
     "quantity": 2,
     "price": "549.00",
     "created_at": "2026-12-26T15:53:41.000000Z",
     "updated_at": "2026-12-26T15:53:41.000000Z",
     "product": {
      "id": 23,
      "name": "Wireless Game Controller",
      "slug": "wireless-game-controller",
      "image_url": "https://images.pexels.com/photos/29650302/pexels-photo-29650302.jpeg?auto=compress&cs=tinysrgb&w=800"
     }
    }
   ]
  }
 ],
 "customers": [
  {
   "id": 2,
   "name": "Ismail Ait taleb",
   "email": "ismail@shophub.ma",
   "email_verified_at": null,
   "created_at": "2026-12-26T15:53:33.000000Z",
   "updated_at": "2026-12-26T15:53:33.000000Z",
   "role": "customer",
   "phone": "+212 611-111111",
   "address": "Bd Mohammed V, Casablanca",
   "orders_count": 2,
   "total_spent": 11344
  },
  {
   "id": 3,
   "name": "Yasmine El Amrani",
   "email": "yasmine.el.amrani@example.com",
   "email_verified_at": null,
   "created_at": "2026-12-26T15:53:33.000000Z",
   "updated_at": "2026-12-26T15:53:33.000000Z",
   "role": "customer",
   "phone": "+212 620000000",
   "address": "Casablanca, Morocco",
   "orders_count": 3,
   "total_spent": 23094
  },
  {
   "id": 4,
   "name": "Omar Benali",
   "email": "omar.benali@example.com",
   "email_verified_at": null,
   "created_at": "2026-12-26T15:53:33.000000Z",
   "updated_at": "2026-12-26T15:53:33.000000Z",
   "role": "customer",
   "phone": "+212 620111111",
   "address": "Rabat, Morocco",
   "orders_count": 1,
   "total_spent": 5296
  },
  {
   "id": 5,
   "name": "Sara Haddad",
   "email": "sara.haddad@example.com",
   "email_verified_at": null,
   "created_at": "2026-12-26T15:53:34.000000Z",
   "updated_at": "2026-12-26T15:53:34.000000Z",
   "role": "customer",
   "phone": "+212 620222222",
   "address": "Marrakech, Morocco",
   "orders_count": 5,
   "total_spent": 11916
  },
  {
   "id": 6,
   "name": "Mehdi Rami",
   "email": "mehdi.rami@example.com",
   "email_verified_at": null,
   "created_at": "2026-12-26T15:53:34.000000Z",
   "updated_at": "2026-12-26T15:53:34.000000Z",
   "role": "customer",
   "phone": "+212 620333333",
   "address": "Agadir, Morocco",
   "orders_count": 3,
   "total_spent": 4375
  },
  {
   "id": 7,
   "name": "Khadija Bennani",
   "email": "khadija.bennani@example.com",
   "email_verified_at": null,
   "created_at": "2026-12-26T15:53:34.000000Z",
   "updated_at": "2026-12-26T15:53:34.000000Z",
   "role": "customer",
   "phone": "+212 620444444",
   "address": "Tanger, Morocco",
   "orders_count": 3,
   "total_spent": 7591
  },
  {
   "id": 8,
   "name": "Youssef El Fassi",
   "email": "youssef.el.fassi@example.com",
   "email_verified_at": null,
   "created_at": "2026-12-26T15:53:35.000000Z",
   "updated_at": "2026-12-26T15:53:35.000000Z",
   "role": "customer",
   "phone": "+212 620555555",
   "address": "F\u00e8s, Morocco",
   "orders_count": 3,
   "total_spent": 21286
  },
  {
   "id": 9,
   "name": "Fatima Idrissi",
   "email": "fatima.idrissi@example.com",
   "email_verified_at": null,
   "created_at": "2026-12-26T15:53:35.000000Z",
   "updated_at": "2026-12-26T15:53:35.000000Z",
   "role": "customer",
   "phone": "+212 620666666",
   "address": "Casablanca, Morocco",
   "orders_count": 3,
   "total_spent": 18986
  },
  {
   "id": 10,
   "name": "Hamza Tazi",
   "email": "hamza.tazi@example.com",
   "email_verified_at": null,
   "created_at": "2026-12-26T15:53:35.000000Z",
   "updated_at": "2026-12-26T15:53:35.000000Z",
   "role": "customer",
   "phone": "+212 620777777",
   "address": "Rabat, Morocco",
   "orders_count": 3,
   "total_spent": 11744
  },
  {
   "id": 11,
   "name": "Salma Alaoui",
   "email": "salma.alaoui@example.com",
   "email_verified_at": null,
   "created_at": "2026-12-26T15:53:35.000000Z",
   "updated_at": "2026-12-26T15:53:35.000000Z",
   "role": "customer",
   "phone": "+212 620888888",
   "address": "Marrakech, Morocco",
   "orders_count": 2,
   "total_spent": 3552
  },
  {
   "id": 12,
   "name": "Adam Berrada",
   "email": "adam.berrada@example.com",
   "email_verified_at": null,
   "created_at": "2026-12-26T15:53:36.000000Z",
   "updated_at": "2026-12-26T15:53:36.000000Z",
   "role": "customer",
   "phone": "+212 620999999",
   "address": "Agadir, Morocco",
   "orders_count": 2,
   "total_spent": 5325
  }
 ]
};

// Real photos (Pexels) — hero, login side, category and product fallbacks by slug.
export const photos = {
 "hero": "https://images.pexels.com/photos/4440846/pexels-photo-4440846.jpeg?auto=compress&cs=tinysrgb&w=1600",
 "login": "https://images.pexels.com/photos/3865901/pexels-photo-3865901.jpeg?auto=compress&cs=tinysrgb&w=1200",
 "categories": {
  "electronics": "https://images.pexels.com/photos/3981749/pexels-photo-3981749.jpeg?auto=compress&cs=tinysrgb&w=800",
  "home-kitchen": "https://images.pexels.com/photos/6920443/pexels-photo-6920443.jpeg?auto=compress&cs=tinysrgb&w=800",
  "fashion": "https://images.pexels.com/photos/11435536/pexels-photo-11435536.jpeg?auto=compress&cs=tinysrgb&w=800",
  "sports-fitness": "https://images.pexels.com/photos/6455772/pexels-photo-6455772.jpeg?auto=compress&cs=tinysrgb&w=800",
  "beauty-health": "https://images.pexels.com/photos/6724353/pexels-photo-6724353.jpeg?auto=compress&cs=tinysrgb&w=800",
  "books-media": "https://images.pexels.com/photos/3747468/pexels-photo-3747468.jpeg?auto=compress&cs=tinysrgb&w=800"
 },
 "products": {
  "wireless-noise-cancelling-headphones": "https://images.pexels.com/photos/7772548/pexels-photo-7772548.jpeg?auto=compress&cs=tinysrgb&w=800",
  "smartphone-x14-pro-256gb": "https://images.pexels.com/photos/6751554/pexels-photo-6751554.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ultrabook-laptop-14-16gb-ram": "https://images.pexels.com/photos/27200831/pexels-photo-27200831/free-photo-of-bureau-werkplaats-laptop-computer.jpeg?auto=compress&cs=tinysrgb&w=800",
  "bluetooth-portable-speaker": "https://images.pexels.com/photos/31683433/pexels-photo-31683433.jpeg?auto=compress&cs=tinysrgb&w=800",
  "smart-watch-series-7": "https://images.pexels.com/photos/5081420/pexels-photo-5081420.jpeg?auto=compress&cs=tinysrgb&w=800",
  "espresso-coffee-machine": "https://images.pexels.com/photos/4349957/pexels-photo-4349957.jpeg?auto=compress&cs=tinysrgb&w=800",
  "air-fryer-xl-55l": "https://cleanplates.com/wp-content/uploads/Overcrow-Air-Fryer-Tips-Unsplash.jpg",
  "non-stick-cookware-set-10-pcs": "https://images.pexels.com/photos/4509047/pexels-photo-4509047.jpeg?auto=compress&cs=tinysrgb&w=800",
  "robot-vacuum-cleaner": "https://images.pexels.com/photos/8566427/pexels-photo-8566427.jpeg?auto=compress&cs=tinysrgb&w=800",
  "mens-leather-sneakers": "https://images.pexels.com/photos/18202580/pexels-photo-18202580/free-photo-of-foot-of-a-person-wearing-a-white-shoe.jpeg?auto=compress&cs=tinysrgb&w=800",
  "womens-denim-jacket": "https://images.pexels.com/photos/36647222/pexels-photo-36647222/free-photo-of-retrat-casual-d-un-jove-amb-jaqueta-texana.jpeg?auto=compress&cs=tinysrgb&w=800",
  "classic-sunglasses-uv400": "https://images.pexels.com/photos/32942848/pexels-photo-32942848/free-photo-of-elegante-sorte-solbriller-pa-minimalistisk-baggrund.jpeg?auto=compress&cs=tinysrgb&w=800",
  "canvas-backpack-20l": "https://images.pexels.com/photos/18886236/pexels-photo-18886236.jpeg?auto=compress&cs=tinysrgb&w=800",
  "adjustable-dumbbell-set-24kg": "https://images.pexels.com/photos/8933589/pexels-photo-8933589.jpeg?auto=compress&cs=tinysrgb&w=800",
  "yoga-mat-pro-6mm": "https://images.pexels.com/photos/8437015/pexels-photo-8437015.jpeg?auto=compress&cs=tinysrgb&w=800",
  "mountain-bike-275": "https://images.pexels.com/photos/7614428/pexels-photo-7614428.jpeg?auto=compress&cs=tinysrgb&w=800",
  "fitness-resistance-bands-set": "https://images.pexels.com/photos/12859461/pexels-photo-12859461.jpeg?auto=compress&cs=tinysrgb&w=800",
  "argan-oil-hair-care-set": "https://images.pexels.com/photos/30408324/pexels-photo-30408324.jpeg?auto=compress&cs=tinysrgb&w=800",
  "electric-toothbrush-sonic": "https://vsreports.com/wp-content/uploads/2025/04/goby-kW1dP_AALDI-unsplash.jpg",
  "vitamin-c-face-serum-30ml": "https://images.pexels.com/photos/11159157/pexels-photo-11159157.jpeg?auto=compress&cs=tinysrgb&w=800",
  "clean-code-robert-c-martin": "https://images.pexels.com/photos/23833967/pexels-photo-23833967.jpeg?auto=compress&cs=tinysrgb&w=800",
  "atomic-habits-james-clear": "https://images.pexels.com/photos/6633702/pexels-photo-6633702.jpeg?auto=compress&cs=tinysrgb&w=800",
  "wireless-game-controller": "https://images.pexels.com/photos/29650302/pexels-photo-29650302.jpeg?auto=compress&cs=tinysrgb&w=800",
  "board-game-strategy-edition": "https://images.pexels.com/photos/4114595/pexels-photo-4114595.jpeg?auto=compress&cs=tinysrgb&w=800"
 }
};

export const demoUser = { id: 1, name: 'Ismail Ait taleb', email: 'admin@shophub.ma', role: 'admin' };
