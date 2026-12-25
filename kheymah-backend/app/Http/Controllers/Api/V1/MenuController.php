<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\Menu\MenuCollection;
use App\Models\Category;
use App\Models\Menu;
use Illuminate\Http\Request;

class MenuController extends Controller
{

    /**
     * @OA\Get(
     *     path="/v1/menus",
     *     summary="Retrieve menu list",
     *     description="Fetches the list of main menus (menus without parents) along with their submenus.",
     *     tags={"Menus Management"},
     *     security={{"BearerAuth":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Successful response",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", nullable=true, example=null),
     *             @OA\Property(property="result", type="array", @OA\Items(
     *                 @OA\Property(property="id", type="integer", example=1),
     *                 @OA\Property(property="type", type="string", example="main"),
     *                 @OA\Property(property="static_type", type="string", nullable=true, example="header"),
     *                 @OA\Property(property="title", type="string", nullable=true, example="Home"),
     *                 @OA\Property(property="link", type="string", nullable=true, example="/home"),
     *                 @OA\Property(property="menuable_id", type="integer", nullable=true, example=null),
     *                 @OA\Property(property="menu_id", type="integer", nullable=true, example=null),
     *                 @OA\Property(property="ordering", type="integer", nullable=true, example=1),
     *                 @OA\Property(property="children_menus", type="array", @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=2),
     *                     @OA\Property(property="type", type="string", example="sub"),
     *                     @OA\Property(property="static_type", type="string", nullable=true, example="dropdown"),
     *                     @OA\Property(property="title", type="string", nullable=true, example="About Us"),
     *                     @OA\Property(property="link", type="string", nullable=true, example="/about"),
     *                     @OA\Property(property="menuable_id", type="integer", nullable=true, example=null),
     *                     @OA\Property(property="menu_id", type="integer", nullable=true, example=1),
     *                     @OA\Property(property="ordering", type="integer", nullable=true, example=1)
     *                 )),
     *                 @OA\Property(property="created_at", type="string", format="date-time", example="2024-01-01T00:00:00.000Z"),
     *                 @OA\Property(property="updated_at", type="string", format="date-time", example="2024-01-01T12:00:00.000Z")
     *             ))
     *         )
     *     ),
     *     @OA\Response(
     *         response=401,
     *         description="Unauthorized",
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
     *                 @OA\Property(property="file", type="string", example="/var/www/html/app/Http/Controllers/Api/V1/MenuController.php"),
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
        $menus = Menu::detectLang()->whereNull('menu_id')
            ->with('childrenMenus')
            ->orderBy('ordering')
            ->get();


        return $this->respondWithResourceCollection(new MenuCollection($menus));
    }
}
