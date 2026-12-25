<?php

namespace App\Http\Resources\Api\V1\Category;

use App\Http\Resources\Api\V1\AttributeGroup\AttributeGroupResource;
use Illuminate\Http\Resources\Json\ResourceCollection;

class CategoryCollection extends ResourceCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @param \Illuminate\Http\Request $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return $this->collection->map(function ($category) {

            return [
                'id' => $category->id,
                'title' => $category->title,
                'meta_title'          => $category->meta_title,
                'meta_description'          => $category->meta_description,
                'slug' => $category->slug,
                'background_image' => $category->background_image ? asset($category->background_image) : null,
                'image' => $category->image ? asset($category->image):null,
                'category_id' => $category->category_id,
                'categories' => new CategoryCollection($category->categories),
                'products_count' => $category->products->count(),
            ];
        });
    }
}
