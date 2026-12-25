<?php

namespace App\Http\Resources\Api\V1\Landing;

use App\Http\Resources\Api\V1\Project\ProjectCollectionWithoutCategory;
use App\Http\Resources\Api\V1\Project\ProjectResourceWithoutCategory;
use App\Http\Resources\Api\V1\ProjectCategory\ProjectCategoryResource;
use Illuminate\Http\Resources\Json\JsonResource;

class LandingResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'image' => $this->image ? asset($this->image) : null,
            'video' => $this->video ? asset($this->video):null,
            'phone_number' => $this->phone_number,
            'short_description' => $this->short_description,
            'content' => $this->content,
            'published' => $this->published,
            'show_in_main' => $this->show_in_main,
            'view' => $this->view,
            'user_id' => $this->user_id,
            'project_category' =>  ProjectCategoryResource::make($this->projectCategory),
            'attributes' => $this->attributes->map(function ($attribute) {
                return [
                    'id' => $attribute->id,
                    'name' => $attribute->name,
                    'value' => $attribute->value,
                ];
            }),
            'created_at' => $this->created_at->toIso8601String(),
            'updated_at' => $this->updated_at->toIso8601String(),
        ];
    }
}
