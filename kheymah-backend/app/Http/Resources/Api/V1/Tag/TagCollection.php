<?php

namespace App\Http\Resources\Api\V1\Tag;

use App\Http\Resources\Api\V1\Category\CategoryResource;
use Illuminate\Http\Resources\Json\ResourceCollection;

class TagCollection extends ResourceCollection
{
    public function toArray($request)
    {
        return $this->collection->map(function ($Tag) {
            return [
                'name'     => $Tag->name,
                'lang'     => $Tag->lang,
                'slug'     => $Tag->slug,
            ];
        });
    }
}
