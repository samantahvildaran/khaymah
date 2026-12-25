/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import AccountLayout from "@/components/dashboard/AccountLayout";
import { UserAddress, AddressForm } from "@/components/dashboard/UserAddress";
import LoadingSpinner from "@/components/ui/laoding";
import apiClient from "@/libs/api/axios";
import { User } from "@/types/headerTypes";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

const Account = () => {
  const [editMode, setEditMode] = useState<"list" | "new" | string>("list");
  const [userInfo, setUserInfo] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUserInfo = async () => {
    setIsLoading(true);
    try {
      const response = await apiClient.get("/user");
      setUserInfo(response.data?.result);
    } catch (err) {
      console.error("Error fetching user profile:", err);
      toast.error("حدث خطأ أثناء جلب بيانات المستخدم");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitAddress = async (formData: any) => {
    try {
      const endpoint = "/user/address";
      const method = "put";

      const response = await apiClient[method](endpoint, formData);

      if (response.data?.success) {
        toast.success("تم حفظ العنوان بنجاح");
        fetchUserInfo();
        setEditMode("list");
      } else {
        toast.error("حدث خطأ أثناء حفظ العنوان");
      }
    } catch (err) {
      console.error("Error saving address:", err);
      toast.error("حدث خطأ أثناء حفظ العنوان");
    }
  };

  // const handleDeleteAddress = async (addressId: string) => {
  //   try {
  //     const response = await apiClient.delete(`/user/address/${addressId}`);

  //     if (response.data?.success) {
  //       toast.success("تم حذف العنوان بنجاح");
  //       fetchUserInfo();
  //     } else {
  //       toast.error("حدث خطأ أثناء حذف العنوان");
  //     }
  //   } catch (err) {
  //     console.error("Error deleting address:", err);
  //     toast.error("حدث خطأ أثناء حذف العنوان");
  //   }
  // };

  useEffect(() => {
    fetchUserInfo();
  }, []);

  if (isLoading || !userInfo) {
    return (
      <AccountLayout sectionTitle="العناوين">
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
    <AccountLayout sectionTitle="العناوين">
      <div dir="rtl" lang="ar">
        {editMode === "list" ? (
          <UserAddress
            userInfo={userInfo}
            onEdit={(addressId) => setEditMode(addressId)}
          />
        ) : (
          <AddressForm
            initialData={editMode !== "new" ? userInfo.address : undefined}
            onSubmit={handleSubmitAddress}
            onCancel={() => setEditMode("list")}
          />
        )}
      </div>
    </AccountLayout>
  );
};

export default Account;
