import type { Metadata } from "next";
import "./globals.css";
import Layout from "@/components/Layout";
import localFont from "next/font/local";
import ServerHeader from "@/components/common/Header/ServerHeader";
import ServerFooter from "@/components/common/Footer/ServerFooter";

export const metadata: Metadata = {
  title: "Maryam Abadi Tent House",
  description:
    "Maryam Abadi Tent House is a specialized manufacturer of Muharram mourning tents, sewing tents for Husseiniyahs and congregations, designing and installing covers for mourning ceremonies. Excellent quality, reasonable price, fast delivery. Order Muharram tents online.",
  keywords: [
    "Muharram tent",
    "Tent sewing",
    "Husseiniyah tent",
    "Mourning cover",
    "Mourning tent",
    "Black tent",
    "Muharram black fabric",
    "Mourning structures",
    "Muharram ceremony cover",
    "Maryam Abadi Tent House",
    "Order Muharram tent",
    "Tent for congregation",
    "Standing tent",
    "Roofed tent",
    "Special fabric for Muharram",
  ],
  authors: [{ name: "Maryam Abadi Tent House" }],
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
    <html lang="en" dir="ltr">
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
