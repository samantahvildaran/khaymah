"use client";
import { CartItem as CartItemType } from "@/types/product";
import LoadingSpinner from "../ui/laoding";
import { CartItem } from "./CartItem";

interface OrderSummaryProps {
  cartItems: CartItemType[];
  loading: boolean;
  totalPrice: number;
  deliveryPrice: number;
  onRemoveItem: (productId: number, priceId: number) => void;
  onUpdateQuantity: (
    productId: number,
    priceId: number,
    newQuantity: number,
  ) => void;
}

const OrderSummary = ({
  cartItems,
  loading,
  totalPrice,
  deliveryPrice,
  onRemoveItem,
  onUpdateQuantity,
}: OrderSummaryProps) => {
  if (loading)
    return (
      <div>
        <LoadingSpinner />
      </div>
    );

  return (
    <div
      className="space-y-4 rounded-lg border-gray-200  p-4 shadow-sm border border-dashed sm:p-6"
      dir="ltr"
    >
      <div className="flex flex-row w-full justify-between border-b-2 pb-3 border-gray-200">
        <p className="text-sm font-medium text-gray-900 ">Product</p>
      </div>
      {cartItems && cartItems?.length !== 0 ? (
        <div className="space-y-4">
          {cartItems?.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onRemove={onRemoveItem}
              onUpdateQuantity={onUpdateQuantity}
            />
          ))}

          <dl className="flex items-center justify-between gap-4 pt-2">
            <dt className="text-sm font-normal text-gray-500 ">
              Shipping Cost
            </dt>
            <dd className="text-sm font-medium text-gray-900 ">
              {deliveryPrice?.toLocaleString()} Toman
            </dd>
          </dl>

          <dl className="flex items-center justify-between text-[#00a651] gap-4 border-t border-gray-200 pt-2">
            <dt className="text-sm font-bold ">Total Price</dt>
            <dd className="text-sm font-bold ">
              {(totalPrice + deliveryPrice)?.toLocaleString()} Toman
            </dd>
          </dl>
        </div>
      ) : (
        <div className="space-y-4">
          <span>Your cart is empty</span>
        </div>
      )}
    </div>
  );
};

export default OrderSummary;
