"use client";
import React from "react";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { Order } from "@/types/ordersTypes";

interface OrderDetailsProps {
  order: Order;
}

const OrderDetails: React.FC<OrderDetailsProps> = ({ order }) => {
  return (
    <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-6" dir="ltr">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4 text-left">
          Order Details #{order.id}
        </h2>
        <div className="flex flex-wrap gap-4 mb-6 text-gray-600">
          <div className="flex items-center bg-gray-50 px-4 py-2 rounded-lg">
            <span className="font-medium">Payment Status:</span>
            <span className="ml-2">{order.status_text}</span>
          </div>
          <div className="flex items-center bg-gray-50 px-4 py-2 rounded-lg">
            <span className="font-medium">Shipping Status:</span>
            <span className="ml-2">{order.shipping_status_text}</span>
          </div>
          <div className="flex items-center bg-gray-50 px-4 py-2 rounded-lg">
            <span className="font-medium">Order Date:</span>
            <span className="ml-2">{order.created_at_jalali}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-gray-600">
        <div className="bg-gray-50 p-5 rounded-xl">
          <h3 className="font-bold text-lg mb-4 text-left">Customer Information</h3>
          <div className="space-y-3">
            <p className="text-left">
              <span className="font-medium text-gray-700">Name:</span>{" "}
              {order.name}
            </p>
            <p className="text-left">
              <span className="font-medium text-gray-700">Mobile Number:</span>{" "}
              {order.mobile}
            </p>
            <p className="text-left">
              <span className="font-medium text-gray-700">Province:</span>{" "}
              {order.province}
            </p>
            <p className="text-left">
              <span className="font-medium text-gray-700">City:</span>{" "}
              {order.city}
            </p>
            <p className="text-left">
              <span className="font-medium text-gray-700">Postal Code:</span>{" "}
              {order.postal_code}
            </p>
            <p className="text-left">
              <span className="font-medium text-gray-700">Address:</span>{" "}
              {order.address}
            </p>
            {order.description && (
              <p className="text-left">
                <span className="font-medium text-gray-700">Notes:</span>{" "}
                {order.description}
              </p>
            )}
          </div>
        </div>

        <div className="bg-gray-50 p-5 rounded-xl">
          <h3 className="font-bold text-lg mb-4 text-left">Order Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-700">Subtotal:</span>
              <span className="font-medium">
                {(order.price - order.shipping_cost).toLocaleString("en-US")}{" "}
                Toman
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">Shipping Cost:</span>
              <span className="font-medium">
                {order.shipping_cost.toLocaleString("en-US")} Toman
              </span>
            </div>
            {order.discount_amount > 0 && (
              <div className="flex justify-between text-red-500">
                <span>Discount:</span>
                <span className="font-medium">
                  {order.discount_amount.toLocaleString("en-US")} Toman
                </span>
              </div>
            )}
            <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between font-bold text-lg">
              <span>Total Amount:</span>
              <span>{order.price.toLocaleString("en-US")} Toman</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="font-bold text-lg mb-4 text-gray-600 text-left">Order Items</h3>
        <div className="space-y-4">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col md:flex-row items-start md:items-center gap-4 p-4 bg-gray-50 rounded-lg"
            >
              <div className="w-24 h-24 bg-gray-200 rounded-md overflow-hidden relative">
                <Image
                  src={item.product.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  fill
                />
              </div>
              <div className="flex-1 text-gray-600">
                <h4 className="font-bold text-gray-800 text-left">{item.title}</h4>
                <p className="text-sm text-gray-600 text-left">{item.product.category}</p>
                <div className="mt-2 flex flex-wrap gap-4">
                  <p className="text-sm">
                    <span className="font-medium">Price:</span>{" "}
                    {item.price.toLocaleString("en-US")} Toman
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Quantity:</span> {item.quantity}
                  </p>
                  {item.discount > 0 && (
                    <p className="text-sm text-red-500">
                      <span className="font-medium">Discount:</span>{" "}
                      {item.discount.toLocaleString("en-US")} Toman
                    </p>
                  )}
                </div>
              </div>
              <div className="font-bold text-lg text-gray-600">
                {(item.price * item.quantity).toLocaleString("en-US")} Toman
              </div>
            </div>
          ))}
        </div>
      </div>

      {order.status === "unpaid" && (
        <div className="bg-green-50 border border-green-100 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0 text-left">
            <h4 className="font-bold text-green-800">Unpaid Order</h4>
            <p className="text-green-600">
              To complete your order, please proceed with payment.
            </p>
          </div>
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center">
            Pay Now
            <FiArrowRight className="ml-2" />
          </button>
        </div>
      )}
    </div>
  );
};

export default OrderDetails;
