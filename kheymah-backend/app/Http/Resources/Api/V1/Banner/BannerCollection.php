<?php

namespace App\Http\Resources\Api\V1\Banner;

use Illuminate\Http\Resources\Json\ResourceCollection;

class BannerCollection extends ResourceCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return $this->collection->map(function ($banner) {
            return [
                'id' => $banner->id,
                'image' => asset($banner->image),
                'published' => $banner->published,
                'link' => $banner->link,
                'ordering' => $banner->ordering,
                'group' => $banner->group,
                'description' => $banner->description,
                'title' => $banner->title,
            ];
        });
    }
}
