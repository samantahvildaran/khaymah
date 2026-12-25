// components/HeaderCart.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { TrashIcon } from "@heroicons/react/16/solid";
import LoadingSpinner from "@/components/ui/laoding";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function HeaderCart() {
  const { cartItems, loading, totalPrice, updateQuantity, removeItem } =
    useCart();
  const [isHovered, setIsHovered] = useState(false);
  const pathname = usePathname();
  const shouldShowCart =
    isHovered && pathname !== "/checkout/" && pathname !== "/checkout";

  const totalItemQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <div className="relative group" dir="rtl">
      <Link href="/checkout" aria-label="سلة التسوق">
        <div
          className="rounded-lg relative p-2 cursor-pointer bg-green-900"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="text-white size-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
            />
          </svg>

          {totalItemQuantity > 0 && (
            <div className="bg-red-600 absolute -left-1 -bottom-1 rounded-full text-white flex justify-center items-center text-xs w-5 h-5">
              {totalItemQuantity}
            </div>
          )}
        </div>
      </Link>

      {shouldShowCart && (
        <div
          className="absolute left-0 mt-0 w-80 bg-white rounded-lg shadow-lg z-50 border border-gray-200"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="p-4 px-3 text-right">
            {loading ? (
              <div className="py-4 text-center">
                <LoadingSpinner />
              </div>
            ) : cartItems?.length === 0 ? (
              <div className="py-4 text-center text-gray-600">
                سلة التسوق فارغة
              </div>
            ) : (
              <div className="max-h-96 overflow-y-auto">
                {cartItems?.map((item) => (
                  <div
                    key={`${item.id}-${item.priceId}`}
                    className="py-3 border-b"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex items-center flex-1">
                        <Image
                          src={item.image || "/images/placeholder-product.jpg"}
                          alt={item.title}
                          className="object-contain ml-1 rounded-2xl overflow-hidden transition-transform duration-300 group-hover:scale-105"
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          quality={85}
                          unoptimized={true}
                          width={42}
                          height={42}
                        />
                        <div className="flex-1">
                          <h4 className="text-xs font-medium text-gray-900 line-clamp-1 pr-1">
                            {item.title}
                          </h4>
                          <p className="text-xs text-gray-500 mt-1">
                            {item.price?.price?.toLocaleString()} تومان
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-row-reverse items-center text-gray-600">
                        <button
                          className="mr-1"
                          onClick={() => removeItem(item.id, item.priceId)}
                          aria-label="حذف المنتج"
                        >
                          <TrashIcon className="h-5 w-5 flex-shrink-0 text-red-400 group-hover:text-red-500" />
                        </button>

                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            updateQuantity(
                              item.id,
                              item.priceId,
                              item.quantity - 1,
                            );
                          }}
                          className="w-8 h-8 flex items-center justify-center border rounded-l-md"
                          aria-label="تقليل الكمية"
                        >
                          -
                        </button>

                        <span className="w-6 h-8 flex items-center justify-center border-t border-b">
                          {item.quantity}
                        </span>

                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            updateQuantity(
                              item.id,
                              item.priceId,
                              item.quantity + 1,
                            );
                          }}
                          className="w-8 h-8 flex items-center justify-center border rounded-r-md"
                          aria-label="زيادة الكمية"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {cartItems?.length > 0 && (
              <div className="mt-4 pt-4 text-gray-600 flex justify-between items-center">
                <div className="flex flex-col items-center">
                  <span className="text-sm font-medium">المجموع:</span>
                  <span className="text-sm font-bold">
                    {totalPrice?.toLocaleString()} تومان
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="flex items-center justify-center bg-green-600 hover:bg-green-700 text-white text-center h-9 w-32 rounded-md mt-2"
                >
                  إتمام الطلب
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
