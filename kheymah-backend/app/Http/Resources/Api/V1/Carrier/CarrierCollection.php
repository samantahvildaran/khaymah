<?php

namespace App\Http\Resources\Api\V1\Carrier;

use App\Http\Resources\Api\V1\AttributeGroup\AttributeGroupResource;
use Illuminate\Http\Resources\Json\ResourceCollection;

class CarrierCollection extends ResourceCollection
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
            'title'                  => $attribute->title,
            'lang'                   => $attribute->lang,
               'image'                  => $attribute->image ? asset($attribute->image) : null,
            'waiting_time'           => $attribute->waiting_time,
            'max_package_weight'     => $attribute->max_package_weight,
            'min_package_weight'     => $attribute->min_package_weight,
            'extra_cost'             => $attribute->extra_cost,
            'is_active'              => (bool) $attribute->is_active,
            'description'            => $attribute->description,
            'province_id'            => $attribute->province_id,
            'city_id'                => $attribute->city_id,
            'free_shipping_weight'   => $attribute->free_shipping_weight,
            'free_shipping_price'    => $attribute->free_shipping_price,
            'carrige_forward'        => (bool) $attribute->carrige_forward,
            'covered_cities'         => $attribute->covered_cities,
            'deleted_at'             => $attribute->deleted_at ? $attribute->deleted_at->toDateTimeString() : null,
            'created_at'             => $attribute->created_at ? $attribute->created_at->toDateTimeString() : null,
            'updated_at'             => $attribute->updated_at ? $attribute->updated_at->toDateTimeString() : null,

            // رابطه‌ها
            'province'               => $attribute->province ? [
                'id' => $attribute->province->id,
                'name' => $attribute->province->name,
            ] : null,
            'city'                   => $attribute->city ? [
                'id' => $attribute->city->id,
                'name' => $attribute->city->name,
            ] : null,
            'cities'                 => $attribute->cities->map(function ($city) {
                return [
                    'id' => $city->id,
                    'name' => $city->name,
                    'province_id' => $city->province_id,
                ];
            })->toArray(),
            'tariffs'                => $attribute->tariffs->map(function ($tariff) {
                return [
                    'id' => $tariff->id,
                    'amount' => $tariff->amount, // فرض بر اینه که تعرفه یه فیلد amount داره
                    // بقیه فیلدهای تعرفه رو اینجا اضافه کن
                ];
            })->toArray(),
                ];
        });
    }
}
