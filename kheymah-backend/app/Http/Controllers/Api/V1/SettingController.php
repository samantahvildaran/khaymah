<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Option;
use App\Models\Order;
use Illuminate\Http\Request;

class SettingController extends Controller
{
    /**
     * @OA\Get(
     *     path="/v1/settings",
     *     summary="Get site settings",
     *     description="Retrieve site name and logo.",
     *     tags={"Settings"},
     *     @OA\Response(
     *         response=200,
     *         description="Site settings retrieved successfully",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", example=null),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="data", type="object",
     *                     @OA\Property(property="site_name", type="string", example="My Awesome Site"),
     *                     @OA\Property(property="info_icon", type="string", example="https://example.com/icon.png"),
     *                     @OA\Property(property="info_logo", type="string", example="https://example.com/logo.png"),
     *                     @OA\Property(property="info_tel", type="string", example="1234567890"),
     *                     @OA\Property(property="info_fax", type="string", example="1234567890"),
     *                     @OA\Property(property="info_address", type="string", example="123 Main St"),
     *                     @OA\Property(property="info_postal_code", type="string", example="12345")
     *                 )
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Settings not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Settings not found")
     *         )
     *     )
     * )
     */
    public function index(Request $request)
    {
        $options = Option::all()->pluck('option_value', 'option_name')->toArray();

        $settings = [];
        foreach ($options as $key => $value) {
            if (in_array($key, ['info_icon', 'info_logo'])) {
                $settings[$key] = asset($value);
            } else {
                if ($key === 'info_site_title') {
                    $settings['site_name'] = $value;
                } else {
                    $settings[$key] = $value;
                }
            }
        }
        $settings['order_paid'] = Order::query()->where('status', 'paid')->count();

        return $this->apiResponse(['result' => $settings]);
    }
}
