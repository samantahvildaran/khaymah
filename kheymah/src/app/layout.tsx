import type { Metadata } from "next";
import "./globals.css";
import Layout from "@/components/Layout";
import localFont from "next/font/local";
import ServerHeader from "@/components/common/Header/ServerHeader";
import ServerFooter from "@/components/common/Footer/ServerFooter";

export const metadata: Metadata = {
  title: "خیمه سرای مریم‌آبادی",
  description:
    "خیمه‌ سرای مریم‌آبادی تولیدکننده تخصصی انواع خیمه‌ عزاداری محرم، دوخت خیمه برای حسینیه‌ها و هیئت‌ها، طراحی و نصب پوش مجالس عزاداری. کیفیت عالی، قیمت مناسب، تحویل سریع. سفارش آنلاین خیمه محرم.",
  keywords: [
    "خیمه محرم",
    "دوخت خیمه",
    "خیمه حسینیه",
    "پوش عزاداری",
    "خیمه عزاداری",
    "خیمه مشکی",
    "پارچه مشکی محرم",
    "سازه عزاداری",
    "پوش مجالس محرم",
    "خیمه‌ سرای مریم‌آبادی",
    "سفارش خیمه محرم",
    "خیمه‌ برای هیئت",
    "خیمه ایستاده",
    "خیمه سقف دار",
    "پارچه مخصوص محرم",
  ],
  authors: [{ name: "خیمه‌ سرای مریم‌آبادی" }],
  robots: "index, follow",
  metadataBase: new URL("https://kheymah.com"),
  icons: {
    icon: "/fav.ico",
    shortcut: "./favicon.ico",
  },
};

const myFont = localFont({
  src: [
    {
      path: "./../../public/fonts/YekanBakhFaNum-Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "./../../public/fonts/YekanBakhFaNum-Thin.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "./../../public/fonts/YekanBakhFaNum-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./../../public/fonts/YekanBakhFaNum-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./../../public/fonts/YekanBakhFaNum-SemiBold.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./../../public/fonts/YekanBakhFaNum-Bold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./../../public/fonts/YekanBakhFaNum-ExtraBold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./../../public/fonts/YekanBakhFaNum-Black.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "./../../public/fonts/YekanBakhFaNum-ExtraBlack.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-yekan",
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${myFont.className} antialiased bg-primary-light dark:bg-primary-dark text-text-primary-light dark:text-primary-light`}
      >
        <Layout>
          <ServerHeader />
          {children}
        </Layout>
        <ServerFooter />
      </body>
    </html>
  );
}
