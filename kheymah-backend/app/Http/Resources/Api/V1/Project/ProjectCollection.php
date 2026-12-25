<?php

namespace App\Http\Resources\Api\V1\Project;

use App\Http\Resources\Api\V1\AttributeGroup\AttributeGroupResource;
use App\Http\Resources\Api\V1\ProjectCategory\ProjectCategoryResource;
use Illuminate\Http\Resources\Json\ResourceCollection;

class ProjectCollection extends ResourceCollection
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
                'category' =>  ProjectCategoryResource::make($project->category),
                'start_date' => $project->start_date,
                'end_date' => $project->end_date,
                'image' => $project->image? asset($project->image) : null,
            ];
        });
    }
}
