<?php

namespace App\Http\Resources\Api\V1\ProjectCategory;

use App\Http\Resources\Api\V1\AttributeGroup\AttributeGroupResource;
use Illuminate\Http\Resources\Json\ResourceCollection;

class ProjectCategoryCollection extends ResourceCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @param \Illuminate\Http\Request $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return $this->collection->map(function ($project) {

            return [
                'id' => $project->id,
                'name' => $project->name,
                'description' => $project->description,
            ];
        });
    }
}
