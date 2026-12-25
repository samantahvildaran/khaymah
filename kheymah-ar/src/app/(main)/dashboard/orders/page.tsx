"use client";

import AccountLayout from "@/components/dashboard/AccountLayout";
import UserOrders from "@/components/dashboard/UserOrders";
import LoadingSpinner from "@/components/ui/laoding";
import apiClient from "@/libs/api/axios";
import { Order } from "@/types/ordersTypes";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

const Account = () => {
  const [userOrders, setUserOrders] = useState<Order[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUserOrders = async () => {
    setIsLoading(true);

    try {
      const response = await apiClient.get("/orders");
      setUserOrders(response.data?.result);
    } catch (err) {
      console.error("Error fetching user orders:", err);
      toast.error("حدث خطأ أثناء جلب بيانات الطلبات");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUserOrders();
  }, []);

  if (isLoading) {
    return (
      <AccountLayout sectionTitle="طلباتك">
        <div
          className="flex justify-center items-center h-64"
          dir="rtl"
          lang="ar"
        >
          <p className="text-gray-600 text-lg animate-pulse">
            <LoadingSpinner />
          </p>
        </div>
      </AccountLayout>
    );
  }

  return (
    <AccountLayout sectionTitle="طلباتك">
      <div dir="rtl" lang="ar">
        <UserOrders userOrders={userOrders} />
      </div>
    </AccountLayout>
  );
};

export default Account;
