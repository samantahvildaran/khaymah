# خیمه (Kheymah)

فروشگاه و وب‌سایت خیمه با سه فرانت جدا برای فارسی، انگلیسی و عربی، به‌همراه بک‌اند Laravel و پنل مدیریت. فرانت‌ها با Next.js ساخته شده‌اند و از API نسخه `v1` استفاده می‌کنند.

## اجزای مخزن

| پوشه | نقش | زبان |
| --- | --- | --- |
| `kheymah` | فروشگاه اصلی | فارسی |
| `kheymah-en` | فروشگاه انگلیسی | انگلیسی |
| `kheymah-ar` | فروشگاه عربی | عربی |
| `kheymah-backend` | API، پنل مدیریت و منطق فروشگاه | PHP / Laravel 8 |

پوشه‌های قدیمی `fronts` و `idea2` در این مخزن نیستند.

## امکانات فروشگاه

- صفحه اصلی با اسلایدر، بنر، دسته‌بندی و محصولات
- فهرست و جزئیات محصول، جستجو، فیلتر و مقایسه
- سبد خرید، انتخاب روش ارسال و درگاه پرداخت
- ثبت‌نام و ورود با تأیید پیامکی
- داشبورد کاربر: حساب، آدرس، سفارش‌ها و فاکتور
- علاقه‌مندی‌ها
- وبلاگ، پروژه‌ها و لندینگ‌ها
- صفحات درباره ما، تماس، سوالات متداول و خدمات فروش
- نسخه جدا برای زبان‌های فارسی، انگلیسی و عربی

## امکانات بک‌اند

- API فروشگاه روی `/api/v1`
- احراز هویت Sanctum
- مدیریت محصول، دسته، برند، قیمت و موجودی
- سفارش، سبد، درگاه و ارسال
- محتوا: منو، اسلایدر، بنر، برگه، وبلاگ و پروژه
- پنل مدیریت
- پیامک کاوه‌نگار و ملی پیامک
- پشتیبان‌گیری، فایل‌منیجر و ابزارهای مدیریتی لاراول

## پشته فناوری

| بخش | فناوری |
| --- | --- |
| فرانت‌ها | Next.js 15، React 19، TypeScript، Tailwind CSS 4، DaisyUI |
| بک‌اند | PHP 7.3/8.x، Laravel 8، Sanctum |
| پایگاه داده | MySQL |
| ارتباط فرانت | Axios و `NEXT_PUBLIC_API_BASE_URL` |

## پیش‌نیازها

- Node.js 20 یا جدیدتر
- PHP 8.0 یا جدیدتر، سازگار با Laravel 8
- Composer
- MySQL
- برای پیامک واقعی: حساب کاوه‌نگار یا ملی پیامک

## راه‌اندازی محلی

### 1. بک‌اند

```bash
cd kheymah-backend
copy .env.example .env
composer install
php artisan key:generate
```

در `.env` اتصال دیتابیس، `APP_URL` و کلیدهای پیامک را تنظیم کنید. سپس:

```bash
php artisan migrate
php artisan serve
```

API محلی معمولاً روی `http://127.0.0.1:8000/api/v1` در دسترس است. پنل مدیریت از مسیر ادمین همان بک‌اند باز می‌شود.

### 2. فرانت فارسی

```bash
cd kheymah
copy .env.example .env
npm install
npm run dev
```

### 3. فرانت انگلیسی و عربی

همین مراحل را در `kheymah-en` و `kheymah-ar` تکرار کنید. اگر هر سه را هم‌زمان اجرا می‌کنید، برای هر کدام پورت جدا بگذارید:

```bash
npm run dev -- -p 3000
npm run dev -- -p 3001
npm run dev -- -p 3002
```

## متغیرهای محیطی

### فرانت‌ها

| متغیر | کاربرد |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | آدرس پایه API، مثلاً `http://127.0.0.1:8000/api/v1` |

اگر این متغیر تنظیم نشود، فرانت به آدرس پیش‌فرض production یعنی `https://admin.kheymah.com/api/v1` وصل می‌شود.

### بک‌اند

| متغیر | کاربرد |
| --- | --- |
| `APP_KEY` | کلید رمزنگاری لاراول؛ با `php artisan key:generate` ساخته شود |
| `APP_URL` | آدرس عمومی بک‌اند |
| `DB_*` | اتصال MySQL |
| `ADMIN_ROUTE_PREFIX` | پیشوند مسیر پنل مدیریت |
| کلیدهای پیامک و کپچا | فقط در `.env` واقعی تنظیم شوند |

فایل `.env.example` فقط نمونه است. `APP_KEY` داخل آن خالی است و نباید کلید واقعی در مخزن باشد.

## مسیرهای اصلی فروشگاه

| مسیر | صفحه |
| --- | --- |
| `/` | خانه |
| `/products` | محصولات |
| `/products/[slug]` | جزئیات محصول |
| `/categories/[slug]` | دسته محصول |
| `/checkout` | تسویه حساب |
| `/login` | ورود |
| `/register` | ثبت‌نام |
| `/dashboard/account` | حساب کاربری |
| `/dashboard/orders` | سفارش‌ها |
| `/blog` | وبلاگ |
| `/projects` | پروژه‌ها |
| `/aboutus` | درباره ما |
| `/contactus` | تماس با ما |

## API

نمونه‌ها:

| Method | Path | توضیح |
| --- | --- | --- |
| POST | `/api/v1/login` | شروع ورود |
| POST | `/api/v1/register` | ثبت‌نام |
| GET | `/api/v1/products` | فهرست محصولات |
| GET | `/api/v1/products/{slug}` | جزئیات محصول |
| GET | `/api/v1/cart` | سبد خرید |
| POST | `/api/v1/orders` | ثبت سفارش |
| GET | `/api/v1/settings` | تنظیمات فروشگاه |

مسیرهای کامل در `kheymah-backend/routes/api/v1.php` هستند.

## ساخت نسخه Production

فرانت:

```bash
npm run build
npm run start
```

خروجی Next.js به‌صورت `standalone` ساخته می‌شود. بعد از build، `next-sitemap` نقشه سایت را تولید می‌کند.

بک‌اند:

```bash
composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan config:cache
php artisan route:cache
```

Document root باید روی `kheymah-backend/public` باشد.

## تست و بررسی

```bash
cd kheymah
npm run lint
npm run build
```

همین کار را برای `kheymah-en` و `kheymah-ar` هم انجام دهید.

برای بک‌اند:

```bash
cd kheymah-backend
php artisan test
```

## امنیت

- فایل `.env` فرانت و بک‌اند را commit نکنید.
- `APP_KEY`، رمز دیتابیس، کلید پیامک و کپچا را فقط روی سرور نگه دارید.
- در production مقدار `APP_DEBUG=false` باشد.
- مسیر `/api/v1/cache-routes` را در محیط واقعی محدود کنید.
