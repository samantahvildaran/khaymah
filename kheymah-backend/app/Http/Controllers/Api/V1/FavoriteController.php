<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\Favorite\FavoriteCollection;
use App\Http\Resources\Api\V1\Product\ProductCollection;
use App\Models\Favorite;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    /**
     * @OA\Get (
     *     path="v1/favorites",
     *     summary="Add or remove a product from favorites",
     *     description="Toggle a product in the user's favorites list",
     *     tags={"Favorites"},
     *     security={{"BearerAuth":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Product added to or removed from favorites",
     *         @OA\JsonContent(
     *             @OA\Property(property="action", type="string", example="create")
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Bad Request",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="Invalid product ID"),
     *             @OA\Property(property="error_code", type="integer", example=400)
     *         )
     *     ),
     *     @OA\Response(
     *         response=401,
     *         description="Unauthorized",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="Unauthorized"),
     *             @OA\Property(property="error_code", type="integer", example=401)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Product not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="Product not found"),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function index()
    {
        $favorites = auth()->user()->favorites()->latest()->paginate(20);

        return $this->respondWithResourceCollection(new FavoriteCollection($favorites));
    }

    /**
     * @OA\Post(
     *     path="v1/favorites",
     *     summary="Add or remove a product from favorites",
     *     description="Toggle a product in the user's favorites list",
     *     tags={"Favorites"},
     *     security={{"BearerAuth":{}}},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"product_id"},
     *             @OA\Property(property="product_id", type="integer", example=1)
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Product added to or removed from favorites",
     *         @OA\JsonContent(
     *             @OA\Property(property="action", type="string", example="create")
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Bad Request",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="Invalid product ID"),
     *             @OA\Property(property="error_code", type="integer", example=400)
     *         )
     *     ),
     *     @OA\Response(
     *         response=401,
     *         description="Unauthorized",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="Unauthorized"),
     *             @OA\Property(property="error_code", type="integer", example=401)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Product not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="Product not found"),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function store(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id'
        ]);

        $user = auth()->user();

        $favorite = Favorite::where('user_id', $user->id)->where('product_id', $request->product_id)->first();

        if (!$favorite) {
            $user->favorites()->create([
                'product_id' => $request->product_id
            ]);

            $action = 'create';
        } else {
            $favorite->delete();
            $action = 'delete';
        }

        return $this->respondSuccess('با موفقیت به لیست علاقه مندی شما اضافه شد');
    }

    /**
     * @OA\Delete(
     *     path="v1/favorites/{favorite}",
     *     summary="Remove a product from favorites",
     *     description="Remove a specific product from the user's favorites list",
     *     tags={"Favorites"},
     *     security={{"BearerAuth":{}}},
     *     @OA\Parameter(
     *         name="favorite",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="integer"),
     *         description="Favorite ID"
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Product removed from favorites",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", example="Product removed from favorites")
     *         )
     *     ),
     *     @OA\Response(
     *         response=401,
     *         description="Unauthorized",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="Unauthorized"),
     *             @OA\Property(property="error_code", type="integer", example=401)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Favorite not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="Favorite not found"),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function destroy(Favorite $favorite)
    {
        if ($favorite->user_id != auth()->user()->id) {
            abort(404);
        }

        $favorite->delete();

        return $this->respondSuccess('با موفقیت از لیست علاقه مندی ها حذف شد');
    }
}
