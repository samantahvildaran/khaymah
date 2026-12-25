# Kheymah

Kheymah is a store and website with separate Persian, English, and Arabic frontends, plus a Laravel backend and admin panel. The frontends are built with Next.js and use the `v1` API.

## Repository parts

| Folder | Role | Language |
| --- | --- | --- |
| `kheymah` | Main storefront | Persian |
| `kheymah-en` | English storefront | English |
| `kheymah-ar` | Arabic storefront | Arabic |
| `kheymah-backend` | API, admin panel, and store logic | PHP / Laravel 8 |

Older copies in `fronts` and `idea2` are not included.

## Storefront features

- Home page with slider, banners, categories, and products
- Product list and details, search, filters, and comparison
- Cart, shipping method, and payment gateway
- Registration and sign-in with SMS confirmation
- Customer dashboard: account, address, orders, and invoices
- Favorites
- Blog, projects, and landing pages
- About, contact, FAQ, and sales-service pages
- Separate builds for Persian, English, and Arabic

## Backend features

- Store API at `/api/v1`
- Sanctum authentication
- Product, category, brand, price, and stock management
- Orders, cart, gateways, and shipping
- Content: menus, sliders, banners, pages, blog, and projects
- Admin panel
- Kavenegar and MeliPayamak SMS
- Laravel backup, file manager, and admin tools

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontends | Next.js 15, React 19, TypeScript, Tailwind CSS 4, DaisyUI |
| Backend | PHP 7.3/8.x, Laravel 8, Sanctum |
| Database | MySQL |
| Frontend API client | Axios and `NEXT_PUBLIC_API_BASE_URL` |

## Requirements

- Node.js 20 or newer
- PHP 8.0 or newer, compatible with Laravel 8
- Composer
- MySQL
- A Kavenegar or MeliPayamak account for live SMS

## Local setup

### 1. Backend

```bash
cd kheymah-backend
cp .env.example .env
composer install
php artisan key:generate
```

On Windows, use `copy` instead of `cp`.

Set the database connection, `APP_URL`, and SMS keys in `.env`. Then:

```bash
php artisan migrate
php artisan serve
```

The local API is usually available at `http://127.0.0.1:8000/api/v1`. The admin panel is served from the same backend.

### 2. Persian storefront

```bash
cd kheymah
cp .env.example .env
npm install
npm run dev
```

### 3. English and Arabic storefronts

Repeat the same steps in `kheymah-en` and `kheymah-ar`. If all three run at once, give each one a different port:

```bash
npm run dev -- -p 3000
npm run dev -- -p 3001
npm run dev -- -p 3002
```

## Environment variables

### Frontends

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | API base URL, for example `http://127.0.0.1:8000/api/v1` |

If this variable is not set, the frontend falls back to the production URL `https://admin.kheymah.com/api/v1`.

### Backend

| Variable | Purpose |
| --- | --- |
| `APP_KEY` | Laravel encryption key, generated with `php artisan key:generate` |
| `APP_URL` | Public backend URL |
| `DB_*` | MySQL connection |
| `ADMIN_ROUTE_PREFIX` | Admin panel route prefix |
| SMS and captcha keys | Set only in the real `.env` |

`.env.example` is a sample only. `APP_KEY` is empty there and must not contain a real key in the repository.

## Main storefront routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/products` | Products |
| `/products/[slug]` | Product details |
| `/categories/[slug]` | Product category |
| `/checkout` | Checkout |
| `/login` | Sign in |
| `/register` | Registration |
| `/dashboard/account` | Account |
| `/dashboard/orders` | Orders |
| `/blog` | Blog |
| `/projects` | Projects |
| `/aboutus` | About |
| `/contactus` | Contact |

## API

Examples:

| Method | Path | Description |
| --- | --- | --- |
| POST | `/api/v1/login` | Start sign-in |
| POST | `/api/v1/register` | Register |
| GET | `/api/v1/products` | Product list |
| GET | `/api/v1/products/{slug}` | Product details |
| GET | `/api/v1/cart` | Cart |
| POST | `/api/v1/orders` | Create an order |
| GET | `/api/v1/settings` | Store settings |

The full route list is in `kheymah-backend/routes/api/v1.php`.

## Production build

Frontend:

```bash
npm run build
npm run start
```

The Next.js output is `standalone`. After the build, `next-sitemap` generates the sitemap.

Backend:

```bash
composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan config:cache
php artisan route:cache
```

The document root must point to `kheymah-backend/public`.

## Checks

```bash
cd kheymah
npm run lint
npm run build
```

Repeat this for `kheymah-en` and `kheymah-ar`.

Backend:

```bash
cd kheymah-backend
php artisan test
```

## Security

- Do not commit frontend or backend `.env` files.
- Keep `APP_KEY`, the database password, SMS keys, and captcha keys on the server only.
- Set `APP_DEBUG=false` in production.
- Restrict `/api/v1/cache-routes` in a live environment.
