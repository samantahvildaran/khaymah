"use client";
import { CartItem as CartItemType } from "@/types/product";
import { TrashIcon } from "@heroicons/react/20/solid";
import Image from "next/image";

interface CartItemProps {
  item: CartItemType;
  onRemove: (productId: number, priceId: number) => void;
  onUpdateQuantity: (
    productId: number,
    priceId: number,
    newQuantity: number,
  ) => void;
}

export const CartItem = ({
  item,
  onRemove,
  onUpdateQuantity,
}: CartItemProps) => {
  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuantity = parseInt(e.target.value) || 1;
    onUpdateQuantity(item.id, item.priceId, newQuantity);
  };

  return (
    <div
      className="flex items-center justify-between gap-4 py-3 border-b border-gray-200"
      dir="ltr"
    >
      <div className="flex flex-col gap-2 text-gray-600">
        <Image
          src={item.image || "/images/placeholder-product.jpg"}
          alt={item.title}
          width={50}
          height={50}
          className="h-12 w-12 rounded-lg object-cover"
        />
        <div>
          <h3 className="text-xs font-medium text-gray-900 text-left">
            {item.title}
          </h3>
          {item.price &&
            item.price.attributes &&
            item.price.attributes.length > 0 && (
              <p className="text-xs text-gray-400 text-left">
                {item.price.attributes.map((attr) => attr.name).join(", ")}
              </p>
            )}
          <p className="text-xs text-gray-500 text-left">
            {item.price?.price?.toLocaleString()} Toman
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center border border-gray-300 rounded-md overflow-hidden text-gray-600">
          <button
            onClick={() =>
              onUpdateQuantity(item.id, item.priceId, item.quantity + 1)
            }
            className="px-2 py-1 hover:bg-gray-200/10"
          >
            +
          </button>
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={handleQuantityChange}
            className="w-10 text-center border-x border-gray-300 py-1 outline-none"
          />
          <button
            onClick={() =>
              onUpdateQuantity(item.id, item.priceId, item.quantity - 1)
            }
            disabled={item.quantity <= 1}
            className="px-2 py-1 hover:bg-gray-200/10 disabled:opacity-50"
          >
            -
          </button>
        </div>

        <button
          onClick={() => onRemove(item.id, item.priceId)}
          className="text-red-500 hover:text-red-700"
        >
          <TrashIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

// "use client";
// import { CartItem as CartItemType } from "@/types/product";
// import { TrashIcon } from "@heroicons/react/20/solid";
// import Image from "next/image";

// interface CartItemProps {
//   item: CartItemType;
//   onRemove: (id: number) => void;
//   onUpdateQuantity: (id: number, quantity: number) => void;
// }

// const CartItem = ({ item, onRemove, onUpdateQuantity }: CartItemProps) => {
//   const handleIncrement = () => {
//     onUpdateQuantity(item.id, item.quantity + 1);
//   };

//   const handleDecrement = () => {
//     if (item.quantity > 1) {
//       onUpdateQuantity(item.id, item.quantity - 1);
//     }
//   };

//   return (
//     <div className="flex items-center justify-between gap-4 py-3 border-b border-gray-200">
//       <div className="flex flex-col gap-2 text-gray-600">
//         <Image
//           src={item.image}
//           alt={""}
//           width={50}
//           height={50}
//           className="h-12 w-12 rounded-lg"
//         />
//         <div>
//           <h3 className="text-xs font-medium text-gray-900">{item.title}</h3>
//           <p className="text-xs text-gray-500">
//             {item?.price?.price?.toLocaleString()} تومان
//           </p>
//         </div>
//       </div>

//       <div className="flex items-center gap-2">
//         <div className="flex items-center border border-gray-300 rounded-md overflow-hidden text-gray-600">
//           <button
//             onClick={handleIncrement}
//             className="px-2 py-1 hover:bg-gray-200/10"
//           >
//             +
//           </button>
//           <span className="px-2">{item.quantity}</span>
//           <button
//             onClick={handleDecrement}
//             disabled={item.quantity <= 1}
//             className="px-2 py-1 hover:bg-gray-200/10 disabled:opacity-50"
//           >
//             -
//           </button>
//         </div>

//         <button onClick={() => onRemove(item.id)}>
//           <TrashIcon className="h-5 w-5 flex-shrink-0 text-red-400 group-hover:text-red-500" />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CartItem;
