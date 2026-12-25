<?php

namespace App\Http\Resources\Api\V1\Product;

use App\Http\Resources\Api\V1\Category\CategoryResource;
use App\Http\Resources\Api\V1\Label\LabelCollection;
use App\Http\Resources\Api\V1\Tag\TagCollection;
use Illuminate\Http\Resources\Json\ResourceCollection;

class ProductCollection extends ResourceCollection
{
    public function toArray($request)
    {
        return $this->collection->map(function ($product) {
            return [
                'id'               => $product->id,
                'title'            => $product->title,
                'meta_title'            => $product->meta_title,
                'meta_description'            => $product->meta_description,
                'current_stock'          => $product->current_stock,
                'tags'                => $product->getTags,
                    'labels'                => $product->getLabels(),
                    'title_en'         => $product->title_en,
                'type'             => $product->type,
                'price'            => $product->getLowestPrice(true),
                'regular_price'    => $product->getLowestDiscount(true),
                'sale_price'       => $product->getLowestPrice(true),
                'slug'             => $product->slug,
                'image'            => $product->image ? asset($product->image) : null,
                'special'          => $product->isSpecial(),
                'category'         => CategoryResource::make($product->category),
                'published_date'   => $product->published_at ?: $product->created_at,
                'is_available'     => $product->addableToCart()
            ];
        });
    }
}
