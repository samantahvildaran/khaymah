<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\Slider\SliderCollection;
use App\Models\Slider;
use Illuminate\Http\Request;

class SliderController extends Controller
{
    /**
     * @OA\Get(
     *     path="/v1/sliders",
     *     summary="Retrieve a list of sliders",
     *     description="Fetch all sliders, ordered by the 'ordering' field, with language detection applied.",
     *     tags={"Sliders Management"},
     *     security={{"BearerAuth":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Successful response",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", nullable=true, example=null),
     *             @OA\Property(property="result", type="array", @OA\Items(
     *                 @OA\Property(property="id", type="integer", example=1),
     *                 @OA\Property(property="title", type="string", nullable=true, example="Sample Slider"),
     *                 @OA\Property(property="description", type="string", nullable=true, example="This is a sample description."),
     *                 @OA\Property(property="image", type="string", example="https://example.com/slider.jpg"),
     *                 @OA\Property(property="published", type="boolean", example=true),
     *                 @OA\Property(property="link", type="string", nullable=true, example="https://example.com"),
     *                 @OA\Property(property="ordering", type="integer", nullable=true, example=1),
     *                 @OA\Property(property="group", type="string", example="homepage"),
     *                 @OA\Property(property="created_at", type="string", format="date-time", example="2024-01-01T00:00:00.000Z"),
     *                 @OA\Property(property="updated_at", type="string", format="date-time", example="2024-01-01T12:00:00.000Z")
     *             ))
     *         )
     *     ),
     *     @OA\Response(
     *         response=401,
     *         description="Unauthenticated",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Unauthenticated."),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=401)
     *         )
     *     ),
     *     @OA\Response(
     *         response=500,
     *         description="Server error",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Server error."),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="exception", type="object",
     *                 @OA\Property(property="message", type="string", example="Exception message here"),
     *                 @OA\Property(property="file", type="string", example="/var/www/html/app/Http/Controllers/Api/V1/SliderController.php"),
     *                 @OA\Property(property="line", type="integer", example=42),
     *                 @OA\Property(property="code", type="integer", example=500),
     *                 @OA\Property(property="trace", type="array", @OA\Items(type="string"))
     *             ),
     *             @OA\Property(property="error_code", type="integer", example=500)
     *         )
     *     )
     * )
     */

    public function index()
    {
        $sliders = Slider::detectLang()->orderBy('ordering')->get();

        return $this->respondWithResource(new SliderCollection($sliders));
    }
}
