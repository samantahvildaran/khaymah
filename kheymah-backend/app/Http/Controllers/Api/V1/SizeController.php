<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\Size\SizeCollection;
use App\Models\Size;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

class SizeController extends Controller
{
    /**
     * @OA\Get(
     * path="/v1/sizes",
     * summary="دریافت لیست سایزها",
     * description="لیست تمام سایزهای محصولات را بازمی‌گرداند. امکان فیلتر بر اساس گروه سایز (size_type_id) وجود دارد.",
     * tags={"برندها و سایزها"},
     * @OA\Parameter(
     * name="size_type_id",
     * in="query",
     * description="فیلتر سایزها بر اساس شناسه گروه سایز. می‌تواند یک یا چند شناسه (با کاما جدا شده) باشد.",
     * required=false,
     * @OA\Schema(type="string", example="1")
     * ),
     * @OA\Response(
     * response=200,
     * description="لیست سایزها با موفقیت دریافت شد.",
     * @OA\JsonContent(
     * @OA\Property(property="status", type="string", example="success"),
     * @OA\Property(
     * property="data",
     * type="array",
     * @OA\Items(
     * type="object",
     * @OA\Property(property="id", type="integer", example=7, description="شناسه سایز"),
     * @OA\Property(property="title", type="string", example="L", description="عنوان سایز"),
     * @OA\Property(property="size_type_id", type="integer", example=1, description="شناسه گروه سایز"),
     * @OA\Property(property="size_type_title", type="string", example="اندازه لباس", nullable=true, description="عنوان گروه سایز"),
     * @OA\Property(property="ordering", type="integer", example=1, nullable=true, description="ترتیب نمایش")
     * )
     * )
     * )
     * ),
     * @OA\Response(
     * response=500,
     * description="خطای سرور",
     * @OA\JsonContent(
     * @OA\Property(property="status", type="string", example="error"),
     * @OA\Property(property="message", type="string", example="خطایی در دریافت سایزها رخ داد."),
     * @OA\Property(property="error_code", type="integer", example=500)
     * )
     * )
     * )
     */
    public function index(Request $request)
    {
        try {
            $sizesQuery = Size::query()->with('sizeType');

            $sizesQuery->when($request->filled('size_type_id'), function (Builder $query) use ($request) {
                $sizeTypeIds = explode(',', $request->input('size_type_id'));
                $query->whereIn('size_type_id', $sizeTypeIds);
            });

            $sizes = $sizesQuery->orderBy('ordering')->get(); // مرتب‌سازی بر اساس ordering

            return $this->respondWithResourceCollection(SizeCollection::collection($sizes));
        } catch (\Exception $e) {
         return $this->respondError($e->getMessage());
        }
    }
}
