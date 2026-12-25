<?php

namespace App\Http\Controllers;

use App\Http\Traits\Helpers\ApiResponseTrait;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Bus\DispatchesJobs;
use Illuminate\Foundation\Validation\ValidatesRequests;
use Illuminate\Routing\Controller as BaseController;
use OpenApi\Annotations as OA;

class Controller extends BaseController
{
    use AuthorizesRequests, DispatchesJobs, ValidatesRequests, ApiResponseTrait;
}
/**
 * @OA\Info(
 *     version="1.0.0",
 *     title="API Documentation",
 *     description="This is the API documentation for the Laravel application.",
 *     @OA\Contact(
 *         email="your-email@example.com"
 *     ),
 *     @OA\License(
 *         name="Apache 2.0",
 *         url="http://www.apache.org/licenses/LICENSE-2.0.html"
 *     )
 * )
 *
 * @OA\Server(
 *     url="/api",
 *     description="Main API server"
 * )
 * @OA\SecurityScheme(
 *       securityScheme="BearerAuth",
 *       type="http",
 *       scheme="bearer",
 *       bearerFormat="Sanctum",
 *       description="Enter your Bearer token (e.g., Bearer <token>)"
 *   )
 */

class SwaggerController
{
    // این کلاس فقط برای مستندات Swagger استفاده می‌شود و نیازی به متدهای دیگر ندارد.
}
