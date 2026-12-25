<?php

namespace App\Http\Resources\Api\V1\Price;

use App\Http\Resources\Api\V1\Attribute\AttributeCollection;
use App\Http\Resources\Api\V1\Category\CategoryResource;
use Illuminate\Http\Resources\Json\ResourceCollection;

class PriceCollection extends ResourceCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return $this->collection->map(function ($product) {
            return [
                'id'               => $product->id,
                'price'            => $product->salePrice(),
                'regular_price'    => $product->regularPrice(),
                'sale_price'       => $product->salePrice(),
                'discount'         => $product->discount,
                'stock'             => $product->stock,
                'discount_price'   => $product->discountPrice(),
                'cart_max'         => $product->cart_max ? min($product->cart_max, $product->stock) : $product->stock,
                'cart_min'         => $product->cart_min,
                'attributes'       => new AttributeCollection($product->get_attributes)
            ];
        });
    }
}
