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
      toast.error("Error fetching user information");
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
        toast.success("Address saved successfully");
        fetchUserInfo();
        setEditMode("list");
      } else {
        toast.error("Error saving address");
      }
    } catch (err) {
      console.error("Error saving address:", err);
      toast.error("Error saving address");
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);

  if (isLoading || !userInfo) {
    return (
      <AccountLayout sectionTitle="Addresses">
        <div className="flex justify-center items-center h-64">
          <div className="text-gray-600 text-lg animate-pulse">
            <LoadingSpinner />
          </div>
        </div>
      </AccountLayout>
    );
  }

  return (
    <AccountLayout sectionTitle="Addresses">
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
    </AccountLayout>
  );
};

export default Account;
