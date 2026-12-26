# ShopHub — E-Commerce Management Platform

A big full-stack e-commerce project built by **Ismail Ait taleb**: a Laravel REST API with a MySQL database, and a React admin dashboard + storefront.

## Tech stack

- **Backend:** Laravel (PHP) REST API, Laravel Sanctum token authentication
- **Database:** MySQL
- **Frontend:** React + Vite, plain CSS (minimal white/grey design with a navy/blue accent)

## Features

- **Auth & roles** — register, login, logout, current user; `admin` and `customer` roles (Sanctum bearer tokens)
- **Dashboard (admin)** — total revenue, orders, products and customers KPIs, 7-day sales bar chart, low-stock alerts, recent orders
- **Products** — full CRUD (admin), search, category filter, pagination, stock, active/inactive, average review rating
- **Categories** — full CRUD (admin) with product counts
- **Orders** — customers create orders from a cart (stock is decremented and totals computed inside a DB transaction), admin sees all orders and changes status (`pending → processing → shipped → delivered`, or `cancelled` which restores stock), customers see and can cancel only their own orders
- **Customers (admin)** — list with orders count and total spent
- **Reviews** — public per-product reviews, authenticated users can post a rating + comment
- **Storefront** — product cards, search/filter, cart drawer, checkout
- **Demo mode** — if the API is unreachable, the frontend offers "Explore demo" with bundled sample data (works standalone, e.g. on GitHub Pages); CRUD actions update local state and a "Demo data" badge is shown
- **Seed data** — 12 users, 6 categories, 24 products (prices in MAD), 30 orders with items over the last 30 days, 18 reviews

## Database schema

| Table | Description |
|---|---|
| `users` | Name, email, password, `role` (admin/customer), phone, address |
| `categories` | Name, unique slug, description |
| `products` | Category FK, name, unique slug, description, price, stock, image URL, is_active |
| `orders` | User FK, status enum, total, shipping address |
| `order_items` | Order FK, product FK, quantity, price at purchase time |
| `reviews` | User FK, product FK, rating 1–5, comment |
| `personal_access_tokens` | Sanctum API tokens |

## Setup

### Backend (Laravel + MySQL)

```bash
cd backend
composer install
cp .env.example .env        # DB_CONNECTION=mysql, DB_DATABASE=shophub, DB_USERNAME=root
php artisan key:generate
# create the MySQL database first:  CREATE DATABASE shophub;
php artisan migrate --seed
php artisan serve           # API at http://127.0.0.1:8000/api
```

### Frontend (React)

```bash
cd frontend
npm install
npm run dev                 # http://localhost:5173
```

The frontend reads the API URL from `VITE_API_URL` (default `http://127.0.0.1:8000/api`).
For a production build: `npm run build` (relative base path, so it can be hosted on GitHub Pages).

## Demo accounts (after seeding)

| Role | Email | Password |
|---|---|---|
| Admin | `admin@shophub.ma` | `password` |
| Customer | `ismail@shophub.ma` | `password` |

## API endpoints

Public:

- `POST /api/register`, `POST /api/login`
- `GET /api/categories`, `GET /api/categories/{id}`
- `GET /api/products` (supports `?search=`, `?category_id=`, `?category=slug`, `?per_page=`, `?all=1`)
- `GET /api/products/{id}`, `GET /api/products/{id}/reviews`

Authenticated (Sanctum token):

- `GET /api/me`, `POST /api/logout`
- `POST /api/products/{id}/reviews`
- `GET /api/orders`, `POST /api/orders`, `GET /api/orders/{id}`, `POST /api/orders/{id}/cancel`

Admin only:

- `POST|PUT|DELETE /api/categories...`, `POST|PUT|DELETE /api/products...`
- `PATCH /api/orders/{id}/status`
- `GET /api/customers`, `GET /api/dashboard`

## Tests

```bash
cd backend
php artisan test
```

Feature tests cover registration/login, public product listing, admin-only product creation, order creation (stock decrement + correct total), insufficient-stock rejection, admin-only dashboard, and order ownership/cancellation restoring stock.
