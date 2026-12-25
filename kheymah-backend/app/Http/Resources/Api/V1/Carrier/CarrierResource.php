<?php

namespace App\Http\Resources\Api\V1\Carrier;

use App\Http\Resources\Api\V1\Price\PriceResource;
use App\Models\Price;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Crypt;

class CarrierResource extends JsonResource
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
            'id'                     => $this->id,
            'title'                  => $this->title,
            'lang'                   => $this->lang,
            'image'                  => $this->image ? asset($this->image) : null,
            'waiting_time'           => $this->waiting_time,
            'max_package_weight'     => $this->max_package_weight,
            'min_package_weight'     => $this->min_package_weight,
            'extra_cost'             => $this->extra_cost,
            'is_active'              => (bool) $this->is_active,
            'description'            => $this->description,
            'province_id'            => $this->province_id,
            'city_id'                => $this->city_id,
            'free_shipping_weight'   => $this->free_shipping_weight,
            'free_shipping_price'    => $this->free_shipping_price,
            'carrige_forward'        => (bool) $this->carrige_forward,
            'covered_cities'         => $this->covered_cities,
            'deleted_at'             => $this->deleted_at ? $this->deleted_at->toDateTimeString() : null,
            'created_at'             => $this->created_at ? $this->created_at->toDateTimeString() : null,
            'updated_at'             => $this->updated_at ? $this->updated_at->toDateTimeString() : null,

            // رابطه‌ها
            'province'               => $this->province ? [
                'id' => $this->province->id,
                'name' => $this->province->name,
            ] : null,
            'city'                   => $this->city ? [
                'id' => $this->city->id,
                'name' => $this->city->name,
            ] : null,
            'cities'                 => $this->cities->map(function ($city) {
                return [
                    'id' => $city->id,
                    'name' => $city->name,
                    'province_id' => $city->province_id,
                ];
            })->toArray(),
            'tariffs'                => $this->tariffs->map(function ($tariff) {
                return [
                    'id' => $tariff->id,
                    'amount' => $tariff->amount, // فرض بر اینه که تعرفه یه فیلد amount داره
                    // بقیه فیلدهای تعرفه رو اینجا اضافه کن
                ];
            })->toArray(),
        ];
    }
}
