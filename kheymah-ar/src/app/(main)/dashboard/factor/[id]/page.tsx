"use client";

import AccountLayout from "@/components/dashboard/AccountLayout";
import OrderInvoice from "@/components/dashboard/orders/OrderInvoice";
import LoadingSpinner from "@/components/ui/laoding";
import apiClient from "@/libs/api/axios";
import { Order } from "@/types/ordersTypes";
import { useParams, notFound } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

const FactorDetailPage = () => {
  const params = useParams();
  const id = params?.id;
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) return;

      try {
        setIsLoading(true);
        const response = await apiClient.get(`/orders/${id}`);

        if (!response.data?.result) {
          setError("Order not found");
          return;
        }

        setOrder(response.data.result);
      } catch (err) {
        console.error("Error fetching order:", err);
        setError("Failed to load order");
        toast.error("حدث خطأ أثناء جلب بيانات الطلب");
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (!id || error) {
    return notFound();
  }

  if (isLoading) {
    return (
      <AccountLayout sectionTitle="تفاصيل الطلب">
        <div
          className="flex justify-center items-center h-64"
          dir="rtl"
          lang="ar"
        >
          <LoadingSpinner />
        </div>
      </AccountLayout>
    );
  }

  if (!order) {
    return notFound();
  }

  return (
    <AccountLayout sectionTitle={`الطلب #${id}`}>
      <div dir="rtl" lang="ar">
        <OrderInvoice order={order} />
      </div>
    </AccountLayout>
  );
};

export default FactorDetailPage;
