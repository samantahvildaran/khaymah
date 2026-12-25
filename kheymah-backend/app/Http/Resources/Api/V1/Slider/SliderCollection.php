<?php

namespace App\Http\Resources\Api\V1\Slider;

use Illuminate\Http\Resources\Json\ResourceCollection;

class SliderCollection extends ResourceCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @param \Illuminate\Http\Request $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return $this->collection->map(function ($slider) {
            return [
                'id' => $slider->id,
                'image' => asset($slider->image),
                'published' => $slider->published,
                'link' => $slider->link,
                'ordering' => $slider->ordering,
                'group' => $slider->group,
                'description' => $slider->description,
                'title' => $slider->title,
                'lang' => $slider->title,
            ];
        });
    }
}
