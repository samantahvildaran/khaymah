<?php

use App\Http\Controllers\Api\V1\AboutUsController;
use App\Http\Controllers\Api\V1\AppController;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\BannerController;
use App\Http\Controllers\Api\V1\BrandController;
use App\Http\Controllers\Api\V1\CartController;
use App\Http\Controllers\Api\V1\CategoryController;
use App\Http\Controllers\Api\V1\ContactController;
use App\Http\Controllers\Api\V1\FavoriteController;
use App\Http\Controllers\Api\V1\FilterController;
use App\Http\Controllers\Api\V1\LandingController;
use App\Http\Controllers\Api\V1\LinkController;
use App\Http\Controllers\Api\V1\MenuController;
use App\Http\Controllers\Api\V1\OrderController;
use App\Http\Controllers\Api\V1\PageController;
use App\Http\Controllers\Api\V1\PostController;
use App\Http\Controllers\Api\V1\PriceController;
use App\Http\Controllers\Api\V1\ProductController;
use App\Http\Controllers\Api\V1\ProjectController;
use App\Http\Controllers\Api\V1\ProvinceController;
use App\Http\Controllers\Api\V1\SettingController;
use App\Http\Controllers\Api\V1\SizeController;
use App\Http\Controllers\Api\V1\SliderController;
use App\Http\Controllers\Api\V1\UserController;
use App\Http\Controllers\Back\CarrierController;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/


// ------------------ Api V1 Routes
Route::group(['prefix' => 'v1'], function () {
    // ------------------ AuthController
    Route::post('login', [AuthController::class, 'login']);
    Route::post('login/confirm', [AuthController::class, 'confirm']);
    Route::post('register/confirm', [AuthController::class, 'confirmRegister']);
    Route::post('register', [AuthController::class, 'register']);

    Route::get('/cache-routes', function () {
        Artisan::call('route:cache');
        Artisan::call('config:cache');
        Artisan::call('view:cache');
        return response()->json(['message' => 'Route cache cleared and rebuilt successfully']);
    });
    Route::post('/customer-club/join', [\App\Http\Controllers\Api\V1\CampaignController::class, 'joinCustomerClub'])->name('api.customer-club.join');
    Route::get('/campaign', [\App\Http\Controllers\Api\V1\CampaignController::class, 'index'])->name('api.campaign.index');
    Route::get('/about-us', [AboutUsController::class, 'index']);
    Route::post('/contact', [ContactController::class, 'store']);
    // ------------------ Auth Required Routes
    Route::group([
        'middleware' => ['auth:sanctum']
    ], function () {
        // ------------------ orders
        Route::resource('orders', OrderController::class);
        Route::get('orders/pay/{order}', [OrderController::class, 'pay'])->name('orders.pay');
        Route::any('orders/payment/callback/{gateway}', [OrderController::class, 'verify'])->name('orders.verify');
        Route::get('carriers', [OrderController::class, 'carriers']);
        // ------------------ Cart
        Route::get('cart', [CartController::class, 'show'])->name('cart');
        Route::get('gateways', [OrderController::class, 'gateways'])->name('gateways');
        Route::post('cart', [CartController::class, 'store'])->name('cart.store');
        Route::delete('cart/{id}', [CartController::class, 'destroy'])->name('cart.destroy');
        // ------------------ user
        Route::get('user', [UserController::class, 'user']);
        Route::get('user/info', [UserController::class, 'userInfo']);

        Route::post('user', [UserController::class, 'update']);
        Route::put('user/address', [UserController::class, 'updateAddress']);
        Route::post('products/{product}/comments', [ProductController::class, 'comments']);

        // ------------------ user
        Route::apiResource('orders', OrderController::class)->only(['index', 'show']);
        Route::post('orders', [OrderController::class, 'store'])->name('orders.store');

        // ------------------ Favorites
        Route::get('favorites', [FavoriteController::class, 'index']);
        Route::post('favorites', [FavoriteController::class, 'store']);
        Route::delete('favorites', [FavoriteController::class, 'destroy']);

        // ------------------ AuthController
        Route::get('logout', [AuthController::class, 'logout']);
        Route::post('change-password', [AuthController::class, 'changePassword']);
    });
    Route::resource('sliders', SliderController::class)->only(['index']);
    Route::resource('banners', BannerController::class)->only(['index']);

    // ------------------ AppController
    Route::group(['prefix' => 'app'], function () {
        Route::get('settings', [AppController::class, 'settings']);
    });
    Route::get('/filters', [FilterController::class, 'apiIndex'])->name('filters.index');

    Route::group(['prefix' => 'landings'], function () {
        Route::get('/', [LandingController::class, 'index']);
        Route::get('/{landing}', [LandingController::class, 'show'])->name('landings.show');
    });
    Route::get('/brands', [BrandController::class, 'index']);
    Route::get('/sizes', [SizeController::class, 'index']);
    Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
    Route::get('/projects/{id}', [ProjectController::class, 'show'])->name('projects.show');
    Route::get('/project-categories', [ProjectController::class, 'projectCategories'])->name('project-categories.index');
    Route::get('/project-categories/{project_category}', [ProjectController::class, 'projectCategoriesShow'])->name('project-categories.show');
    // ------------------ Products
    Route::get('products/category-specials/{category}', [ProductController::class, 'categorySpecials']);
    Route::get('products/category/{category}', [ProductController::class, 'category']);
    Route::get('products/category-products/{category}', [ProductController::class, 'categoryProducts']);
    Route::get('products/specials', [ProductController::class, 'specials']);
    Route::get('products/discount', [ProductController::class, 'discount']);
    Route::get('products/ajax-search', [ProductController::class, 'ajax_search']);
    Route::get('products/download/{price}', [ProductController::class, 'download']);
    Route::post('products/{product}/prices', [ProductController::class, 'prices']);
    Route::get('products/compare', [ProductController::class, 'compare']);
    Route::post('products/similar-compare', [ProductController::class, 'similarCompare']);
    Route::get('products/price-chart/{price}', [ProductController::class, 'priceChart']);
    Route::get('products/search', [ProductController::class, 'search']);
    Route::apiResource('products', ProductController::class)->only(['index', 'show']);



    // ------------------ Categories
    Route::get('categories', [CategoryController::class, 'index']);
    Route::get('categories/{category}/filter', [CategoryController::class, 'filter']);

    // ------------------ Link
    Route::prefix('links')->group(function () {
        Route::get('/', [LinkController::class, 'index']);
    });
    Route::get('links/groups', [LinkController::class, 'groups'])->name('links.groups.index');
    Route::resource('menus', MenuController::class)->only(['index']);


    // ------------------ Posts
    Route::apiResource('posts', PostController::class)->only(['index', 'show']);
    Route::get('posts/{post}/comments', [PostController::class, 'comments']);

    // ------------------ Pages
    Route::apiResource('pages', PageController::class)->only(['show']);

    // ------------------ MainController
    Route::get('provinces', [ProvinceController::class, 'index']);
    Route::get('provinces/{province}/cities', [ProvinceController::class, 'cities']);



    // ------------------ Price
    Route::get('prices', [PriceController::class, 'index']);
    Route::get('/prices', [PriceController::class, 'index']);


    // ------------------ Setting
    Route::get('/settings', [SettingController::class, 'index']);

});


