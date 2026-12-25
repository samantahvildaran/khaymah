<?php

namespace App\Http\Resources\Api\V1\Landing;

use App\Http\Resources\Api\V1\Category\CategoryCollection;
use App\Http\Resources\Api\V1\Landing\LandingResource;
use App\Http\Resources\Api\V1\Project\ProjectCollectionWithoutCategory;
use App\Http\Resources\Api\V1\Project\ProjectResourceWithoutCategory;
use App\Http\Resources\Api\V1\ProjectCategory\ProjectCategoryCollection;
use App\Http\Resources\Api\V1\ProjectCategory\ProjectCategoryResource;
use Illuminate\Http\Resources\Json\ResourceCollection;

class LandingCollection extends ResourceCollection
{
    public function toArray($request)
    {
        return $this->collection->map(function ($landing) {

            return [
                'id' => $landing->id,
                'title' => $landing->title,
                'slug' => $landing->slug,
                'view' => $landing->view,
                'image' => $landing->image ? asset($landing->image) : null,
                'video' => $landing->video ? asset($landing->video):null,
                'project_category' =>  ProjectCategoryResource::make($landing->projectCategory),
                'phone_number' => $landing->phone_number,
                'short_description' => $landing->short_description,
                'content' => $landing->content,
                'published' => $landing->published,
                'show_in_main' => $landing->show_in_main,
                'attributes' => $landing->attributes->map(function ($attribute) {
                    return [
                        'id' => $attribute->id,
                        'name' => $attribute->name,
                        'value' => $attribute->value,
                    ];
                }),
            ];
        });
    }
}
