<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\Brand\BrandCollection;
use App\Models\Brand;
use Illuminate\Http\Request;

class BrandController extends Controller
{
    /**
     * @OA\Get(
     * path="/v1/brands",
     * summary="دریافت لیست برندها",
     * description="لیست تمام برندهای محصولات را بازمی‌گرداند.",
     * tags={"برندها و سایزها"},
     * @OA\Response(
     * response=200,
     * description="لیست برندها با موفقیت دریافت شد.",
     * @OA\JsonContent(
     * @OA\Property(property="status", type="string", example="success"),
     * @OA\Property(
     * property="data",
     * type="array",
     * @OA\Items(
     * type="object",
     * @OA\Property(property="id", type="integer", example=1, description="شناسه برند"),
     * @OA\Property(property="name", type="string", example="مریم آبادی", description="نام برند"),
     * @OA\Property(property="slug", type="string", example="maryam-abadi", nullable=true, description="اسلاگ برند"),
     * @OA\Property(property="image", type="string", example="http://example.com/uploads/brands/brand_logo.jpg", nullable=true, description="مسیر تصویر برند"),
     * @OA\Property(property="description", type="string", example="توضیحات کامل درباره برند.", nullable=true, description="توضیحات برند")
     * )
     * )
     * )
     * ),
     * @OA\Response(
     * response=500,
     * description="خطای سرور",
     * @OA\JsonContent(
     * @OA\Property(property="status", type="string", example="error"),
     * @OA\Property(property="message", type="string", example="خطایی در دریافت برندها رخ داد."),
     * @OA\Property(property="error_code", type="integer", example=500)
     * )
     * )
     * )
     */
    public function index()
    {
        try {
            $brands = Brand::all();

        return $this->respondWithResourceCollection(BrandCollection::collection($brands));
        } catch (\Exception $e) {
            return  $this->respondError($e->getMessage());
        }
    }
}
