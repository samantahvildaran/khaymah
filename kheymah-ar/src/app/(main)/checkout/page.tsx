/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import CheckoutForm from "@/components/checkout/CheckoutForm";
import apiClient from "@/libs/api/axios";
import { toast } from "react-hot-toast";
import { useEffect, useState } from "react";
import GetwayMethods from "@/components/checkout/GetwayMethods";
import { DeliveryMethods } from "@/components/checkout/DeliveryMethods";
import { useCart } from "@/context/CartContext";
import OrderSummary from "@/components/checkout/OrderSummary";

const CheckoutPage = () => {
  const { cartItems, loading, totalPrice, removeItem, updateQuantity } =
    useCart();

  const [deliveryMethods, setDeliveryMethods] = useState<any>([]);
  const [getways, setGetways] = useState<any>([]);
  const [selectedGateway, setSelectedGateway] = useState("");
  const [selectedCarrier, setSelectedCarrier] = useState(-0);

  const fetchDeliveryMethods = async () => {
    try {
      const response = await apiClient.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/carriers`,
      );

      setDeliveryMethods(response.data.result?.data);
    } catch (err) {
      console.error("Error fetching delivery methods:", err);
    }
  };

  const fetchGetways = async () => {
    try {
      const response = await apiClient.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/gateways`,
      );

      setGetways(response.data.result?.data);
    } catch (err) {
      console.error("Error fetching payment gateways:", err);
    }
  };

  const handleSubmitOrder = async (values: any) => {
    try {
      const cartResponse = await apiClient.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/cart`,
        {
          items: cartItems.map((item) => ({
            product: item.slug,
            quantity: item.quantity,
            price_id: item.priceId,
          })),
        },
      );

      if (cartResponse.data.success) {
        const orderData = {
          ...values,
          gateway: selectedGateway,
          carrier_id: selectedCarrier !== -0 ? selectedCarrier : null,
          items: cartItems.map((item) => ({
            productId: item.id,
            priceId: item.priceId,
            quantity: item.quantity,
          })),
        };

        const response = await apiClient.post("/orders", orderData);

        if (response.data.success) {
          toast.success("تم تسجيل الطلب بنجاح");
        } else {
          toast.error("حدث خطأ أثناء تسجيل الطلب");
        }
      }
    } catch (err) {
      toast.error("حدث خطأ أثناء تسجيل الطلب");
      console.error("Error submitting order:", err);
    }
  };

  useEffect(() => {
    fetchGetways();
    fetchDeliveryMethods();
  }, []);

  return (
    <section className="antialiased bg-gray-50 h-fit" dir="rtl" lang="ar">
      <div className="mx-auto max-w-screen-xl py-8 md:py-16 px-4 2xl:px-0">
        <div className="w-full max-w-full pb-3">
          <ul className="steps max-w-full w-full text-gray-600 text-sm font-medium">
            <li className="step step-primary">سلة التسوق</li>
            <li className="step step-primary">العنوان ووقت الشحن</li>
            <li className="step">إكمال الطلب</li>
          </ul>
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-12 lg:items-start gap-4">
          <div className="mx-auto w-full flex-none lg:max-w-2xl xl:max-w-4xl h-full lg:col-span-6 col-span-12 order-1 lg:order-2">
            <CheckoutForm
              deliveryMethods={deliveryMethods}
              onSubmit={handleSubmitOrder}
              formId="checkout-form"
            />
          </div>

          <div className="mx-auto mt-6 max-w-4xl flex-1 space-y-6 lg:mt-0 lg:w-full lg:col-span-3 col-span-12 order-2 lg:order-3 w-full">
            <DeliveryMethods
              methods={deliveryMethods}
              selectedCarrier={selectedCarrier}
              setSelectedCarrier={setSelectedCarrier}
            />

            <GetwayMethods
              methods={getways}
              selectedGateway={selectedGateway}
              setSelectedGateway={setSelectedGateway}
            />
          </div>

          <div className="mx-auto mt-6 max-w-4xl flex-1 space-y-6 lg:mt-0 lg:w-full lg:col-span-3 col-span-12 order-3 lg:order-1 w-full">
            <OrderSummary
              cartItems={cartItems}
              loading={loading}
              totalPrice={totalPrice}
              deliveryPrice={
                deliveryMethods.find(
                  (method: any) => method.id === selectedCarrier,
                )?.price || 0
              }
              onRemoveItem={removeItem}
              onUpdateQuantity={updateQuantity}
            />

            <button
              type="submit"
              form="checkout-form"
              className="flex w-full text-white bg-[#00a651] items-center justify-center rounded-lg px-5 py-4 text-sm font-medium"
            >
              تسجيل الطلب
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CheckoutPage;
