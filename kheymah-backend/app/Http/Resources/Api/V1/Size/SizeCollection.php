<?php

namespace App\Http\Resources\Api\V1\Size;

use Illuminate\Http\Resources\Json\JsonResource;

class SizeCollection extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'size_type_id' => $this->size_type_id,
            'size_type_title' => $this->whenLoaded('sizeType', function () {
                return $this->sizeType->title;
            }),
            'ordering' => $this->ordering,
        ];
    }
}
