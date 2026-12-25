"use client";
import React, { useState } from "react";
import { FiChevronDown, FiChevronUp, FiFileText, FiEye } from "react-icons/fi";
import { FaBoxOpen } from "react-icons/fa";
import Image from "next/image";
import { Order } from "@/types/ordersTypes";
import Link from "next/link";

const UserOrders = ({ userOrders }: { userOrders: Order[] | null }) => {
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null);

  const toggleOrder = (orderId: number) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "canceled":
        return "bg-red-100 text-red-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      case "processing":
        return "bg-yellow-100 text-yellow-800";
      case "unpaid":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
  console.log(userOrders);

  return (
    <div className="bg-white rounded-3xl shadow-md border border-gray-100 overflow-hidden">
      {userOrders?.length === 0 ? (
        <div className="p-8 text-center">
          <FaBoxOpen className="mx-auto text-4xl text-gray-400 mb-4" />
          <p className="text-gray-600">You have not placed any orders yet</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-200">
          {userOrders?.map((order) => (
            <div key={order?.id} className="p-3 md:p-5">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="font-medium text-gray-900">
                      Order ID: {order?.id}
                    </div>
                  </div>
                  <div className="my-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${getStatusColor(
                        order?.status,
                      )}`}
                    >
                      Status: {order?.status_text}
                    </span>
                    {/* <span
                      className={`px-2 py-1 rounded-full text-xs mr-2 ${getStatusColor(
                        order?.shipping_status
                      )}`}
                    >
                      Shipping Status: {order?.shipping_status_text}
                    </span> */}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 my-1">
                    <div className="text-sm text-gray-500">
                      Order Date: {order?.created_at_jalali}
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 my-1">
                    <div className="text-sm text-gray-500">
                      Total Amount: {order?.price?.toLocaleString("fa-IR")}{" "}
                      Toman
                    </div>
                  </div>
                </div>
                <div className="mt-2 md:mt-0 flex items-center justify-between md:justify-end gap-4">
                  <button
                    className="text-gray-500 hover:text-gray-700 p-2"
                    onClick={() => toggleOrder(order?.id)}
                  >
                    {expandedOrder === order?.id ? (
                      <FiChevronUp size={24} />
                    ) : (
                      <FiChevronDown size={24} />
                    )}
                  </button>
                </div>
              </div>

              {expandedOrder === order?.id && (
                <div className="mt-4 pt-4 border-t border-gray-200 ">
                  <div className="space-y-4">
                    {order?.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start md:gap-4 gap-2 md:p-3 p-1 bg-gray-50 rounded-lg"
                      >
                        <div className="w-16 h-16 bg-gray-200 rounded-md overflow-hidden relative">
                          <Image
                            src={item.product.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                            fill
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 md:text-base text-sm">
                            {item.title}
                          </h4>
                          <p className="text-gray-500 text-sm">
                            Quantity: {item.quantity}
                          </p>
                          {item.discount > 0 && (
                            <p className="text-red-500 text-sm">
                              Discount: {item.discount.toLocaleString("fa-IR")}{" "}
                              Toman
                            </p>
                          )}
                        </div>
                        <div className="md:text-base text-sm text-gray-500 font-bold">
                          {(item.price * item.quantity)?.toLocaleString(
                            "fa-IR",
                          )}{" "}
                          Toman
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap justify-end gap-3">
                    <Link
                      href={`/dashboard/orders/${order?.id}`}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <FiEye size={16} />
                      View Details
                    </Link>
                    <Link
                      href={`/dashboard/factor/${order?.id}`}
                      className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                    >
                      <FiFileText size={16} />
                      View Invoice
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserOrders;
