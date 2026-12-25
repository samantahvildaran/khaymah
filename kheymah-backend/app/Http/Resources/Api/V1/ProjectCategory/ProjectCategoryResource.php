<?php

namespace App\Http\Resources\Api\V1\ProjectCategory;

use App\Http\Resources\Api\V1\Project\ProjectCollectionWithoutCategory;
use Illuminate\Http\Resources\Json\JsonResource;

class ProjectCategoryResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'description' => $this->description,
            'project' =>$this->projects ? ProjectCollectionWithoutCategory::make($this->projects) : null
        ];
    }
}
