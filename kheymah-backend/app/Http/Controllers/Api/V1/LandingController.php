<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\Landing\LandingCollection;
use App\Http\Resources\Api\V1\Landing\LandingResource;
use App\Models\Landing;
use Illuminate\Http\Request;

class LandingController extends Controller
{
    /**
     * @OA\Get(
     *     path="/v1/landings",
     *     summary="Get list of published landings",
     *     description="Retrieve a paginated list of published landings.",
     *     tags={"Landing Management"},
     *     @OA\Parameter(
     *         name="per_page",
     *         in="query",
     *         required=false,
     *         @OA\Schema(type="integer", example=20),
     *         description="Number of landings per page"
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful response",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", nullable=true, example=null),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="data", type="array",
     *                     @OA\Items(
     *                         type="object",
     *                         @OA\Property(property="id", type="integer", example=1),
     *                         @OA\Property(property="title", type="string", example="Landing Title"),
     *                         @OA\Property(property="slug", type="string", example="landing-title"),
     *                         @OA\Property(property="image", type="string", nullable=true, example="landings/images/image.jpg"),
     *                         @OA\Property(property="video", type="string", nullable=true, example="landings/videos/video.mp4"),
     *                         @OA\Property(property="phone_number", type="string", nullable=true, example="+1234567890"),
     *                         @OA\Property(property="short_description", type="string", nullable=true, example="Short description..."),
     *                         @OA\Property(property="content", type="string", nullable=true, example="Full content..."),
     *                         @OA\Property(property="published", type="boolean", example=true),
     *                         @OA\Property(property="show_in_main", type="boolean", example=false),
     *                         @OA\Property(property="view", type="integer", example=100),
     *                         @OA\Property(property="project_id", type="integer", example=1),
     *                         @OA\Property(property="user_id", type="integer", example=1),
     *                         @OA\Property(property="created_at", type="string", format="date-time", example="2024-01-01T00:00:00.000Z"),
     *                         @OA\Property(property="updated_at", type="string", format="date-time", example="2024-01-01T12:00:00.000Z")
     *                     )
     *                 ),
     *                 @OA\Property(property="links", type="object",
     *                     @OA\Property(property="first", type="string", example="http://api.example.com/v1/landings?page=1"),
     *                     @OA\Property(property="last", type="string", example="http://api.example.com/v1/landings?page=10"),
     *                     @OA\Property(property="prev", type="string", example=null),
     *                     @OA\Property(property="next", type="string", example="http://api.example.com/v1/landings?page=2")
     *                 ),
     *                 @OA\Property(property="meta", type="object",
     *                     @OA\Property(property="current_page", type="integer", example=1),
     *                     @OA\Property(property="from", type="integer", example=1),
     *                     @OA\Property(property="last_page", type="integer", example=10),
     *                     @OA\Property(property="path", type="string", example="http://api.example.com/v1/landings"),
     *                     @OA\Property(property="per_page", type="integer", example=20),
     *                     @OA\Property(property="to", type="integer", example=20),
     *                     @OA\Property(property="total", type="integer", example=200)
     *                 )
     *             )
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
     *                 @OA\Property(property="file", type="string", example="/var/www/html/app/Http/Controllers/Api/V1/LandingController.php"),
     *                 @OA\Property(property="line", type="integer", example=42),
     *                 @OA\Property(property="code", type="integer", example=500),
     *                 @OA\Property(property="trace", type="array", @OA\Items(type="string"))
     *             ),
     *             @OA\Property(property="error_code", type="integer", example=500)
     *         )
     *     )
     * )
     */
    public function index(Request $request)
    {
        $per_page = $request->per_page ?: 20;

        $landings = Landing::query()->where('published',true)
            ->latest()
            ->paginate($per_page);

        return $this->respondWithResourceCollection(new LandingCollection($landings));
    }

    /**
     * @OA\Get(
     *     path="/v1/landings/{landing}",
     *     summary="Get a specific landing",
     *     description="Retrieve the details of a specific landing by its slug and increment view count.",
     *     tags={"Landing Management"},
     *     @OA\Parameter(
     *         name="landing",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="string"),
     *         description="The slug of the landing"
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful response",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", nullable=true, example=null),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="id", type="integer", example=1),
     *                 @OA\Property(property="title", type="string", example="Landing Title"),
     *                 @OA\Property(property="slug", type="string", example="landing-title"),
     *                 @OA\Property(property="image", type="string", nullable=true, example="landings/images/image.jpg"),
     *                 @OA\Property(property="video", type="string", nullable=true, example="landings/videos/video.mp4"),
     *                 @OA\Property(property="phone_number", type="string", nullable=true, example="+1234567890"),
     *                 @OA\Property(property="short_description", type="string", nullable=true, example="Short description..."),
     *                 @OA\Property(property="content", type="string", nullable=true, example="Full content..."),
     *                 @OA\Property(property="published", type="boolean", example=true),
     *                 @OA\Property(property="show_in_main", type="boolean", example=false),
     *                 @OA\Property(property="view", type="integer", example=100),
     *                 @OA\Property(property="project_id", type="integer", example=1),
     *                 @OA\Property(property="user_id", type="integer", example=1),
     *                 @OA\Property(property="created_at", type="string", format="date-time", example="2024-01-01T00:00:00.000Z"),
     *                 @OA\Property(property="updated_at", type="string", format="date-time", example="2024-01-01T12:00:00.000Z")
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Landing not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Landing not found."),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=404)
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
     *                 @OA\Property(property="file", type="string", example="/var/www/html/app/Http/Controllers/Api/V1/LandingController.php"),
     *                 @OA\Property(property="line", type="integer", example=42),
     *                 @OA\Property(property="code", type="integer", example=500),
     *                 @OA\Property(property="trace", type="array", @OA\Items(type="string"))
     *             ),
     *             @OA\Property(property="error_code", type="integer", example=500)
     *         )
     *     )
     * )
     */
    public function show(Landing $landing)
    {
        if (!$landing->isPublished()) {
            abort(404, 'لندینگ پیدا نشد!');
        }

        // Increment view count
        $landing->increment('view');

        return $this->respondWithResource(new LandingResource($landing));
    }
}
