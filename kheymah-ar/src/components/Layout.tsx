"use client";

import { ReactQueryProvider } from "@/providers/ReactQueryProvider";
import { Toaster } from "react-hot-toast";
import { FloatingWhatsApp } from "react-floating-whatsapp";
import { CartProvider } from "@/context/CartContext";

interface ILayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: ILayoutProps) {
  return (
    <ReactQueryProvider>
      <div className="font-persian dir-ltr" lang="ar">
        <FloatingWhatsApp
          avatar="./../../favicon.ico"
          accountName="التواصل مع قسم المبيعات عبر واتساب"
          phoneNumber="09131581429"
          placeholder="مرحباً"
          statusMessage=""
          chatMessage="مرحباً"
        />
      </div>

      <CartProvider>
        <Toaster
          toastOptions={{
            style: {
              direction: "rtl",
            },
          }}
        />
        {children}
      </CartProvider>
    </ReactQueryProvider>
  );
}

export default Layout;
