<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\Cart\StoreCartRequest;
use App\Http\Resources\Api\V1\Cart\CartResource;
use App\Models\Cart;
use App\Models\Price;
use App\Models\Product;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cookie;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class CartController extends Controller
{

    /**
     * @OA\Get(
     *     path="/v1/cart",
     *     summary=" User Cart",
     *     description="Show Login User Cart",
     *     tags={"Cart"},
     *               security={{"BearerAuth":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="cart", type="object")
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Bad Request",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Error message"),
     *             @OA\Property(property="error_code", type="integer", example=400)
     *         )
     *     )
     * )
     */
    public function show(Request $request)
    {
        $cart = $request->user()->cart;
        if(!empty($cart))
             return $this->respondWithResource(new CartResource($cart));
        return $this->respondSuccess('سبد خرید شما خالی است');
    }

    /**
     * @OA\Post(
     *     path="/v1/cart",
     *     summary="Add products to cart",
     *     description="Add multiple products to the user's cart from local storage",
     *     tags={"Cart"},
     *     security={{"BearerAuth":{}}},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(
     *                 property="items",
     *                 type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="product", type="string", example="product-slug", description="Product slug"),
     *                     @OA\Property(property="quantity", type="integer", example=1, description="Quantity of the product"),
     *                     @OA\Property(property="price_id", type="integer", example=1, description="price of the product")
     *                 ),
     *                 description="Array of products to add to the cart"
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="cart", type="object")
     *             ),
     *             @OA\Property(property="message", type="string", example="عملیات موفقیت آمیز بود")
     *         )
     *     ),
     *     @OA\Response(
     *         response=406,
     *         description="Not Acceptable - Validation or stock errors",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="string", example="error"),
     *             @OA\Property(property="message", type="array", @OA\Items(type="string", example="محصول یافت نشد")),
     *             @OA\Property(property="error_code", type="integer", example=406)
     *         )
     *     )
     * )
     */
    public function store(Request $request)
    {
        $request->validate([
            'items' => 'required|array|min:1',
            'items.*.quantity' => 'required|numeric|min:1',
            'items.*.product' => 'required|string',
            'items.*.price_id' => 'nullable|integer|exists:prices,id',
        ]);

        // Get or create cart
        if (auth()->check()) {
            $cart = auth()->user()->getCart();
        } else {
            $cart_id = Cookie::get('cart_id');
            if (!$cart_id || !($cart = Cart::find($cart_id)) || $cart->user_id != null) {
                $cart = Cart::create(['user_id' => null]);
                Cookie::queue(Cookie::make('cart_id', $cart->id));
            }
        }

        // Clear existing cart items to avoid duplication
        DB::table('cart_product')->where('cart_id', $cart->id)->delete();

        $errors = [];
        $cartItems = [];

        foreach ($request->items as $item) {
            $product = Product::query()->where('slug', $item['product'])->first();
            if (!$product) {
                $errors[] = "محصول {$item['product']} یافت نشد.";
                continue;
            }

            $price = null;
            if ($product->isSinglePrice()) {
                $price = $product->getPrices()->first();
            } else {
                if (!isset($item['price_id'])) {
                    $errors[] = "شناسه قیمت برای محصول {$item['product']} الزامی است.";
                    continue;
                }
                $price = $product->prices()->find($item['price_id']);
                if (!$price) {
                    $errors[] = "شناسه قیمت نامعتبر برای محصول {$item['product']}.";
                    continue;
                }
            }

            $stock_status = $price->hasStock($item['quantity']);
            if (!$stock_status['status']) {
                $errors[] = $stock_status['message'];
                continue;
            }

            if ($product->isDownload() && $cart->products()->where('product_id', $product->id)->where('price_id', $price->id)->exists()) {
                $errors[] = trans('front::messages.controller.this-file-is-in-cart');
                continue;
            }

            $cartItems[] = [
                'product_id' => $product->id,
                'quantity' => $item['quantity'],
                'price_id' => $price->id,
            ];
        }

        if (!empty($errors)) {
            return response(['status' => 'error', 'message' => $errors], 406);
        }

        // Add new items to cart
        foreach ($cartItems as $cartItem) {
            $cart->products()->attach($cartItem['product_id'], [
                'quantity' => $cartItem['quantity'],
                'price_id' => $cartItem['price_id'],
            ]);
        }

        return $this->respondWithResource(new CartResource($cart));
    }
    /**
     * @OA\Delete(
     *     path="/v1/cart/{id}",
     *     summary="Remove product from cart",
     *     description="Remove a product from the user's cart",
     *     tags={"Cart"},
     *          security={{"BearerAuth":{}}},
     *     @OA\Response(
     *         response=200,
     *              description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="status", type="string", example="success"),
     *                 @OA\Property(property="cart", type="object")
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *              description="NOT FOUND",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function destroy()
    {
        $cart = get_cart();

        if ($cart) {
           return DB::table('cart_product')->where('cart_id', $cart->id)->delete();
        }

        return $this->respondSuccess('عملیات موفقیت امیز بود');
    }
}
