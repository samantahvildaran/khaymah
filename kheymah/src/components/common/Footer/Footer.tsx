// "use client";
// import React from "react";
// import Image from "next/image";
// import { FooterProps } from "@/types/footerTypes";
// import ScrollToTop from "./ScrollToTop";
// import Link from "next/link";

// const Footer: React.FC<FooterProps> = ({
//   initialSettings,
//   initialLinks,
//   initialAbout,
// }) => {
//   const data = initialSettings;
//   const linkData = initialLinks;
//   const aboutData = initialAbout;

//   if (!data || !linkData || !aboutData) {
//     return <div className="p-4 text-gray-500 text-center">No data</div>;
//   }
//   console.log(data);
//   console.log(linkData);
//   console.log(aboutData);

//   return (
//     <footer className="text-center footer-grad lg:text-start">
//       <div className="flex items-center justify-center p-6 bg-[#c6a251] lg:justify-between">
//         <div className="me-12 hidden lg:block flex-col">
//           <p className="text-lg font-bold">آماده خدمت رسانی به شما عزیزان</p>
//           <p className="text-xs font-medium pt-1.5">
//             با واحد فروش ما در ارتباط باشید
//           </p>
//         </div>

//         <div className="flex justify-center text-white">
//           <div className="text-end font-bold text-lg">
//             <a
//               href={`tel:${data.result.info_tel}`}
//               className="flex flex-row-reverse cursor-pointer items-center font-semibold text-justify"
//             >
//               <span className="mx-1">{data.result.info_tel.slice(0, 3)}</span>-
//               <span className="text-black">
//                 {data.result.info_tel.slice(3, 11)}
//               </span>
//             </a>
//             <p className="text-sm">هفت روز هفته به صورت 24 ساعته</p>
//           </div>
//           <a
//             href={`tel:${data.result.info_tel}`}
//             className="mx-4 pt-3 [&>svg]:h-7 [&>svg]:w-7"
//             aria-label="تماس با ما"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 24 24"
//               fill="currentColor"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
//                 clipRule="evenodd"
//               />
//             </svg>
//           </a>
//         </div>
//       </div>

//       <div className="lg:mx-14 mx-5 py-10 text-center md:text-start">
//         <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 text-black">
//           <div className="lg:col-span-2 bg-[#68a49c] p-5 rounded-4xl text-sm order-1 lg:order-none">
//             <h6 className="mb-4 flex items-center justify-center font-semibold uppercase md:justify-start">
//               <span className="me-3 [&>svg]:h-4 [&>svg]:w-4">
//                 <Image
//                   className=""
//                   alt="Site Icon"
//                   src={data.result.info_icon}
//                   width={61}
//                   height={61}
//                   unoptimized={true}
//                 />
//               </span>
//               {data.result.site_name}
//             </h6>
//             <p className="text-justify leading-7">
//               {aboutData.about.short_description}
//             </p>
//           </div>

//           <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:col-span-3 order-2">
//             <div className="">
//               <h6 className="mb-4 flex justify-center gap-1 font-semibold uppercase md:justify-start lg:border-s-4 border-cyan-600 ps-3">
//                 راهنمای <span className={`text-[#ba8819]`}>مشتریان</span>
//               </h6>
//               {linkData.result
//                 .filter((item) => item.link_group_id === "1")
//                 .map((item) => (
//                   <p
//                     key={item.id}
//                     className="text-[13px] font-[revert] mb-4 transition-all duration-300 transform hover:-translate-x-2 hover:text-[#ba8819]"
//                   >
//                     <Link href={item.link}>{item.title}</Link>
//                   </p>
//                 ))}
//             </div>

//             <div>
//               <h6 className="mb-4 flex justify-center gap-1 font-bold uppercase md:justify-start lg:border-s-4 border-cyan-600 ps-3">
//                 لینک های <span className={`text-[#ba8819]`}>سریع</span>
//               </h6>
//               {linkData.result
//                 .filter(
//                   (item) =>
//                     item.link_group_id === "2" || item.link_group_id === "3",
//                 )
//                 .map((item) => (
//                   <p
//                     key={item.id}
//                     className="text-[13px] mb-4 transition-all duration-300 transform hover:-translate-x-2 hover:text-[#ba8819]"
//                   >
//                     <Link href={item.link}>{item.title}</Link>
//                   </p>
//                 ))}
//             </div>

//             <div>
//               <h6 className="mb-4 flex justify-center gap-1 font-bold uppercase md:justify-start lg:border-s-4 border-cyan-600 ps-3">
//                 راهنمای <span className={`text-[#ba8819]`}>خرید</span>
//               </h6>
//               {linkData.result
//                 .filter((item) => item.link_group_id === "3")
//                 .map((item) => (
//                   <p
//                     key={item.id}
//                     className="text-[13px] mb-4 transition-all duration-300 transform hover:-translate-x-2 hover:text-[#ba8819]"
//                   >
//                     <Link href={item.link}>{item.title}</Link>
//                   </p>
//                 ))}
//             </div>

//             <div className="">
//               <h6 className="mb-4 flex justify-center gap-1 font-bold uppercase md:justify-start lg:border-s-4 border-cyan-600 ps-3">
//                 مرکز تماس <span className={`text-[#ba8819]`}>مشتریان</span>
//               </h6>
//               <p className="mb-4 text-[13px] flex items-center justify-center md:justify-start transition-all duration-300 transform hover:-translate-x-2 hover:text-[#ba8819]">
//                 {/* <span className="me-3 [&>svg]:h-5 [&>svg]:w-5">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     viewBox="0 0 24 24"
//                     fill="currentColor"
//                   >
//                     <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
//                     <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
//                   </svg>
//                 </span> */}
//                 آدرس: {data.result.info_address}
//               </p>
//               <p className="mb-4 text-[13px] flex items-center justify-center md:justify-start transition-all duration-300 transform hover:-translate-x-2 hover:text-[#ba8819]">
//                 شماره تماس: {data.result.info_tel}
//               </p>
//               <p className="mb-4 text-[13px] flex items-center justify-center md:justify-start transition-all duration-300 transform hover:-translate-x-2 hover:text-[#ba8819]">
//                 فکس: {data.result.info_fax}
//               </p>
//               <p className="mb-4 text-[13px] flex items-center justify-center md:justify-start transition-all duration-300 transform hover:-translate-x-2 hover:text-[#ba8819]">
//                 کد پستی: {data.result.info_postal_code}
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="p-6 h-[fit] md:h-[82px] flex flex-col lg:flex-row w-full items-center justify-between bg-[#cca95a] rounded-2xl mt-5">
//           <div className="flex items-center justify-center pe-5 lg:pb-0 pb-5">
//             <Image
//               className="hidden h-fit"
//               alt="Site Logo"
//               src={data.result.info_logo}
//               width={100}
//               height={100}
//               unoptimized={true}
//             />
//             <h3 className="ps-2 text-lg font-bold">دانلود اپلیکیشن</h3>
//           </div>
//           <div className="flex lg:flex-row flex-wrap w-fit gap-4 text-base font-medium justify-items-center items-center justify-center">
//             <div className="flex bg-[#ba8819] h-[52px] text-sm text-[12px] font-[450] md:w-fit w-[80%] rounded-xl py-2 px-4 justify-center items-center cursor-pointer">
//               <p className="w-20 me-11 leading-5">دانلود از بازار</p>
//               <img
//                 alt="download app"
//                 className="h-[51px]"
//                 src="/assets/images/cfbz.png"
//               />
//             </div>
//             <div className="flex   w-[80%] md:w-fit h-[52px] text-[12px] font-[450] bg-[#ba8819] rounded-xl py-2 px-4 justify-center items-center cursor-pointer">
//               <p className=" me-11 leading-5"> وب اپلیکیشن پیشرو </p>
//               <img
//                 alt="download app"
//                 className="w-12"
//                 src="/assets/images/pwwa.png"
//               />
//             </div>
//             <div className="flex w-[80%] md:w-fit h-[52px] text-[12px] font-[450]"></div>
//           </div>
//         </div>
//       </div>
//       <div className="px-4 flex justify-center items-center w-full border-t border-gray-400 py-4">
//         <div className="p-6 text-center font-[400] flex flex-col items-center justify-center">
//           <p className="font-semibold text-white">
//             {data.result.info_footer_text}
//           </p>
//           <Image
//             className="mt-2"
//             src="/assets/images/footerIcon.webp"
//             alt="Footer Icon"
//             width={100}
//             height={50}
//             unoptimized={true}
//           />
//         </div>
//         <ScrollToTop />
//       </div>
//     </footer>
//   );
// };

// export default Footer;
"use client";
import React from "react";
import Image from "next/image";
import { FooterProps } from "@/types/footerTypes";
import ScrollToTop from "./ScrollToTop";
import Link from "next/link";
import { FiPhoneIncoming } from "react-icons/fi";
import { usePathname } from "next/navigation"; // اضافه شدن usePathname

const Footer: React.FC<FooterProps> = ({
  initialSettings,
  initialLinks,
  initialAbout,
}) => {
  const data = initialSettings;
  const linkData = initialLinks;
  const aboutData = initialAbout;

  // دریافت مسیر فعلی برای تشخیص لینک فعال
  const pathname = usePathname();

  if (!data || !linkData || !aboutData) {
    return <div className="p-4 text-gray-500 text-center">No data</div>;
  }

  return (
    <footer className="bg-[#fafafa] text-gray-700">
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
              <span>هفت روز هفته به صورت 24 ساعته</span>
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
          <div className="lg:col-span-5 order-1 text-right">
            {/* Description */}
            <p className="text-justify leading-8 text-gray-600 text-sm mb-8">
              {aboutData.about.short_description}
            </p>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-7 order-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* دسترسی های سریع */}
              <div className="text-right">
                <h6 className="mb-6 font-bold text-gray-800 text-base text-center">
                  لینک های <span className="text-[#ba8819]">سریع</span>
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

              {/* راهنمای مشتریان */}
              <div className="text-right">
                <h6 className="mb-6 font-bold text-gray-800 text-base text-center">
                  راهنمای <span className="text-[#ba8819]">مشتریان</span>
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

              {/* راهنمای خرید */}
              <div className="text-right">
                <h6 className="mb-6 font-bold text-gray-800 text-base text-center">
                  راهنمای <span className="text-[#ba8819]">خرید</span>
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
                  نشانی:
                </span>
                <span className="text-gray-600 text-right">
                  {data.result.info_address}
                </span>
              </div>
              <div className="flex items-center justify-start gap-2">
                <span className="font-bold text-gray-800">تلفن پشتیبانی:</span>

                <a
                  href={`tel:${data.result.info_tel}`}
                  className="text-gray-600 hover:text-[#c6a251] transition-colors"
                >
                  {data.result.info_tel}
                </a>
              </div>
              <div className="flex items-center justify-start gap-2">
                <span className="font-bold text-gray-800">ایمیل:</span>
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
                  مجوز های فروشگاه
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                    <Image
                      src="/assets/images/enamad.png"
                      alt="نماد اعتماد الکترونیکی"
                      width={45}
                      height={45}
                      unoptimized={true}
                    />
                  </div>
                  <div className="w-16 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                    <Image
                      src="/assets/images/samandehi.png"
                      alt="ساماندهی"
                      width={45}
                      height={45}
                      unoptimized={true}
                    />
                  </div>
                  <div className="w-16 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                    <Image
                      src="/assets/images/kasbokar.png"
                      alt="کسب و کار"
                      width={45}
                      height={45}
                      unoptimized={true}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="bg-[#c6a251] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#ba8819] transition-colors">
                  عضویت
                </button>
                <input
                  type="text"
                  placeholder="ایمیل یا شماره همراه ..."
                  className="border border-gray-300 rounded-full px-6 py-3 w-64 text-right text-sm focus:outline-none focus:border-[#c6a251] bg-white"
                  dir="rtl"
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
                // بررسی اینکه آیا آدرس فعلی با لینک ایتم برابر است یا خیر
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