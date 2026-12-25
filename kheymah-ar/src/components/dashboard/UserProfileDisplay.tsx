"use client";
import Button from "../ui/Button";
import { User } from "@/types/headerTypes";

interface UserProfileDisplayProps {
  userInfo: User;
  onEdit: () => void;
}

const UserProfileDisplay = ({ userInfo, onEdit }: UserProfileDisplayProps) => {
  return (
    <div
      className="flex flex-col w-full bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-8"
      dir="rtl"
    >
      <h2 className="text-xl font-bold text-gray-800 mb-6">
        المعلومات الشخصية
      </h2>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-8 mb-8">
        <ProfileField
          label="الاسم الكامل:"
          value={
            `${userInfo.first_name || ""} ${userInfo.last_name || ""}`.trim() ||
            "غير مسجل"
          }
        />
        <ProfileField label="رقم الجوال:" value={userInfo.username} />
        <ProfileField
          label="البريد الإلكتروني:"
          value={userInfo.email || "غير مسجل"}
        />
      </div>

      <div className="flex w-full justify-end mt-auto">
        <Button
          onClick={onEdit}
          className="bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 rounded-xl px-6 py-3 font-semibold transition-all duration-300 shadow-md hover:shadow-lg"
        >
          تعديل المعلومات
        </Button>
      </div>
    </div>
  );
};

const ProfileField = ({ label, value }: { label: string; value: string }) => (
  <div
    className="flex flex-col p-4 bg-gray-50 rounded-xl border border-gray-200 shadow-sm"
    dir="rtl"
  >
    <p className="text-gray-600 text-sm font-medium mb-1">{label}</p>
    <span className="text-gray-900 text-base font-semibold">{value}</span>
  </div>
);

export default UserProfileDisplay;
