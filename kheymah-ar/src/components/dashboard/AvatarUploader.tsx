"use client";
import { useState } from "react";
import Image from "next/image";

interface AvatarUploaderProps {
  profilePhotoUrl: string;
  onChange?: (file: File) => void;
}

const AvatarUploader = ({ profilePhotoUrl, onChange }: AvatarUploaderProps) => {
  const [avatar, setAvatar] = useState(profilePhotoUrl);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();

      reader.onload = (event) => {
        if (event.target?.result) {
          setAvatar(event.target.result as string);
        }
      };

      reader.readAsDataURL(file);

      if (onChange) {
        onChange(file);
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-4" dir="rtl">
      <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-200 shadow-lg group">
        {avatar ? (
          <Image
            src={avatar}
            alt="الصورة الشخصية للمستخدم"
            width={128}
            height={128}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-500">
            <svg
              className="w-16 h-16"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path>
            </svg>
          </div>
        )}

        <label
          htmlFor="avatar-upload"
          className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
        >
          <span className="text-white text-sm font-semibold">تغيير الصورة</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="avatar-upload"
          />
        </label>
      </div>

      <label
        className="flex items-center justify-center px-5 py-2 rounded-xl bg-indigo-500 text-white font-medium shadow-md hover:bg-indigo-600 transition-all duration-300 cursor-pointer text-sm"
        htmlFor="avatar-upload"
      >
        رفع صورة جديدة
      </label>
    </div>
  );
};

export default AvatarUploader;
