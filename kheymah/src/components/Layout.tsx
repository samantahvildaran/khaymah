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
      <div className="font-persian dir-ltr">
        <FloatingWhatsApp
          avatar="./../../favicon.ico"
          accountName="ارتباط با واحد فروش ، واتس آپ"
          phoneNumber="09131581429"
          placeholder="سلام"
          statusMessage=""
          chatMessage="سلام"
        />
      </div>

      <CartProvider>
        <Toaster />
        {children}
      </CartProvider>
    </ReactQueryProvider>
  );
}

export default Layout;
