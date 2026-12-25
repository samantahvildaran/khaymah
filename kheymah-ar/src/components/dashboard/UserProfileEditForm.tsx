"use client";
import { useState } from "react";
import AvatarUploader from "./AvatarUploader";
import Input from "../ui/Input";
import Button from "../ui/Button";

interface ProfileFormData {
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  profile_photo_url?: string;
}

interface UserProfileEditFormProps {
  onSubmit: (values: {
    first_name: string;
    last_name: string;
    email: string;
    username: string;
    image?: File;
  }) => Promise<void> | void;
  onCancel: () => void;
  userInfo: {
    first_name?: string;
    last_name?: string;
    email?: string;
    username: string;
    profile_photo_url: string;
  };
}

const UserProfileEditForm = ({
  userInfo,
  onSubmit,
  onCancel,
}: UserProfileEditFormProps) => {
  const [formData, setFormData] = useState<ProfileFormData>({
    first_name: userInfo.first_name || "",
    last_name: userInfo.last_name || "",
    email: userInfo.email || "",
    username: userInfo.username || "",
    profile_photo_url: userInfo.profile_photo_url || "",
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit({
        ...formData,
        image: imageFile || undefined,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="w-full bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-8 flex flex-col gap-y-6"
      dir="rtl"
    >
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        تعديل معلومات المستخدم
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6"
      >
        <div className="sm:col-span-2 flex flex-col items-center sm:flex-row sm:items-end gap-x-8 gap-y-4 mb-4">
          <AvatarUploader
            profilePhotoUrl={userInfo.profile_photo_url}
            onChange={(file) => setImageFile(file)}
          />

          <div className="flex-1 w-full sm:w-auto p-4 bg-blue-50 rounded-xl border border-blue-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-700 font-medium mb-1">
                رقم الجوال
              </p>
              <p className="text-lg text-blue-900 font-bold">
                {userInfo.username}
              </p>
            </div>
          </div>
        </div>

        <Input
          label="الاسم:"
          labelClassName="text-gray-700 font-medium"
          inputProps={{
            name: "first_name",
            value: formData.first_name,
            onChange: handleChange,
            required: true,
            className:
              "border border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg px-4 py-2 mt-1 w-full transition-all duration-200",
          }}
        />

        <Input
          label="اسم العائلة:"
          labelClassName="text-gray-700 font-medium"
          inputProps={{
            name: "last_name",
            value: formData.last_name,
            onChange: handleChange,
            required: true,
            className:
              "border border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg px-4 py-2 mt-1 w-full transition-all duration-200",
          }}
        />

        <Input
          label="البريد الإلكتروني:"
          labelClassName="text-gray-700 font-medium"
          inputProps={{
            name: "email",
            type: "email",
            value: formData.email,
            onChange: handleChange,
            className:
              "border border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg px-4 py-2 mt-1 w-full transition-all duration-200",
          }}
        />

        <div className="sm:col-span-2 flex justify-end gap-4 mt-6">
          <Button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="bg-gray-200 text-gray-700 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75 rounded-xl px-6 py-3 font-semibold transition-all duration-300 shadow-sm hover:shadow-md"
          >
            إلغاء
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 rounded-xl px-6 py-3 font-semibold transition-all duration-300 shadow-md hover:shadow-lg"
          >
            {isSubmitting ? "جارٍ الحفظ..." : "حفظ التغييرات"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default UserProfileEditForm;
