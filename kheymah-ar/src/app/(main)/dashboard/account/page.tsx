"use client";

import AccountLayout from "@/components/dashboard/AccountLayout";
import UserProfileDisplay from "@/components/dashboard/UserProfileDisplay";
import UserProfileEditForm from "@/components/dashboard/UserProfileEditForm";
import LoadingSpinner from "@/components/ui/laoding";
import apiClient from "@/libs/api/axios";
import { User } from "@/types/headerTypes";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

interface ProfileFormData {
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  profile_photo_url: string;
}

const Account = () => {
  const [isEditing, setIsEditing] = useState(false);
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

  const handleSubmit = async (formData: {
    first_name: string;
    last_name: string;
    email: string;
    username: string;
    image?: File;
  }) => {
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("first_name", formData.first_name);
      formDataToSend.append("last_name", formData.last_name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("username", formData.username);

      if (formData.image) {
        formDataToSend.append("image", formData.image);
      }

      const response = await apiClient.post("/user", formDataToSend, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data?.success) {
        setUserInfo((prev) => ({
          ...prev!,
          ...formData,
          profile_photo_url:
            response.data.result.profile_photo_url || prev?.profile_photo_url,
        }));
        setIsEditing(false);
        toast.success("تم تحديث البيانات بنجاح");
      }
    } catch (err) {
      console.error("Error updating profile:", err);
      toast.error("حدث خطأ أثناء تحديث البيانات");
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);

  if (isLoading || !userInfo) {
    return (
      <AccountLayout sectionTitle="الحساب الشخصي">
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
    <AccountLayout sectionTitle="الحساب الشخصي">
      <div dir="rtl" lang="ar">
        {isEditing ? (
          <UserProfileEditForm
            userInfo={userInfo as ProfileFormData}
            onSubmit={handleSubmit}
            onCancel={() => setIsEditing(false)}
          />
        ) : (
          <UserProfileDisplay
            userInfo={userInfo}
            onEdit={() => setIsEditing(true)}
          />
        )}
      </div>
    </AccountLayout>
  );
};

export default Account;
