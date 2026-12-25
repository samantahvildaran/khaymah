<?php

namespace App\Http\Resources\Api\V1\Project;

use App\Http\Resources\Api\V1\ProjectCategory\ProjectCategoryResource;
use Illuminate\Http\Resources\Json\JsonResource;

class ProjectResource extends JsonResource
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
            'category' => ProjectCategoryResource::make($this->category),
            'start_date' => $this->start_date,
            'end_date' => $this->end_date,
            'image' => $this->image? asset($this->image) : null,
        ];
    }
}
