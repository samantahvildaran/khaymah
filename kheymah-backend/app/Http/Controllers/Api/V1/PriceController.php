<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\Price\PriceCollection;
use App\Http\Resources\Api\V1\Price\PriceResource;
use App\Models\AttributeGroup;
use App\Models\Product;
use Illuminate\Http\Request;
use App\Traits\ApiResponseTrait;

class PriceController extends Controller
{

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
    public function index(Request $request, Product $product)
    {
        $request->validate([
            'groups' => 'required|array',
            'groups.*' => 'required|exists:attributes,id'
        ]);

        $query = $product->getPrices();

        foreach ($request->groups as $attribute_id) {
            $query = $query->whereHas('get_attributes', function ($q) use ($attribute_id) {
                $q->where('attribute_id', $attribute_id);
            });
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
}
