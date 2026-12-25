<?php

namespace App\Http\Resources\Api\V1\Gateway;

use App\Http\Resources\Api\V1\AttributeGroup\AttributeGroupResource;
use Illuminate\Http\Resources\Json\ResourceCollection;

class GatewayCollection extends ResourceCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return $this->collection->map(function ($attribute) {
            return [
                'id'                     => $attribute->id,
                'name'                     => $attribute->name,
                'key'                     => $attribute->key,
            ];
        });
    }
}
