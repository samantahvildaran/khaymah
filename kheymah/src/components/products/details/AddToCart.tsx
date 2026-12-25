/* eslint-disable @typescript-eslint/no-explicit-any */
// components/AddToCart.tsx
"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import { Price, Product } from "@/types/product";
import { useCart } from "@/context/CartContext";

interface AddToCartProps {
  slug: string;
  prices: Price[];
  isAvailable: boolean;
  product: Product;
}

interface AttributeGroup {
  [key: number]: {
    name: string;
    type: string;
    options: {
      id: number;
      name: string;
      value: string;
      priceId: number;
    }[];
  };
}

interface SimplePriceOption {
  priceId: number;
  price: number;
  sale_price: number;
  regular_price: number;
  discount: number | null;
}

export default function AddToCart({
  prices,
  isAvailable,
  product,
}: AddToCartProps) {
  const { addItem } = useCart();

  const [selectedPriceId, setSelectedPriceId] = useState<number>(
    prices[0]?.id || 0
  );
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const selectedPrice = prices.find((price) => price.id === selectedPriceId);
  const maxQuantity = selectedPrice?.cart_max || 50;
  const minQuantity = selectedPrice?.cart_min || 1;

  const handleIncrement = () => {
    setQuantity((prev) => Math.min(prev + 1, maxQuantity));
  };

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(prev - 1, minQuantity));
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || minQuantity;
    setQuantity(Math.max(minQuantity, Math.min(value, maxQuantity)));
  };

  const handleAddToCart = () => {
    if (!isAvailable || !selectedPrice) return;

    setIsAdding(true);
    try {
      addItem(product, selectedPrice, quantity);
      toast.success("محصول با موفقیت به سبد خرید اضافه شد");
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("خطا در افزودن به سبد خرید");
    } finally {
      setIsAdding(false);
    }
  };

  const attributeGroups: AttributeGroup = prices?.reduce((groups, price) => {
    price.attributes.forEach((attr) => {
      if (!groups[attr.group.id]) {
        groups[attr.group.id] = {
          name: attr.group.name,
          type: attr.group.type,
          options: [],
        };
      }

      if (!groups[attr.group.id].options.some((opt) => opt.id === attr.id)) {
        groups[attr.group.id].options.push({
          id: attr.id,
          name: attr.name,
          value: attr.value,
          priceId: price.id,
        });
      }
    });
    return groups;
  }, {} as AttributeGroup);

  const simplePrices: SimplePriceOption[] = prices
    .filter((price) => !price.attributes || price.attributes.length === 0)
    .map((price) => ({
      priceId: price.id,
      price: price.price,
      sale_price: price.sale_price,
      regular_price: price.regular_price,
      discount: price.discount,
    }));

  return (
    <div className="space-y-4 bg-add-cart rounded-2xl p-4 pb-6 z-20 relative bg-white">
      {Object.entries(attributeGroups).map(([groupId, group]) => (
        <div key={groupId} className="mb-4">
          <h3 className="text-sm font-medium text-gray-700 mb-2">
            {group.name}
          </h3>
          <div className="flex flex-wrap gap-2">
            {group.options.map((option: any) => {
              const price = prices.find((p) => p.id === option.priceId);
              const isSelected = selectedPriceId === option.priceId;

              return (
                <button
                  key={option.id}
                  onClick={() => setSelectedPriceId(option.priceId)}
                  className={`px-3 py-1 rounded-md border text-sm flex items-center gap-1 ${
                    isSelected
                      ? "border-cyan-600 bg-cyan-50 text-cyan-700"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  {group.type === "color" && (
                    <span
                      className="w-4 h-4 rounded-full border border-gray-200"
                      style={{ backgroundColor: option.value }}
                    />
                  )}
                  {option.name}
                  {price?.discount && price.discount > 0 && (
                    <span className="text-xs line-through text-gray-500 mr-1">
                      {price.regular_price?.toLocaleString()} تومان
                    </span>
                  )}
                  <span className="font-medium">
                    {price?.sale_price?.toLocaleString()} تومان
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="flex gap-2">
        <span>موجودی:</span>
        <span className="text-[#3F8B56]">
          {product?.prices?.length == 1 && product.prices[0]
            ? product.prices[0]?.stock + " عدد"
            : "-"}
        </span>
      </div>

      {simplePrices.length > 0 && (
        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-700 mb-2">
            گزینه‌های قیمت
          </h3>
          <div className="flex flex-wrap gap-2">
            {simplePrices.map((price) => {
              const isSelected = selectedPriceId === price.priceId;
              return (
                <button
                  key={price.priceId}
                  onClick={() => setSelectedPriceId(price.priceId)}
                  className={`px-3 py-1 rounded-md border text-sm ${
                    isSelected
                      ? "border-cyan-600 bg-cyan-50 text-cyan-700"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  {price.discount && price.discount > 0 ? (
                    <>
                      <span className="text-xs line-through text-gray-500 mr-1">
                        {price.regular_price?.toLocaleString()} تومان
                      </span>
                      {price.sale_price?.toLocaleString()} تومان
                    </>
                  ) : (
                    `${price.sale_price?.toLocaleString()} تومان`
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 grid-cols-1 items-center gap-4">
        <div className="flex items-center justify-center lg:justify-start rounded-md overflow-hidden">
          <button
            onClick={handleIncrement}
            disabled={quantity >= maxQuantity}
            aria-label="افزایش تعداد"
            className="px-3 py-1 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 60 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M47.8125 29.0625H10.3125M29.0625 10.3125V47.8125"
                stroke="#13733C"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <input
            type="number"
            id="quantity"
            min={minQuantity}
            max={maxQuantity}
            value={quantity}
            onChange={handleQuantityChange}
            className="min-w-12 w-12 min-h-12 h-12 text-center rounded-full border border-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            aria-label="تعداد محصول"
            disabled={!isAvailable}
          />
          <button
            onClick={handleDecrement}
            disabled={quantity <= minQuantity}
            aria-label="کاهش تعداد"
            className="px-3 py-1 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 60 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M50 32.5H10C9.33696 32.5 8.70107 32.2366 8.23223 31.7678C7.76339 31.2989 7.5 30.663 7.5 30C7.5 29.337 7.76339 28.7011 8.23223 28.2322C8.70107 27.7634 9.33696 27.5 10 27.5H50C50.663 27.5 51.2989 27.7634 51.7678 28.2322C52.2366 28.7011 52.5 29.337 52.5 30C52.5 30.663 52.2366 31.2989 51.7678 31.7678C51.2989 32.2366 50.663 32.5 50 32.5Z"
                fill="#D92256"
              />
            </svg>
          </button>
        </div>
        <button
          onClick={handleAddToCart}
          disabled={isAdding || !isAvailable || !selectedPrice}
          aria-label={isAvailable ? "افزودن به سبد خرید" : "محصول ناموجود"}
          className={`w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-white transition-colors ${
            isAdding
              ? "bg-gray-500 cursor-wait"
              : isAvailable
              ? "bg-cyan-600 hover:bg-cyan-700"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          <CartIcon />
          {isAdding
            ? "در حال افزودن..."
            : isAvailable
            ? `افزودن به سبد خرید`
            : "ناموجود"}
        </button>
      </div>
      {product.prices?.[0]?.discount > 0 && (
        <div className="bg-gray-100 p-4 rounded-lg">
          <div className="flex justify-between">
            <span>تخفیف:</span>
            <span className="text-red-600">{product.prices[0].discount}%</span>
          </div>
        </div>
      )}
    </div>
  );
}

function CartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className="w-5 h-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
      />
    </svg>
  );
}

// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useState } from "react";
// import apiClient from "@/libs/api/axios";
// import { toast } from "react-hot-toast";
// import { Price, Product } from "@/types/product";

// interface AddToCartProps {
//   slug: string;
//   prices: Price[];
//   isAvailable: boolean;
//   product: Product;
// }

// interface AttributeGroup {
//   [key: number]: {
//     name: string;
//     type: string;
//     options: {
//       id: number;
//       name: string;
//       value: string;
//       priceId: number;
//     }[];
//   };
// }

// interface SimplePriceOption {
//   priceId: number;
//   price: number;
//   sale_price: number;
//   regular_price: number;
//   discount: number | null;
// }

// export default function AddToCart({
//   slug,
//   prices,
//   isAvailable,
//   product,
// }: AddToCartProps) {
//   const [selectedPriceId, setSelectedPriceId] = useState<number>(
//     prices[0]?.id || 0
//   );
//   const [quantity, setQuantity] = useState(1);
//   const [isAdding, setIsAdding] = useState(false);

//   const selectedPrice = prices.find((price) => price.id === selectedPriceId);
//   const maxQuantity = selectedPrice?.cart_max || 50;
//   const minQuantity = selectedPrice?.cart_min || 1;

//   const handleIncrement = () => {
//     setQuantity((prev) => Math.min(prev + 1, maxQuantity));
//   };

//   const handleDecrement = () => {
//     setQuantity((prev) => Math.max(prev - 1, minQuantity));
//   };

//   const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = parseInt(e.target.value) || minQuantity;
//     setQuantity(Math.max(minQuantity, Math.min(value, maxQuantity)));
//   };

//   const handleAddToCart = async () => {
//     if (!isAvailable || isAdding || !selectedPrice) return;

//     setIsAdding(true);
//     try {
//       const response = await apiClient.post(
//         `${process.env.NEXT_PUBLIC_API_BASE_URL}/cart/${slug}`,
//         {
//           quantity,
//           price_id: selectedPrice.id,
//         }
//       );

//       if (response.status === 200) {
//         toast.success("محصول با موفقیت به سبد خرید اضافه شد");
//       }
//     } catch (error) {
//       console.error("Error adding to cart:", error);
//       toast.error("خطا در افزودن به سبد خرید");
//     } finally {
//       setIsAdding(false);
//     }
//   };

//   const attributeGroups: AttributeGroup = prices?.reduce((groups, price) => {
//     price.attributes.forEach((attr) => {
//       if (!groups[attr.group.id]) {
//         groups[attr.group.id] = {
//           name: attr.group.name,
//           type: attr.group.type,
//           options: [],
//         };
//       }

//       if (!groups[attr.group.id].options.some((opt) => opt.id === attr.id)) {
//         groups[attr.group.id].options.push({
//           id: attr.id,
//           name: attr.name,
//           value: attr.value,
//           priceId: price.id,
//         });
//       }
//     });
//     return groups;
//   }, {} as AttributeGroup);

//   const simplePrices: SimplePriceOption[] = prices
//     .filter((price) => !price.attributes || price.attributes.length === 0)
//     .map((price) => ({
//       priceId: price.id,
//       price: price.price,
//       sale_price: price.sale_price,
//       regular_price: price.regular_price,
//       discount: price.discount,
//     }));

//   return (
//     <div className="space-y-4">
//       {Object.entries(attributeGroups).map(([groupId, group]) => (
//         <div key={groupId} className="mb-4">
//           <h3 className="text-sm font-medium text-gray-700 mb-2">
//             {group.name}
//           </h3>
//           <div className="flex flex-wrap gap-2">
//             {group.options.map((option: any) => {
//               const price = prices.find((p) => p.id === option.priceId);
//               const isSelected = selectedPriceId === option.priceId;

//               return (
//                 <button
//                   key={option.id}
//                   onClick={() => setSelectedPriceId(option.priceId)}
//                   className={`px-3 py-1 rounded-md border text-sm flex items-center gap-1 ${
//                     isSelected
//                       ? "border-cyan-600 bg-cyan-50 text-cyan-700"
//                       : "border-gray-300 hover:border-gray-400"
//                   }`}
//                 >
//                   {group.type === "color" && (
//                     <span
//                       className="w-4 h-4 rounded-full border border-gray-200"
//                       style={{ backgroundColor: option.value }}
//                     />
//                   )}
//                   {option.name}
//                   {price?.discount && price.discount > 0 && (
//                     <span className="text-xs line-through text-gray-500 mr-1">
//                       {price.regular_price?.toLocaleString()} تومان
//                     </span>
//                   )}
//                   <span className="font-medium">
//                     {price?.sale_price?.toLocaleString()} تومان
//                   </span>
//                 </button>
//               );
//             })}
//           </div>
//         </div>
//       ))}

//       {simplePrices.length > 0 && (
//         <div className="mb-4">
//           <h3 className="text-sm font-medium text-gray-700 mb-2">
//             گزینه‌های قیمت
//           </h3>
//           <div className="flex flex-wrap gap-2">
//             {simplePrices.map((price) => {
//               const isSelected = selectedPriceId === price.priceId;
//               return (
//                 <button
//                   key={price.priceId}
//                   onClick={() => setSelectedPriceId(price.priceId)}
//                   className={`px-3 py-1 rounded-md border text-sm ${
//                     isSelected
//                       ? "border-cyan-600 bg-cyan-50 text-cyan-700"
//                       : "border-gray-300 hover:border-gray-400"
//                   }`}
//                 >
//                   {price.discount && price.discount > 0 ? (
//                     <>
//                       <span className="text-xs line-through text-gray-500 mr-1">
//                         {price.regular_price?.toLocaleString()} تومان
//                       </span>
//                       {price.sale_price?.toLocaleString()} تومان
//                     </>
//                   ) : (
//                     `${price.sale_price?.toLocaleString()} تومان`
//                   )}
//                 </button>
//               );
//             })}
//           </div>
//         </div>
//       )}

//       <div className="flex items-center gap-4">
//         <label
//           htmlFor="quantity"
//           className="text-sm md:text-base text-gray-700"
//         >
//           تعداد:
//         </label>

//         <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
//           <button
//             onClick={handleIncrement}
//             disabled={quantity >= maxQuantity}
//             aria-label="افزایش تعداد"
//             className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             +
//           </button>
//           <input
//             type="number"
//             id="quantity"
//             min={minQuantity}
//             max={maxQuantity}
//             value={quantity}
//             onChange={handleQuantityChange}
//             className="w-16 px-2 py-1 text-center border-x border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
//             aria-label="تعداد محصول"
//             disabled={!isAvailable}
//           />
//           <button
//             onClick={handleDecrement}
//             disabled={quantity <= minQuantity}
//             aria-label="کاهش تعداد"
//             className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             -
//           </button>
//         </div>
//       </div>

//       <button
//         onClick={handleAddToCart}
//         disabled={isAdding || !isAvailable || !selectedPrice}
//         aria-label={isAvailable ? "افزودن به سبد خرید" : "محصول ناموجود"}
//         className={`mt-4 w-full flex items-center justify-center gap-2 py-2 px-4 rounded-md text-white transition-colors ${
//           isAdding
//             ? "bg-gray-500 cursor-wait"
//             : isAvailable
//             ? "bg-cyan-600 hover:bg-cyan-700"
//             : "bg-gray-400 cursor-not-allowed"
//         }`}
//       >
//         <CartIcon />
//         {isAdding
//           ? "در حال افزودن..."
//           : isAvailable
//           ? `افزودن به سبد خرید`
//           : "ناموجود"}
//       </button>
//     </div>
//   );
// }

// function CartIcon() {
//   return (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       fill="none"
//       viewBox="0 0 24 24"
//       strokeWidth="1.5"
//       stroke="currentColor"
//       className="w-5 h-5"
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
//       />
//     </svg>
//   );
// }
