// export default Footer;
"use client";
import React from "react";
import Image from "next/image";
import { FooterProps } from "@/types/footerTypes";
import ScrollToTop from "./ScrollToTop";
import Link from "next/link";
import { FiPhoneIncoming } from "react-icons/fi";
import { usePathname } from "next/navigation"; // usePathname added

const Footer: React.FC<FooterProps> = ({
  initialSettings,
  initialLinks,
  initialAbout,
}) => {
  const data = initialSettings;
  const linkData = initialLinks;
  const aboutData = initialAbout;

  // Get current path to detect active link
  const pathname = usePathname();

  if (!data || !linkData || !aboutData) {
    return <div className="p-4 text-gray-500 text-center">No data</div>;
  }

  return (
    <footer className="bg-[#fafafa] text-gray-700" dir="ltr">
      {/* Top Bar - Contact Info */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 lg:px-14 py-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Logo - Right */}
            <div className="flex items-center gap-3 order-1">
              <span className="text-xl font-bold text-[#c6a251]">
                {data.result.site_name}
              </span>
              <Image
                alt="Site Icon"
                src={data.result.info_icon}
                width={50}
                height={50}
                unoptimized={true}
              />
            </div>

            {/* Working Hours - Center */}
            <div className="text-gray-600 text-sm order-2 lg:order-2">
              <span>24 hours a day, seven days a week</span>
            </div>
            {/* Phone Number - Left */}
            <div className="flex items-center gap-2 order-3 lg:order-3">
              <FiPhoneIncoming />
              <a
                href={`tel:${data.result.info_tel}`}
                className="text-gray-600 text-sm"
              >
                {data.result.info_tel}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-6 lg:px-14 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Right Section - Logo, Name & Description */}
          <div className="lg:col-span-5 order-1 text-left">
            {/* Description */}
            <p className="text-justify leading-8 text-gray-600 text-sm mb-8">
              {aboutData.about.short_description}
            </p>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-7 order-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Quick Links */}
              <div className="text-left">
                <h6 className="mb-6 font-bold text-gray-800 text-base text-center">
                  Quick <span className="text-[#ba8819]">Links</span>
                </h6>
                <ul className="space-y-3 flex flex-col justify-center items-center">
                  {linkData.result
                    .filter(
                      (item) =>
                        item.link_group_id === "2" ||
                        item.link_group_id === "3",
                    )
                    .map((item) => (
                      <li key={item.id}>
                        <Link
                          href={item.link}
                          className="text-gray-600 hover:text-[#ba8819] transition-all duration-300 text-sm inline-block hover:scale-105 hover:-translate-y-1"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>

              {/* Customer Guide */}
              <div className="text-left">
                <h6 className="mb-6 font-bold text-gray-800 text-base text-center">
                  Customer <span className="text-[#ba8819]">Guide</span>
                </h6>
                <ul className="space-y-3 flex flex-col justify-center items-center">
                  {linkData.result
                    .filter((item) => item.link_group_id === "1")
                    .map((item) => (
                      <li key={item.id}>
                        <Link
                          href={item.link}
                          className="text-gray-600 hover:text-[#ba8819] transition-all duration-300 text-sm inline-block hover:scale-105 hover:-translate-y-1"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>

              {/* Shopping Guide */}
              <div className="text-left">
                <h6 className="mb-6 font-bold text-gray-800 text-base text-center">
                  Shopping <span className="text-[#ba8819]">Guide</span>
                </h6>
                <ul className="space-y-3 flex flex-col justify-center items-center">
                  {linkData.result
                    .filter((item) => item.link_group_id === "3")
                    .map((item) => (
                      <li key={item.id}>
                        <Link
                          href={item.link}
                          className="text-gray-600 hover:text-[#ba8819] transition-all duration-300 text-sm inline-block hover:scale-105 hover:-translate-y-1"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row justify-between lg:col-span-12 order-3">
            {/* Contact Info */}
            <div className="space-y-4 text-sm">
              <div className="flex items-start justify-start gap-2">
                <span className="font-bold text-gray-800 whitespace-nowrap">
                  Address:
                </span>
                <span className="text-gray-600 text-left">
                  {data.result.info_address}
                </span>
              </div>
              <div className="flex items-center justify-start gap-2">
                <span className="font-bold text-gray-800">Support Phone:</span>

                <a
                  href={`tel:${data.result.info_tel}`}
                  className="text-gray-600 hover:text-[#c6a251] transition-colors"
                >
                  {data.result.info_tel}
                </a>
              </div>
              <div className="flex items-center justify-start gap-2">
                <span className="font-bold text-gray-800">Email:</span>
                <a
                  href={`mailto:${data.result.info_email || ""}`}
                  className="text-[#c6a251] hover:underline"
                >
                  {data.result.info_email ||
                    `info@${data.result.site_name}.com`}
                </a>
              </div>
            </div>
            {/* Trust Badges - Right */}
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600 font-semibold">
                  Store Licenses
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                    <Image
                      src="/assets/images/enamad.png"
                      alt="E-Namad"
                      width={45}
                      height={45}
                      unoptimized={true}
                    />
                  </div>
                  <div className="w-16 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                    <Image
                      src="/assets/images/samandehi.png"
                      alt="Samandehi"
                      width={45}
                      height={45}
                      unoptimized={true}
                    />
                  </div>
                  <div className="w-16 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                    <Image
                      src="/assets/images/kasbokar.png"
                      alt="Business"
                      width={45}
                      height={45}
                      unoptimized={true}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="bg-[#c6a251] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#ba8819] transition-colors">
                  Subscribe
                </button>
                <input
                  type="text"
                  placeholder="Email or mobile number..."
                  className="border border-gray-300 rounded-full px-6 py-3 w-64 text-left text-sm focus:outline-none focus:border-[#c6a251] bg-white"
                  dir="ltr"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges & Newsletter Section */}
      <div className="container mx-auto px-6 lg:px-14">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Bottom Navigation - Right */}
          <nav className="flex flex-wrap items-center justify-center gap-4 lg:gap-6">
            {linkData.result
              .filter((item) => item.link_group_id === "1")
              .slice(0, 5)
              .map((item) => {
                // Check if current path matches item link
                const isActive = pathname === item.link;

                return (
                  <Link
                    key={item.id}
                    href={item.link}
                    className={`text-sm transition-colors ${
                      isActive
                        ? "bg-[#c6a251] text-white px-6 py-2 rounded-full hover:bg-[#ba8819]"
                        : "text-gray-600 hover:text-[#c6a251]"
                    }`}
                  >
                    {item.title}
                  </Link>
                );
              })}
          </nav>
        </div>
      </div>

      {/* Bottom Bar */}
      <div>
        <div className="container mx-auto px-6 lg:px-14 py-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Copyright - Left */}
            <div className="text-sm text-gray-600 order-2 lg:order-1 flex items-center gap-2">
              <span>{data.result.info_footer_text}</span>
              <Image
                src="/assets/images/footerIcon.webp"
                alt="Footer Icon"
                width={80}
                height={40}
                unoptimized={true}
              />
            </div>
            {/* Social Media Icons - Center */}
            <div className="flex items-center gap-3 order-3 lg:order-2">
              <a
                href="#"
                className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-[#c6a251] hover:text-white transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-[#c6a251] hover:text-white transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-[#c6a251] hover:text-white transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-[#c6a251] hover:text-white transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <ScrollToTop />
    </footer>
  );
};

export default Footer;
