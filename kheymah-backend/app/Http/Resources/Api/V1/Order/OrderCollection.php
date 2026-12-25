<?php

namespace App\Http\Resources\Api\V1\Order;

use App\Http\Resources\Api\V1\OrderItem\OrderItemCollection;
use Illuminate\Http\Resources\Json\ResourceCollection;

class OrderCollection extends ResourceCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return $this->collection->map(function ($order) {
            return [
            'id'                    => $order->id,
            'name'                  => $order->name,
            'mobile'                => $order->mobile,
            'province'              => $order->province ? $order->province->name : null,
            'city'                  => $order->city ? $order->city->name : null,
            'postal_code'           => $order->postal_code,
            'address'               => $order->address,
            'description'           => $order->description,
            'shipping_cost'         => $order->shipping_cost,
            'price'                 => $order->price,
            'status'                => $order->status,
            'status_text'           => $order->statusText(),
            'shipping_status'       => $order->shipping_status,
            'shipping_status_text'  => $order->shippingStatusText(),
            'created_at'            => $order->created_at,
            'created_at_jalali'     => jdate($order->created_at)->format('Y-m-d'),
            'discount_amount'       => $order->discount_amount,
            'items'                 => new OrderItemCollection($order->items)
            ];
        });
    }
}
