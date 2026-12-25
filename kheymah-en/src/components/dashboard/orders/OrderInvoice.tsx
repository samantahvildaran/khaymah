"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { Order } from "@/types/ordersTypes";
import { useReactToPrint } from "react-to-print";

interface OrderInvoiceProps {
  order: Order;
}

const OrderInvoice: React.FC<OrderInvoiceProps> = ({ order }) => {
  const invoiceRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: invoiceRef,
    pageStyle: `
      @page {
        size: A4;
        margin: 10mm;
      }
      
      @font-face {
        font-family: 'YekanBakh';
        src: url('/fonts/YekanBakhFaNum-Regular.woff2') format('woff2');
        font-weight: 400;
        font-style: normal;
        font-display: swap;
      }
      
      body {
        font-family: 'YekanBakh', sans-serif;
        direction: ltr;
      }
      
      @media print {
        .print-content {
          font-family: 'YekanBakh', sans-serif !important;
        }
      }
    `,
  });

  console.log(order);

  return (
    <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-6 text-gray-600">
      <div className="no-print flex justify-end mb-4">
        <button
          onClick={handlePrint}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
        >
          Print Invoice
        </button>
      </div>

      <div ref={invoiceRef} className="print-content p-4 font-yekan">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Order Invoice</h1>
            <p className="text-gray-600">Invoice Number: #{order.id}</p>
          </div>
          <div className="mt-4 md:mt-0">
            <p className="text-gray-600 flex">
              Issue Date:{" "}
              <span className="dir-ltr text-left mx-1">
                {order.created_at_jalali}
              </span>
            </p>
            <p className="text-gray-600">Payment Status: {order.status_text}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-2">Customer</h3>
            <p className="text-gray-800 font-medium">{order.name}</p>
            <p className="text-gray-600">
              {order.province}, {order.city}
            </p>
            <p className="text-gray-600">Postal Code: {order.postal_code}</p>
            <p className="text-gray-600">Phone: {order.mobile}</p>
            <p className="text-gray-600">Address: {order.address}</p>
          </div>
        </div>

        <div className="mb-8 overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-3 px-1 pl-3 text-left font-bold text-gray-700 border-b">
                  #
                </th>
                <th className="py-3 px-1 text-left font-bold text-gray-700 border-b">
                  Product
                </th>
                <th className="py-3 px-1 text-left font-bold text-gray-700 border-b">
                  Unit Price (Toman)
                </th>
                <th className="py-3 px-1 text-left font-bold text-gray-700 border-b">
                  Quantity
                </th>
                <th className="py-3 px-1 text-left font-bold text-gray-700 border-b">
                  Discount (Toman)
                </th>
                <th className="py-3 px-1 text-left font-bold text-gray-700 border-b">
                  Total Amount (Toman)
                </th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, index) => (
                <tr key={item.id} className="border-b">
                  <td className="py-3 px-1 pl-3 text-gray-600">{index + 1}</td>
                  <td className="py-3 px-1">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-md overflow-hidden relative">
                        <Image
                          src={item.product.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          fill
                        />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">
                          {item.title}
                        </p>
                        {/* <p className="text-sm text-gray-500">
                          {item.product.category}
                        </p> */}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-1 text-gray-600">
                    {item.price.toLocaleString("fa-IR")}
                  </td>
                  <td className="py-3 px-1 text-gray-600">{item.quantity}</td>
                  <td className="py-3 px-1 text-red-500">
                    {item.discount > 0
                      ? item.discount.toLocaleString("fa-IR")
                      : "-"}
                  </td>
                  <td className="py-3 px-1 font-medium">
                    {(item.price * item.quantity).toLocaleString("fa-IR")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end">
          <div className="w-full md:w-1/2">
            <div className="bg-gray-50 p-5 rounded-xl">
              <h3 className="font-bold text-lg mb-4">Payment Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">Products Total:</span>
                  <span className="font-medium">
                    {(order.price - order.shipping_cost).toLocaleString(
                      "fa-IR",
                    )}{" "}
                    Toman
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Shipping Cost:</span>
                  <span className="font-medium">
                    {order.shipping_cost.toLocaleString("fa-IR")} Toman
                  </span>
                </div>
                {order.discount_amount > 0 && (
                  <div className="flex justify-between text-red-500">
                    <span>Discount:</span>
                    <span className="font-medium">
                      {order.discount_amount.toLocaleString("fa-IR")} Toman
                    </span>
                  </div>
                )}
                <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between font-bold text-lg">
                  <span>Amount Payable:</span>
                  <span>{order.price.toLocaleString("fa-IR")} Toman</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderInvoice;
