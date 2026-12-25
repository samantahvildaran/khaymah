<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\Product\StoreCommentRequest;
use App\Http\Resources\Api\V1\Category\CategoryCollection;
use App\Models\Attribute;
use App\Models\Specification;
use App\Models\StaticFilter;
use Illuminate\Http\Request;
use Illuminate\Database\Eloquent\Builder;
use App\Http\Resources\Api\V1\Category\CategoryResource;
use App\Http\Resources\Api\V1\Comment\CommentCollection;
use App\Http\Resources\Api\V1\Price\PriceResource;
use App\Http\Resources\Api\V1\Product\ProductCollection;
use App\Http\Resources\Api\V1\Product\ProductResource;
use App\Models\AttributeGroup;
use App\Models\Category;
use App\Models\Price;
use App\Models\Product;
use App\Models\SpecificationGroup;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Morilog\Jalali\Jalalian;

class ProductController extends Controller
{
    /**
     * @OA\Get(
     * path="/v1/products",
     * summary="دریافت لیست محصولات با فیلترها و مرتب‌سازی اختیاری",
     * description="محصولات را بر اساس دسته‌بندی، بازه قیمت، وضعیت موجودی، برند و سایز فیلتر کرده و مرتب می‌کند.",
     * tags={"Product Management"},
     * @OA\Parameter(
     * name="category_id",
     * in="query",
     * description="فیلتر محصولات بر اساس شناسه دسته‌بندی. می‌تواند یک یا چند شناسه (با کاما جدا شده) باشد.",
     * required=false,
     * @OA\Schema(type="string", example="31")
     * ),
     * @OA\Parameter(
     * name="min_price",
     * in="query",
     * description="فیلتر محصولات بر اساس حداقل قیمت.",
     * required=false,
     * @OA\Schema(type="number", format="float", example=10000)
     * ),
     * @OA\Parameter(
     * name="max_price",
     * in="query",
     * description="فیلتر محصولات بر اساس حداکثر قیمت.",
     * required=false,
     * @OA\Schema(type="number", format="float", example=50000000)
     * ),
     * @OA\Parameter(
     * name="stock_status",
     * in="query",
     * description="فیلتر محصولات بر اساس وضعیت موجودی. مقادیر قابل قبول: 'true' (موجود) یا 'false' (ناموجود).",
     * required=false,
     * @OA\Schema(type="string", enum={"true", "false"}, example="true")
     * ),
     * @OA\Parameter(
     * name="brand_ids",
     * in="query",
     * description="فیلتر محصولات بر اساس شناسه‌های برند. فرمت: brand_id1,brand_id2,...",
     * required=false,
     * @OA\Schema(type="string", example="1,3")
     * ),
     * @OA\Parameter(
     * name="size_ids",
     * in="query",
     * description="فیلتر محصولات بر اساس شناسه‌های سایز. فرمت: size_id1,size_id2,...",
     * required=false,
     * @OA\Schema(type="string", example="7,8")
     * ),
     * @OA\Parameter(
     * name="sort_by",
     * in="query",
     * description="مرتب‌سازی محصولات بر اساس فیلد مشخص.",
     * required=false,
     * @OA\Schema(type="string", enum={"latest", "cheapest", "most_expensive", "popular", "top_rated"}, example="latest")
     * ),
     * @OA\Parameter(
     * name="sort_order",
     * in="query",
     * description="ترتیب مرتب‌سازی: 'asc' برای صعودی، 'desc' برای نزولی.",
     * required=false,
     * @OA\Schema(type="string", enum={"asc", "desc"}, example="desc")
     * ),
     *   @OA\Parameter(
     * name="paginate",
     * in="query",
     * description="صفحه بندی",
     * required=false,
     * @OA\Schema(type="string", example="15")
     * ),
     * @OA\Response(
     * response=200,
     * description="عملیات موفق",
     * @OA\JsonContent(
     * @OA\Property(property="success", type="boolean", example=true),
     * @OA\Property(property="message", type="string", nullable=true, example=null),
     * @OA\Property(property="result", type="object",
     * @OA\Property(property="data", type="array",
     * @OA\Items(
     * type="object",
     * @OA\Property(property="id", type="integer", example=1, description="شناسه محصول"),
     * @OA\Property(property="title", type="string", example="کتیبه کفشداری افتخار", description="عنوان محصول"),
     * @OA\Property(property="slug", type="string", example="katibeh-kafshdari-eftekhar", description="اسلاگ محصول برای URL"),
     * @OA\Property(property="price", type="number", format="float", example=50000000.00, description="قیمت محصول"),
     * @OA\Property(property="stock", type="integer", example=50, description="موجودی انبار"),
     * @OA\Property(property="image", type="string", example="/uploads/products/681e188dd3a77_17.jpg", description="آدرس URL تصویر اصلی محصول"),
     * @OA\Property(property="short_description", type="string", example="کتیبه کفشداری افتخار پارچه مخمل اُیاز درجه یک", description="توضیح کوتاه محصول"),
     * @OA\Property(property="category", type="object",
     * @OA\Property(property="id", type="integer", example=31),
     * @OA\Property(property="title", type="string", example="موکب")
     * ),
     * @OA\Property(property="brand", type="object",
     * @OA\Property(property="id", type="integer", example=3),
     * @OA\Property(property="name", type="string", example="مریم آبادی")
     * ),
     * @OA\Property(property="unit", type="string", example="تعداد"),
     * @OA\Property(property="special", type="boolean", example=true),
     * @OA\Property(property="rating", type="integer", example=4, nullable=true),
     * @OA\Property(property="reviews_count", type="integer", example=10)
     * )
     * )
     * )
     * )
     * ),
     * @OA\Response(
     * response=400,
     * description="پارامترهای ورودی نامعتبر",
     * @OA\JsonContent(
     * @OA\Property(property="success", type="boolean", example=false),
     * @OA\Property(property="message", type="string", example="پارامترهای فیلتر نامعتبر هستند."),
     * @OA\Property(property="error_code", type="integer", example=400)
     * )
     * ),
     * @OA\Response(
     * response=500,
     * description="خطای سرور",
     * @OA\JsonContent(
     * @OA\Property(property="success", type="boolean", example=false),
     * @OA\Property(property="message", type="string", example="خطای سرور."),
     * @OA\Property(property="error_code", type="integer", example=500)
     * )
     * )
     * )
     */
    public function index(Request $request)
    {
        $category_id = $request->input('category_id');
        $brand_ids = $request->input('brand_ids');
        $min_price = $request->input('min_price');
        $max_price = $request->input('max_price');
        $stock_status = $request->input('stock_status');
        $sort_by = $request->input('sort_by', 'latest');
        $sort_order = $request->input('sort_order', 'desc');
        $paginate = $request->input('paginate');
        $productsQuery = Product::query()
            ->detectLang()
            ->published()
            ->when($category_id,function ($q)use($category_id){
                $q->where('category_id',$category_id);
            })
            ->when($brand_ids,function ($q)use($brand_ids){
                $brandIds = array_filter(array_map('trim', explode(',', $brand_ids)), 'is_numeric');
                $q->whereIn('brand_id',$brandIds);
            })
            ->when($min_price,function ($q)use($min_price){
                $q->wherehas('prices',function ($q)use ($min_price){
                    $q->where('price','>=',$min_price);
                });
            })
            ->when($max_price,function ($q)use($max_price){
                $q->wherehas('prices',function ($q)use ($max_price){
                    $q->where('price','<=',$max_price);
                });
            })
            ->when($stock_status,function ($q)use($stock_status){
                $q->wherehas('prices',function ($q)use ($stock_status){
                    if ($stock_status == 'true'){
                        $q->where('stock',  '!=',0 );
                    }elseif ($stock_status == 'false'){
                        $q->where('stock', 0 );
                    }
                });
            })->when($sort_by && $sort_order, function ($q) use ($sort_by, $sort_order) {
                $sortOrder = in_array(strtolower($sort_order), ['asc', 'desc']) ? $sort_order : 'desc';

                switch ($sort_by) {
                    case 'latest':
                        $q->orderBy('created_at', $sortOrder);
                        break;
                    case 'cheapest':
                    case 'most_expensive':
                        $q->join('prices', 'products.id', '=', 'prices.product_id')
                            ->orderBy('prices.price', $sort_by === 'cheapest' ? 'asc' : 'desc')
                            ->select('products.*');
                        break;
                    default:
                        $q->orderBy('created_at', 'desc');
                        break;
                }
            })
            ->with(['category', 'brand']);


        if ($paginate) {
            $products = $productsQuery->paginate((int) $paginate);
        } else {
            $products = $productsQuery->get();
        }

        return $this->respondWithResourceCollection(new ProductCollection($products));
    }

    /**
     * @OA\Get(
     *     path="/v1/products/category/{category}",
     *     summary="Get category details",
     *     description="Retrieve details of a specific category",
     *     tags={"Product Management"},
     *     @OA\Parameter(
     *         name="category",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", nullable=true, example=null),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="data", type="object",
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="Electronics"),
     *                     @OA\Property(property="description", type="string", example="Category description")
     *                 )
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Category not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function category(Category $category)
    {
        $this->isShowable($category);

        if ($category->childrenCategories()->published()->count()) {
            return $this->respondWithResource(new CategoryResource($category));
        }

        return $this->respondWithResource(new CategoryResource($category));
    }

    /**
     * @OA\Get(
     *     path="/v1/products/category-products/{category}",
     *     summary="Get products in a category",
     *     description="Retrieve all products in a specific category",
     *     tags={"Product Management"},
     *     @OA\Parameter(
     *         name="category",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", nullable=true, example=null),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="data", type="array",
     *                     @OA\Items(
     *                         type="object",
     *                         @OA\Property(property="id", type="integer", example=1),
     *                         @OA\Property(property="name", type="string", example="Product Name"),
     *                         @OA\Property(property="description", type="string", example="Product description")
     *                     )
     *                 )
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Category not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function categoryProducts(Category $category)
    {
        $this->isShowable($category);

        $ids = $category->allPublishedProducts()->pluck('id');
        $products = Product::orderByStock()->frontFilter($category)->latest()->whereIn('products.id', $ids)->paginate(20);
        $min_price = Price::where('stock', '>', 0)->whereIn('product_id', $ids)->min('price');
        $max_price = Price::where('stock', '>', 0)->whereIn('product_id', $ids)->max('price');

        return $this->respondWithResourceCollection(new ProductCollection($products));
    }

    /**
     * @OA\Get(
     *     path="/v1/products/category-specials/{category}",
     *     summary="Get special products in a category",
     *     description="Retrieve all special products in a specific category",
     *     tags={"Product Management"},
     *     @OA\Parameter(
     *         name="category",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", nullable=true, example=null),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="data", type="array",
     *                     @OA\Items(
     *                         type="object",
     *                         @OA\Property(property="id", type="integer", example=1),
     *                         @OA\Property(property="name", type="string", example="Product Name"),
     *                         @OA\Property(property="description", type="string", example="Product description")
     *                     )
     *                 )
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Category not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function categorySpecials(Category $category)
    {
        $this->isShowable($category);

        $products = Product::detectLang()
            ->published()
            ->special()
            ->whereIn('category_id', $category->allChildCategories())
            ->latest()
            ->paginate(20);

        return $this->respondWithResourceCollection(new ProductCollection($products));
    }

    /**
     * @OA\Get(
     *     path="/v1/products/search",
     *     summary="Search products",
     *     description="Search for products based on a query",
     *     tags={"Product Management"},
     *     @OA\Parameter(
     *         name="q",
     *         in="query",
     *         required=true,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", nullable=true, example=null),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="data", type="array",
     *                     @OA\Items(
     *                         type="object",
     *                         @OA\Property(property="id", type="integer", example=1),
     *                         @OA\Property(property="name", type="string", example="Product Name"),
     *                         @OA\Property(property="description", type="string", example="Product description")
     *                     )
     *                 )
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Products not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function search(Request $request)
    {
        $products = Product::detectLang()
            ->published()
            ->search($request->q)
            ->orderByStock()
            ->latest()
            ->paginate(20);

        return $this->respondWithResourceCollection(new ProductCollection($products));
    }

    /**
     * @OA\Get(
     *     path="/v1/products/specials",
     *     summary="Get special products",
     *     description="Retrieve all special products",
     *     tags={"Product Management"},
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", nullable=true, example=null),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="data", type="array",
     *                     @OA\Items(
     *                         type="object",
     *                         @OA\Property(property="id", type="integer", example=1),
     *                         @OA\Property(property="name", type="string", example="Product Name"),
     *                         @OA\Property(property="description", type="string", example="Product description")
     *                     )
     *                 )
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Products not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function specials()
    {
        $products = Product::detectLang()
            ->published()
            ->special()
            ->latest()
            ->paginate(20);

        return $this->respondWithResourceCollection(new ProductCollection($products));
    }

    /**
     * @OA\Get(
     *     path="/v1/products/discount",
     *     summary="Get discounted products",
     *     description="Retrieve all discounted products",
     *     tags={"Product Management"},
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="Product Name"),
     *                     @OA\Property(property="description", type="string", example="Product description"),
     *                     @OA\Property(property="price", type="number", format="float", example=99.99),
     *                     @OA\Property(property="discount_price", type="number", format="float", example=79.99)
     *                 )
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Products not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function discount()
    {
        $products = Product::detectLang()
            ->published()
            ->available()
            ->discount()
            ->latest()
            ->paginate(20);

        return $this->respondWithResourceCollection(new ProductCollection($products));
    }

    /**
     * @OA\Get(
     *     path="/v1/products/ajax-search",
     *     summary="Search products via AJAX",
     *     description="Search for products based on a query via AJAX",
     *     tags={"Product Management"},
     *     @OA\Parameter(
     *         name="q",
     *         in="query",
     *         required=true,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="Product Name"),
     *                     @OA\Property(property="description", type="string", example="Product description"),
     *                     @OA\Property(property="price", type="number", format="float", example=99.99),
     *                     @OA\Property(property="discount_price", type="number", format="float", example=79.99)
     *                 )
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Products not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function ajax_search(Request $request)
    {
        $products = Product::detectLang()
            ->published()
            ->search($request->q)
            ->orderByStock()
            ->latest()
            ->take(7)
            ->get();

        $results = [];

        foreach ($products as $product) {
            $results[] = [
                'title' => $product->title,
                'link' => route('front.products.show', ['product' => $product]),
                'image' => $product->image ? asset($product->image) : asset('/no-image-product.png'),
                'category' => $product->category ? $product->category->title : trans('front::messages.controller.no-category'),
                'price' => $product->getLowestPrice(),
            ];
        }

        return $this->apiResponse(['success' => true, 'result' => $results]);
    }

    /**
     * @OA\Get(
     *     path="/v1/products/{product}",
     *     summary="Get product details",
     *     description="Retrieve details of a specific product",
     *     tags={"Product Management"},
     *     @OA\Parameter(
     *         name="product",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="id", type="integer", example=1),
     *                 @OA\Property(property="title", type="string", example="Product Title"),
     *                 @OA\Property(property="description", type="string", example="Product description")
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Product not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function show(Product $product)
    {
        if (!$product->isShowable()) {
            return $this->respondNotFound('Product not found');
        }

        if ($product->category) {
            $related_products = Product::published()
                ->where('id', '!=', $product->id)
                ->where('category_id', $product->category->id)
                ->orderByStock()
                ->latest()
                ->take(6)
                ->get();
        } else {
            $related_products = Product::published()
                ->where('id', '!=', $product->id)
                ->whereNull('category_id')
                ->orderByStock()
                ->latest()
                ->take(6)
                ->get();
        }

        $product->load(['comments' => function ($query) {
            $query->whereNull('comment_id')->where('status', 'accepted')->latest();
        }]);

        $reviews = $product->reviews()
            ->accepted()
            ->latest()
            ->take(10)
            ->get();

        $selected_price = $product->getPrices()->first();

        $attributeGroups = AttributeGroup::detectLang()->orderBy('ordering')->get();

        $similar_products_count = Product::whereNotIn('id', [$product->id])
            ->whereNotNull('spec_type_id')
            ->where('spec_type_id', $product->spec_type_id)
            ->published()
            ->count();

        $show_prices_chart = option('dt_show_price_change_chart', 'yes') == 'yes';

        $product->increaseViewCount();

        return $this->respondWithResource(new ProductResource($product));
    }

    /**
     * @OA\Get(
     *     path="/v1/products/download/{price}",
     *     summary="Download product file",
     *     description="Download the file associated with a product price",
     *     tags={"Product Management"},
     *     @OA\Parameter(
     *         name="price",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="string", example="File downloaded successfully"),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="File not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="File not found"),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     ),
     *     @OA\Response(
     *         response=403,
     *         description="Forbidden",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Forbidden"),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=403)
     *         )
     *     )
     * )
     */
    public function download(Price $price, Request $request)
    {
        if (!$price->product->isDownload()) {
            return $this->respondNotFound('File not found');
        }

        if (!$price->isDownloadable()) {
            return $this->respondForbidden('Forbidden');
        }

        $mac = $request->mac;
        $time = $request->time;
        $expired = Carbon::now()->addHours(5)->getTimestamp() < $time;
        $hash = config('app.key') . $time . $price->id;

        $check = Hash::check($hash, $mac);
        $file = $price->file;

        if (!$file || !Storage::disk($file->disk)->exists('product-files/' . $file->file)) {
            return $this->respondNotFound('File not found');
        }

        if ($check && !$expired) {
            return Storage::disk($file->disk)->download('product-files/' . $file->file);
        }

        return $this->respondForbidden('Download link failed');
    }

    /**
     * @OA\Post(
     *     path="/v1/products/{product}/comments",
     *     summary="Add a comment to a product",
     *     description="Add a comment to a specific product",
     *     tags={"Product Management"},
     *          security={{"BearerAuth":{}}},
     *     @OA\Parameter(
     *         name="product",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="body", type="string", example="Great product!"),
     *             @OA\Property(property="comment_id", type="integer", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="string", example="success"),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation error",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Validation error"),
     *             @OA\Property(property="errors", type="object")
     *         )
     *     )
     * )
     */
    public function comments(Product $product, Request $request)
    {
        $this->validate($request, [
            'body' => 'required|string|max:1000',
            'comment_id' => [
                'nullable',
                Rule::exists('comments', 'id')->where(function ($query) {
                    $query->where('comment_id', null);
                }),
            ],
        ]);

        $comment = $product->comments()->create([
            'body' => $request->body,
            'comment_id' => $request->comment_id,
            'user_id' => auth()->user()->id
        ]);

        if (auth()->user()->isAdmin()) {
            $comment->update([
                'status' => 'accepted'
            ]);
        }

        return $this->respondSuccess('success');
    }

    /**
     * @OA\Get(
     *     path="/v1/products/{product}/prices",
     *     summary="Get product price by attribute groups",
     *     description="Retrieve the first matching price for a product based on provided attribute groups",
     *     tags={"Prices"},
     *     security={{"BearerAuth":{}}},
     *     @OA\Parameter(
     *         name="product",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="string"),
     *         description="Product slug"
     *     ),
     *     @OA\Parameter(
     *         name="groups",
     *         in="query",
     *         required=true,
     *         @OA\Schema(
     *             type="array",
     *             @OA\Items(type="integer", example=1),
     *             description="Array of attribute group IDs"
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="id", type="integer", example=1),
     *                 @OA\Property(property="price", type="integer", example=10000),
     *                 @OA\Property(property="regular_price", type="integer", example=12000),
     *                 @OA\Property(property="sale_price", type="integer", example=10000),
     *                 @OA\Property(property="discount", type="integer", example=2000),
     *                 @OA\Property(property="discount_price", type="integer", example=10000),
     *                 @OA\Property(property="cart_max", type="integer", example=10),
     *                 @OA\Property(property="cart_min", type="integer", example=1),
     *                 @OA\Property(property="attributes", type="array", @OA\Items(type="object"))
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Price not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="هیچ قیمتی برای محصول با ویژگی‌های انتخاب‌شده یافت نشد"),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Bad Request",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="ورودی نامعتبر است"),
     *             @OA\Property(property="error_code", type="integer", example=400)
     *         )
     *     )
     * )
     */
    public function prices(Request $request, Product $product)
    {
        $request->validate([
            'groups' => 'nullable|array',
            'groups.*' => 'required|exists:attributes,id'
        ]);

        $query = $product->getPrices();

        if ($request->has('groups')){
            foreach ($request->groups as $attribute_id) {
                $query = $query->whereHas('get_attributes', function ($q) use ($attribute_id) {
                    $q->where('attribute_id', $attribute_id);
                });
            }
        }


        $selected_price = $query->first();

        if (!$selected_price) {
            return response([
                'success' => false,
                'message' => 'هیچ قیمتی برای محصول با ویژگی‌های انتخاب‌شده یافت نشد',
                'error_code' => 404
            ], 404);
        }

        return $this->respondWithResource(PriceResource::make($selected_price));
    }

    /**
     * @OA\Get(
     *     path="/v1/products/compare",
     *     summary="Compare products",
     *     description="Compare up to three products",
     *     tags={"Product Management"},
     *     @OA\Parameter(
     *         name="product1",
     *         in="query",
     *         required=true,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Parameter(
     *         name="product2",
     *         in="query",
     *         required=false,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Parameter(
     *         name="product3",
     *         in="query",
     *         required=false,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="Product Name"),
     *                     @OA\Property(property="description", type="string", example="Product description"),
     *                     @OA\Property(property="price", type="number", format="float", example=99.99),
     *                     @OA\Property(property="discount_price", type="number", format="float", example=79.99)
     *                 )
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Products not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function compare($product1, $product2 = null, $product3 = null)
    {
        $product1 = Product::whereHas('specType')->findOrFail($product1);
        $products[] = $product1;
        $products_id[] = $product1->id;

        $groups_id = $product1->specificationGroups()->pluck('specification_groups.id')->unique()->toArray();

        if ($product2) {
            $product2 = Product::whereNotIn('id', $products_id)->where('spec_type_id', $product1->spec_type_id)->findOrFail($product2);
            $products[] = $product2;
            $products_id[] = $product2->id;

            $groups_id = array_merge($groups_id, $product2->specificationGroups()->pluck('specification_groups.id')->unique()->toArray());
        }

        if ($product3) {
            $product3 = Product::whereNotIn('id', $products_id)->where('spec_type_id', $product1->spec_type_id)->findOrFail($product3);
            $products[] = $product3;

            $groups_id = array_merge($groups_id, $product3->specificationGroups()->pluck('specification_groups.id')->unique()->toArray());
        }

        $groups_id = array_unique($groups_id);
        $products = collect($products);

        $groups = SpecificationGroup::whereIn('id', $groups_id)->orderByRaw('FIELD(id,' . implode(',', $groups_id) . ')')->get();

        return $this->respondWithResourceCollection(new ProductCollection($products));
    }

    /**
     * @OA\Post(
     *     path="/v1/products/similar-compare",
     *     summary="Find similar products for comparison",
     *     description="Find similar products based on search query and selected products",
     *     tags={"Product Management"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="search", type="string", example="Product name"),
     *             @OA\Property(property="products", type="array",
     *                 @OA\Items(type="integer", example=1)
     *             ),
     *             @OA\Property(property="current_url", type="string", example="http://example.com")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="Product Name"),
     *                     @OA\Property(property="description", type="string", example="Product description"),
     *                     @OA\Property(property="price", type="number", format="float", example=99.99),
     *                     @OA\Property(property="discount_price", type="number", format="float", example=79.99)
     *                 )
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation error",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Validation error"),
     *             @OA\Property(property="errors", type="object")
     *         )
     *     )
     * )
     */
    public function similarCompare(Request $request)
    {
        $request->validate([
            'search' => 'required|string',
            'products' => 'required|array',
            'products.*' => 'required|exists:products,id',
            'current_url' => 'required|string',
        ]);

        $current_url = $request->current_url;
        $products_id = $request->products;
        $spec_type = Product::find(reset($products_id))->spec_type_id;

        $similar_products = Product::detectLang()->whereNotIn('id', $products_id)
            ->where(function ($query) use ($request) {
                $query->where('title', 'like', '%' . $request->search . '%')->orWhere('title', 'like', '%' . $request->search . '%');
            })
            ->where('spec_type_id', $spec_type)
            ->orderByStock()
            ->take(20)
            ->get();

        $products = Product::whereIn('id', $products_id)->get();

        return $this->respondWithResourceCollection(new ProductCollection($similar_products));
    }

    /**
     * @OA\Get(
     *     path="/v1/products/price-chart/{price}",
     *     summary="Get price chart data",
     *     description="Retrieve price chart data for a specific product price",
     *     tags={"Product Management"},
     *     @OA\Parameter(
     *         name="price",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="array",
     *                 @OA\Items(type="object",
     *                     @OA\Property(property="date", type="string", example="01 January"),
     *                     @OA\Property(property="price", type="number", example=1000),
     *                     @OA\Property(property="discount_price", type="number", example=900),
     *                     @OA\Property(property="discount", type="number", example=10)
     *                 )
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Price not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function priceChart(Price $price)
    {
        $data = $this->getPriceData($price);

        return $this->apiResponse(['success' => true, 'result' => $data]);
    }

    private function getPriceData($price)
    {
        $data = [];

        for ($i = 1; $i <= 30; $i++) {
            $date = Jalalian::now()->subDays($i)->format('%d %B');
            $data[$i]['date'] = $date;

            $last_date = $price->changes()
                ->whereDate('price_changes.created_at', '<=', now()->subDays($i))
                ->latest('price_changes.created_at')
                ->first();

            if (!$last_date) {
                $data[$i]['price'] = null;
                $data[$i]['discount_price'] = null;
                $data[$i]['discount'] = null;

                continue;
            }

            $last_min_price = $price->changes()->whereDate('price_changes.created_at', $last_date->created_at)->orderBy(DB::raw("`price` - (`price` * `discount` / 100)"))->first();
            $data[$i]['price'] = $last_min_price->price;
            $data[$i]['discount_price'] = $last_min_price->price - ($last_min_price->price * $last_min_price->discount / 100);
            $data[$i]['discount'] = $last_min_price->discount;
        }

        return $data;
    }

    private function isShowable(Category $category)
    {
        if ($category->type != 'productcat' || !$category->isPublished()) {
            abort(404);
        }
    }
}
