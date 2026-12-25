"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ApiResponseSetting, MenuItem, User } from "@/types/headerTypes";
import MobileMenu from "./mobileMenu";
import Menu from "./Menu";
import logo from "../../../../public/assets/images/mainlogo.png";
import { IoMdExit } from "react-icons/io";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import HeaderCart from "./HeaderCart";

interface HeaderProps {
  initialSettings: ApiResponseSetting | undefined;
  initialMenus: { result: { data: MenuItem[] } } | undefined;
}

const LanguageSwitcher = ({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) => {
  const languages = [
    {
      label: "فارسی",
      href: "https://kheymah.com",
      flag: "/flags/iran-720p.webp",
    },
    {
      label: "العربية",
      href: "https://ar.kheymah.com",
      flag: "/flags/iraq-720p.webp",
    },
    {
      label: "English",
      href: "https://en.kheymah.com",
      flag: "/flags/uk-720p.webp",
    },
  ];

  return (
    <div
      className={`flex items-center justify-center ${
        compact ? "gap-1" : "gap-2"
      } ${className}`}
      aria-label="اختيار اللغة"
    >
      {languages.map((lang) => (
        <a
          key={lang.label}
          href={lang.href}
          title={lang.label}
          aria-label={`تغيير اللغة إلى ${lang.label}`}
          className="group flex items-center justify-center"
        >
          <Image
            src={lang.flag}
            alt={lang.label}
            width={compact ? 26 : 32}
            height={compact ? 26 : 32}
            unoptimized
            className={`rounded-full object-cover ring-1 ring-gray-300 transition duration-200 group-hover:scale-110 group-hover:ring-[#ba8819] ${
              compact ? "size-6" : "size-8"
            }`}
          />
        </a>
      ))}
    </div>
  );
};

const Header: React.FC<HeaderProps> = ({ initialSettings, initialMenus }) => {
  const router = useRouter();

  const [data] = useState<{ result: { data: MenuItem[] } } | undefined>(
    initialMenus,
  );

  const [dataSetting] = useState<ApiResponseSetting | undefined>(
    initialSettings,
  );

  const [firstHalf, setFirstHalf] = useState<MenuItem[]>([]);
  const [secondHalf, setSecondHalf] = useState<MenuItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    setUser(null);
    router.push("/login");
  };

  useEffect(() => {
    const userStr = localStorage.getItem("user");

    if (userStr) {
      setUser(JSON.parse(userStr));
    }
  }, []);

  useEffect(() => {
    if (data?.result?.data?.length && data.result.data.length > 1) {
      const half = Math.ceil(data.result.data.length / 2);
      setFirstHalf(data.result.data.slice(0, half));
      setSecondHalf(data.result.data.slice(half));
    }
  }, [data]);

  const LogoutModal = () => (
    <Modal
      width="330px"
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
    >
      <div className="flex flex-col justify-center items-center h-full p-4">
        <div className="px-4 pt-5 pb-4 sm:p-6 sm:pb-4 text-center">
          <h3 className="text-xl font-bold leading-6 text-gray-900">
            تسجيل الخروج
          </h3>

          <div className="mt-2">
            <p className="text-sm text-gray-500">
              هل تريد تسجيل الخروج من حسابك؟
            </p>
          </div>
        </div>

        <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse justify-center gap-4">
          <button
            type="button"
            className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-5 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none sm:w-auto sm:text-sm"
            onClick={() => {
              setIsModalOpen(false);
              logoutHandler();
            }}
          >
            خروج
          </button>

          <button
            type="button"
            className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-5 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:mt-0 sm:w-auto sm:text-sm"
            onClick={() => setIsModalOpen(false)}
          >
            إلغاء
          </button>
        </div>
      </div>
    </Modal>
  );

  if (!data?.result?.data || !Array.isArray(data.result.data)) {
    return (
      <div className="p-4 text-gray-500">
        لا توجد بيانات متاحة لقائمة الهيدر.
      </div>
    );
  }

  return (
    <>
      <LogoutModal />

      <header
        className="hidden xl:flex pb-12 bg-gray-200"
        role="banner"
        dir="rtl"
      >
        <div className="w-screen relative h-36 bg-header-grad">
          <div className="h-1/2 w-full px-16 flex flex-row items-center justify-between">
            <div>
              <Image
                src="/assets/images/1313123123.png"
                alt="زخرفة"
                width={160}
                height={50}
                unoptimized
              />
            </div>

            <div className="flex flex-row-reverse items-center gap-2 justify-center">
              <LanguageSwitcher className="ml-2" />

              <HeaderCart />

              {user ? (
                <div className="rounded-2xl bg-[#ba8819] text-white text-xs px-4 flex flex-row-reverse items-center gap-2 py-2 ml-1">
                  <IoMdExit
                    onClick={() => {
                      setIsModalOpen(true);
                    }}
                    className="text-[#242424] text-2xl cursor-pointer"
                  />

                  <Link
                    className="flex items-center gap-1"
                    href="/dashboard/account"
                    aria-label="الحساب الشخصي"
                  >
                    <Image
                      src={user?.profile_photo_url}
                      alt="صورة المستخدم"
                      width={20}
                      height={20}
                      priority
                      unoptimized={true}
                      className="rounded-full"
                    />

                    {user?.first_name + " " + user?.last_name}
                  </Link>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="rounded-2xl bg-[#ba8819] text-white text-xs px-4 flex flex-row-reverse items-center gap-1 py-2 ml-1"
                  aria-label="تسجيل الدخول أو إنشاء حساب"
                >
                  تسجيل الدخول / إنشاء حساب
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="text-white size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                    />
                  </svg>
                </Link>
              )}

              {dataSetting?.result?.info_tel && (
                <div className="text-right text-md ml-6">
                  <a
                    href={`tel:${dataSetting.result.info_tel}`}
                    className="flex flex-row-reverse cursor-pointer items-center font-semibold text-justify"
                    aria-label="اتصل بنا"
                  >
                    <span className="mx-1">
                      {dataSetting.result.info_tel.slice(0, 4)}
                    </span>

                    <span className="text-[#ba8819] hover:text-blue-600">
                      {dataSetting.result.info_tel.slice(4, 11)}
                    </span>
                  </a>

                  <div className="text-xs">ابقَ على تواصل معنا</div>
                </div>
              )}
            </div>
          </div>

          <div className="absolute pointer-events-none top-0 -translate-y-1/6 z-10 left-1/2 transition -translate-x-1/2 flex items-center justify-center">
            <div className="mt-12">
              <Link href="/" aria-label="الصفحة الرئيسية">
                <Image
                  src={logo}
                  alt="شعار خيمة"
                  width={410}
                  height={140}
                  priority
                  unoptimized={true}
                />
              </Link>
            </div>
          </div>

          <nav
            className="h-3/4 max-w-screen bg-gray-200 flex flex-row-reverse items-center justify-between"
            role="navigation"
          >
            <MenuSection items={secondHalf} side="left" />
            <MenuSection items={firstHalf} side="right" />
          </nav>
        </div>
      </header>

      <header className="xl:hidden flex bg-header-grad" role="banner" dir="rtl">
        <MobileHeader
          menuData={data.result.data}
          settings={dataSetting}
          user={user}
          changeModalOpen={() => {
            setIsModalOpen(true);
          }}
        />
      </header>
    </>
  );
};

const MenuSection = ({ items, side }: { items: MenuItem[]; side: string }) => (
  <div className="relative w-1/2 h-full">
    <div className="absolute top-0 h-full w-full opacity-75">
      <Image
        src="/assets/images/header3.png"
        alt="خلفية زخرفية"
        fill
        className="object-cover"
        unoptimized
      />
    </div>

    <Menu items={items} side={side} />
  </div>
);

const MobileHeader = ({
  menuData,
  user,
  settings,
  changeModalOpen,
}: {
  menuData: MenuItem[];
  settings?: ApiResponseSetting;
  user: User | null;
  changeModalOpen: () => void;
}) => (
  <div className="w-full relative flex items-center p-2 py-4 pr-0" dir="rtl">
    <div className="navbar-start">
      <MobileDrawer menuData={menuData} user={user} />

      {settings?.result?.info_tel && (
        <div className="text-right text-md ml-6 mr-14">
          <a
            href={`tel:${settings.result.info_tel}`}
            className="flex flex-row-reverse cursor-pointer items-center font-semibold text-justify"
            aria-label="اتصل بنا"
          >
            <span className="mx-1">{settings.result.info_tel.slice(0, 4)}</span>

            <span className="text-[#ba8819] hover:text-blue-600">
              {settings.result.info_tel.slice(4, 11)}
            </span>
          </a>

          <div className="text-xs">ابقَ على تواصل معنا</div>
        </div>
      )}
    </div>

    <div className="flex flex-row justify-between w-full">
      <div></div>
      <div></div>

      <div className="flex flex-row-reverse items-center gap-1 justify-center">
        <LanguageSwitcher compact className="ml-1" />

        <HeaderCart />

        {user ? (
          <div className="rounded-lg bg-[#ba8819] text-white text-xs px-2 flex flex-row-reverse items-center gap-2 py-2 ml-1">
            <IoMdExit
              onClick={() => {
                changeModalOpen();
              }}
              className="text-red-400 text-sm cursor-pointer"
            />

            <Link
              className="flex items-center gap-1"
              href="/dashboard/account"
              aria-label="الحساب الشخصي"
            >
              <Image
                src={user?.profile_photo_url}
                alt="صورة المستخدم"
                width={20}
                height={20}
                priority
                unoptimized={true}
                className="rounded-full"
              />

              {user?.first_name + " " + user?.last_name}
            </Link>
          </div>
        ) : (
          <Link
            href="/login"
            className="rounded-lg bg-[#ba8819] text-white text-xs px-2 flex flex-row-reverse items-center gap-1 py-2 ml-1 whitespace-nowrap"
            aria-label="تسجيل الدخول أو إنشاء حساب"
          >
            تسجيل الدخول / إنشاء حساب
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="text-white size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
          </Link>
        )}
      </div>
    </div>

    <div className="absolute pointer-events-none top-4 -translate-y-1/6 z-10 left-1/2 transition -translate-x-1/2 flex items-center justify-center">
      <div className="mt-12">
        <Link href="/" aria-label="الصفحة الرئيسية">
          <Image
            src={logo}
            alt="شعار خيمة"
            width={172}
            height={90}
            priority
            unoptimized={true}
          />
        </Link>
      </div>
    </div>
  </div>
);

const MobileDrawer = ({
  menuData,
  user,
}: {
  menuData: MenuItem[];
  user: User | null;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="drawer" dir="rtl">
      <input
        id="mobile-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={open}
        onChange={(e) => setOpen(e.target.checked)}
      />

      <div className="drawer-content">
        <label
          htmlFor="mobile-drawer"
          className="drawer-button btn btn-outline border-0 text-gray-600"
          aria-label="القائمة المحمولة"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 rotate-180"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h8m-8 6h16"
            />
          </svg>
        </label>
      </div>

      <div className="drawer-side z-20">
        <label
          htmlFor="mobile-drawer"
          aria-label="إغلاق القائمة"
          className="drawer-overlay"
        ></label>

        <MobileDrawerContent
          menuData={menuData}
          onClose={() => setOpen(false)}
          user={user}
        />
      </div>
    </div>
  );
};

const MobileDrawerContent = ({
  menuData,
  onClose,
  user,
}: {
  menuData: MenuItem[];
  onClose: () => void;
  user: User | null;
}) => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    router.push("/login");
  };

  return (
    <>
      <Modal
        width="330px"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <div className="flex flex-col justify-center items-center h-full p-4">
          <div className="px-4 pt-5 pb-4 sm:p-6 sm:pb-4 text-center">
            <h3 className="text-xl font-bold leading-6 text-gray-900">
              تسجيل الخروج
            </h3>

            <div className="mt-2">
              <p className="text-sm text-gray-500">
                هل تريد تسجيل الخروج من حسابك؟
              </p>
            </div>
          </div>

          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse justify-center gap-4">
            <button
              type="button"
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-5 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none sm:w-auto sm:text-sm"
              onClick={() => {
                setIsModalOpen(false);
                onClose();
                logoutHandler();
              }}
            >
              خروج
            </button>

            <button
              type="button"
              className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-5 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:mt-0 sm:w-auto sm:text-sm"
              onClick={() => setIsModalOpen(false)}
            >
              إلغاء
            </button>
          </div>
        </div>
      </Modal>

      <ul
        className="menu bg-gray-100 text-gray-800 min-h-full w-80 px-0"
        role="menu"
        dir="rtl"
      >
        <li>
          <button
            onClick={onClose}
            className="hover:text-[#9a0606] border-gray-300 cursor-pointer absolute top-0 left-0 w-12 h-12 border-[0.05rem] flex items-center justify-center"
            aria-label="إغلاق القائمة"
          >
            ✕
          </button>
        </li>

        <li className="text-lg font-semibold w-full flex flex-row justify-start items-end pb-2 mt-10 pr-3">
          <Image
            src="/assets/images/logoicon.png"
            alt="أيقونة الشعار"
            width={48}
            height={48}
            className="h-12"
          />
          القائمة الرئيسية
        </li>

        <li className="px-4 pt-3 pb-2">
          <div className="text-xs text-gray-500 mb-2">اختيار اللغة</div>
          <LanguageSwitcher className="justify-start" />
        </li>

        <MobileMenu onClose={onClose} items={menuData} />

        <li className="flex justify-around text-lg font-normal pt-3"></li>

        <li className="flex justify-around text-lg font-normal pt-2 px-4 gap-2">
          {user ? (
            <button
              className="bg-red-700 rounded-md px-2 py-2 text-sm text-center text-white flex justify-center items-center"
              onClick={() => {
                setIsModalOpen(true);
              }}
            >
              <IoMdExit className="text-white text-2xl cursor-pointer" />
              خروج
            </button>
          ) : (
            <>
              <Link
                href="/login"
                className="bg-[#e0c587] rounded-md px-2 py-2 text-sm"
                onClick={onClose}
              >
                تسجيل الدخول / إنشاء حساب
              </Link>

              <Link
                href="/checkout"
                className="bg-success rounded-md px-2 py-2 text-sm"
                onClick={onClose}
              >
                سلة التسوق
              </Link>
            </>
          )}
        </li>
      </ul>
    </>
  );
};

export default Header;
