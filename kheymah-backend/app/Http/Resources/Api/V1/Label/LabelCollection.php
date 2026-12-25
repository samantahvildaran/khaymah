<?php

namespace App\Http\Resources\Api\V1\Label;

use App\Http\Resources\Api\V1\Category\CategoryResource;
use Illuminate\Http\Resources\Json\ResourceCollection;

class LabelCollection extends ResourceCollection
{
    public function toArray($request)
    {
        return $this->collection->map(function ($label) {
            return [
                'title'     => $label->title,
                'lang'     => $label->lang,
            ];
        });
    }
}
