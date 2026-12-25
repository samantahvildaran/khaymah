"use client";
import Link from "next/link";
import { ReactNode } from "react";

const AccountLayout = ({
  children,
  sectionTitle,
}: {
  children: ReactNode;
  sectionTitle: string;
}) => {
  return (
    <section className="bg-gradient-to-br from-indigo-50 to-purple-50 flex flex-col w-full min-h-screen max-w-beauty mx-auto py-8 sm:py-12 px-4">
      <div className="flex flex-col sm:flex-row sm:items-start sm:gap-x-8 w-full h-full px-5 beauty:px-0">
        <div className="w-full sm:w-[18rem] h-auto sm:min-h-[26rem] bg-white p-6 rounded-3xl shadow-lg border border-gray-100 transform transition-all duration-300 hover:shadow-xl">
          <p className="text-lg font-bold text-gray-800 mb-6">منوی کاربری</p>
          <ul className="space-y-4">
            <li>
              <a
                href="/dashboard/account"
                className={`flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition-colors duration-200 ${
                  sectionTitle == "حساب کاربری"
                    ? "text-indigo-600 font-bold"
                    : ""
                }`}
              >
                <span>حساب کاربری</span>
              </a>
            </li>
            <li>
              <Link
                href="/dashboard/orders"
                className={`flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition-colors duration-200 ${
                  sectionTitle == "سفارشات شما"
                    ? "text-indigo-600 font-bold"
                    : ""
                }`}
              >
                <span> سفارشات شما</span>
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/address"
                className={`flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition-colors duration-200 ${
                  sectionTitle == "آدرس‌ها" ? "text-indigo-600 font-bold" : ""
                }`}
              >
                <span>آدرس‌ها</span>
              </Link>
            </li>
          </ul>
        </div>
        <div className="w-full h-full sm:max-w-[calc(100%-18rem-2rem)] flex flex-col gap-y-6 mt-8 sm:mt-0">
          <div className="w-full py-4 px-6 bg-white rounded-3xl shadow-md border border-gray-100 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">{sectionTitle}</h1>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
};

export default AccountLayout;
