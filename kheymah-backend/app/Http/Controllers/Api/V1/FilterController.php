<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Filter;
use App\Models\ProductSpecification;
use App\Models\StaticFilter;
use App\Models\AttributeGroup;
use App\Models\Specification;
use Illuminate\Http\Request;

class FilterController extends Controller
{
    /**
     * @OA\Get(
     * path="/v1/filters",
     * summary="Get list of active filters for product listing",
     * description="Retrieve all active filters with their related filterable items (StaticFilter, AttributeGroup, Specification) and their dynamically populated options for front-end use.",
     * tags={"Filters"},
     * @OA\Response(
     * response=200,
     * description="Successful response",
     * @OA\JsonContent(
     * @OA\Property(property="status", type="string", example="success"),
     * @OA\Property(
     * property="data",
     * type="array",
     * @OA\Items(
     * type="object",
     * @OA\Property(property="id", type="integer", example=1, description="ID of the filter group"),
     * @OA\Property(property="title", type="string", example="فیلتر محصولات", description="Title of the filter group"),
     * @OA\Property(
     * property="filters",
     * type="array",
     * description="List of individual filter options within this group",
     * @OA\Items(
     * type="object",
     * @OA\Property(property="id", type="integer", example=1, description="ID of the filterable item (e.g., StaticFilter, AttributeGroup, Specification)"),
     * @OA\Property(property="type", type="string", enum={"static_filter", "attributeGroup", "specification"}, example="static_filter", description="Type of the filterable item"),
     * @OA\Property(property="title", type="string", example="رنگ", description="Title or name of the filterable item"),
     * @OA\Property(property="ordering", type="integer", example=1, description="Display order of the filter item"),
     * @OA\Property(property="active", type="boolean", example=true, description="Whether this filter item is active"),
     * @OA\Property(property="separator", type="string", nullable=true, example=",", description="Separator for specifications (if applicable)"),
     * @OA\Property(
     * property="options",
     * type="array",
     * description="List of selectable options for this filter. Populated based on filter type and available data.",
     * @OA\Items(
     * type="object",
     * @OA\Property(property="id", type="integer", example=1, description="ID of the option (attribute ID, brand ID, etc.)"),
     * @OA\Property(property="name", type="string", example="آبی", description="Display name of the option"),
     * @OA\Property(property="value", type="string", nullable=true, example="#0000FF", description="Value associated with the option (e.g., hex code for color, actual spec value)"),
     * )
     * )
     * )
     * )
     * )
     * )
     * )
     * ),
     * @OA\Response(
     * response=500,
     * description="Server error",
     * @OA\JsonContent(
     * @OA\Property(property="status", type="string", example="error"),
     * @OA\Property(property="message", type="string", example="خطایی رخ داد. لطفاً دوباره تلاش کنید."),
     * @OA\Property(property="error_code", type="integer", example=500)
     * )
     * )
     * )
     */
    public function apiIndex(Request $request)
    {
//        try {
            $filters = Filter::with([
                'related' => function ($query) {
                    $query->where('active', true)
                        ->orderBy('ordering')
                        ->with([
                            'filterable' => function ($query) {
                                $query->when($query->getModel() instanceof AttributeGroup, function ($q) {
                                    $q->select('id', 'name')->with(['get_attributes' => function ($q) {
                                        $q->select('id', 'attribute_group_id', 'name', 'value');
                                    }]);
                                })->when($query->getModel() instanceof StaticFilter, function ($q) {
                                    // SELECT type FROM static_filters
                                    $q->select('id', 'title', 'type');
                                })->when($query->getModel() instanceof Specification, function ($q) {
                                    $q->select('id', 'name as title'); // Specifications table has 'name' not 'title'
                                });
                            }
                        ]);
                }
            ])->get();

            $response = $filters->map(function ($filter) {
                return [
                    'id' => $filter->id,
                    'title' => $filter->title,
                    'filters' => $filter->related->map(function ($related) {
                        $data = [
                            'id' => $related->filterable_id,
                            'type' => $this->getFilterType($related->filterable_type),
                            'title' => $related->filterable->title ?? $related->filterable->name,
                            'ordering' => $related->ordering,
                            'active' => (bool) $related->active,
                            'separator' => $related->separator,
                            'options' => [], // Initialize as empty array
                        ];

                        if ($related->filterable_type === AttributeGroup::class) {
                            $data['options'] = $related->filterable->get_attributes->map(function ($attribute) {
                                return [
                                    'id' => $attribute->id,
                                    'name' => $attribute->name,
                                    'value' => $attribute->value,
                                ];
                            })->toArray();
                        } elseif ($related->filterable_type === StaticFilter::class) {
                            // منطق برای پر کردن options برای StaticFilter
                            // از ستون 'type' در جدول static_filters استفاده می‌کنیم
                            switch ($related->filterable->type) {
                                case 'boolean': // برای فیلترهایی مثل "موجودی محصول"
                                    $data['options'] = [
                                        ['id' => 1, 'name' => 'موجود', 'value' => 'true'],
                                        ['id' => 0, 'name' => 'ناموجود', 'value' => 'false'],
                                    ];
                                    break;
                                case 'brand': // برای فیلتر "برند محصول"
                                    $brands = Brand::select('id', 'name')->orderBy('name')->get();
                                    $data['options'] = $brands->map(function ($brand) {
                                        return ['id' => $brand->id, 'name' => $brand->name, 'value' => $brand->id]; // value میتونه همون id باشه
                                    })->toArray();
                                    break;
                                case 'child_category': // برای "فیلتر زیرشاخه ها"
                                    // فرض می‌کنیم زیرشاخه‌ها، دسته‌بندی‌های محصول با type 'productcat' هستند
                                    $categories = Category::where('type', 'productcat') // فرض می‌کنیم category_id = 1 در static_filters به این معنی است که زیرشاخه‌های دسته‌بندی‌های محصول را نشان دهد
                                    ->select('id', 'title as name')
                                        ->orderBy('ordering')
                                        ->get();
                                    $data['options'] = $categories->map(function ($category) {
                                        return ['id' => $category->id, 'name' => $category->name, 'value' => $category->id];
                                    })->toArray();
                                    break;
                                case 'price': // برای "فیلتر قیمت محصول"
                                    // فیلتر قیمت معمولا به صورت رنج (Range) است و Options ثابتی ندارد
                                    // یا باید بازه‌های قیمتی از پیش تعریف شده را اینجا برگردانید
                                    // یا فرانت‌اند خودش UI مربوط به Range Slider را پیاده سازی کند.
                                    // در اینجا، ما یک نوع خاص برای فرانت‌اند تعریف می‌کنیم تا بداند این یک فیلتر Range است.
                                    $data['options'] = [
                                        // اگر بازه های قیمتی خاصی دارید، اینجا اضافه کنید. مثلا:
                                        // ['id' => 1, 'name' => 'زیر ۱۰۰ هزار', 'value' => '0-100000'],
                                        // ['id' => 2, 'name' => '۱۰۰ تا ۵۰۰ هزار', 'value' => '100000-500000'],
                                        // اگر نه، آرایه خالی بماند و فرانت‌اند خودش از min_price و max_price استفاده کند.
                                    ];
                                    $data['range_filter'] = true; // یک فلگ برای فرانت‌اند که این یک فیلتر بازه‌ای است
                                    break;
                                default:
                                    $data['options'] = []; // برای انواع StaticFilter نامشخص یا بدون گزینه
                                    break;
                            }
                        } elseif ($related->filterable_type === Specification::class) {
                            // منطق برای پر کردن options برای Specification
                            // تمام مقادیر DISTINCT برای این specification_id را از product_specification جدول استخراج می‌کنیم
                            $specificationId = $related->filterable_id;
                            $distinctValues = ProductSpecification::where('specification_id', $specificationId)
                                ->distinct()
                                ->pluck('value')
                                ->filter() // حذف مقادیر خالی یا null
                                ->map(function($value, $key) {
                                    // یک ID موقت یا همان value برای هر مقدار یکتا
                                    return ['id' => $value, 'name' => $value, 'value' => $value];
                                })->values()->toArray(); // values() برای بازنشانی کلیدها بعد از map
                            $data['options'] = $distinctValues;
                        }

                        return $data;
                    })->toArray(),
                ];
            });

            return response()->json([
                'status' => 'success',
                'data' => $response
            ], 200);
//        } catch (\Exception $e) {
//
//            return response()->json([
//                'status' => 'error',
//                'message' => 'خطایی در دریافت فیلترها رخ داد. لطفاً دوباره تلاش کنید.',
//                'error_code' => 500,
//            ], 500);
//        }
    }

    private function getFilterType($filterableType)
    {
        switch ($filterableType) {
            case StaticFilter::class:
                return 'static_filter';
            case AttributeGroup::class:
                return 'attributeGroup';
            case Specification::class:
                return 'specification';
            default:
                return null;
        }
    }
}
