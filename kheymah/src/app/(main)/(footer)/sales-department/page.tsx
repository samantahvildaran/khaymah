"use client";

import { fetchSettings } from "@/libs/api/dataFetcher";
import { ApiResponseSetting } from "@/types/headerTypes";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const HeadItem = ({ title, value }: { title: string; value: string }) => {
  return (
    <div className="flex items-center justify-center gap-4">
      <svg
        width="33"
        height="33"
        viewBox="0 0 50 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M32.367 23.5271C31.9764 23.9178 31.757 24.4476 31.757 25C31.757 25.5524 31.9764 26.0822 32.367 26.4729L37.317 31.425C37.7077 31.8156 38.2375 32.035 38.7899 32.035C39.3423 32.035 39.8722 31.8156 40.2628 31.425L45.2149 26.4729C45.6055 26.0822 45.8249 25.5524 45.8249 25C45.8249 24.4476 45.6055 23.9178 45.2149 23.5271L40.2628 18.575C39.8722 18.1844 39.3423 17.965 38.7899 17.965C38.2375 17.965 37.7077 18.1844 37.317 18.575L32.367 23.5271Z"
          stroke="black"
          stroke-width="4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M4.78575 23.5271C4.39519 23.9178 4.17578 24.4476 4.17578 25C4.17578 25.5524 4.39519 26.0822 4.78575 26.4729L9.73784 31.425C10.1285 31.8156 10.6583 32.035 11.2108 32.035C11.7632 32.035 12.293 31.8156 12.6837 31.425L17.6358 26.4729C18.0263 26.0822 18.2457 25.5524 18.2457 25C18.2457 24.4476 18.0263 23.9178 17.6358 23.5271L12.6837 18.575C12.293 18.1844 11.7632 17.965 11.2108 17.965C10.6583 17.965 10.1285 18.1844 9.73784 18.575L4.78575 23.5271Z"
          stroke="black"
          stroke-width="4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M18.5753 37.3167C18.3816 37.5102 18.228 37.7399 18.1231 37.9928C18.0183 38.2457 17.9643 38.5168 17.9643 38.7906C17.9643 39.0644 18.0183 39.3355 18.1231 39.5884C18.228 39.8413 18.3816 40.0711 18.5753 40.2646L23.5274 45.2146C23.9181 45.6052 24.4479 45.8246 25.0003 45.8246C25.5528 45.8246 26.0826 45.6052 26.4733 45.2146L31.4253 40.2646C31.619 40.0711 31.7727 39.8413 31.8775 39.5884C31.9824 39.3355 32.0364 39.0644 32.0364 38.7906C32.0364 38.5168 31.9824 38.2457 31.8775 37.9928C31.7727 37.7399 31.619 37.5102 31.4253 37.3167L26.4733 32.3667C26.0826 31.9761 25.5528 31.7567 25.0003 31.7567C24.4479 31.7567 23.9181 31.9761 23.5274 32.3667L18.5753 37.3167Z"
          stroke="black"
          stroke-width="4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M18.5753 9.7375C18.1848 10.1282 17.9654 10.658 17.9654 11.2104C17.9654 11.7628 18.1848 12.2927 18.5753 12.6833L23.5274 17.6333C23.9181 18.0239 24.4479 18.2433 25.0003 18.2433C25.5528 18.2433 26.0826 18.0239 26.4733 17.6333L31.4253 12.6833C31.8159 12.2927 32.0353 11.7628 32.0353 11.2104C32.0353 10.658 31.8159 10.1282 31.4253 9.7375L26.4733 4.78542C26.0826 4.39485 25.5528 4.17545 25.0003 4.17545C24.4479 4.17545 23.9181 4.39485 23.5274 4.78542L18.5753 9.7375Z"
          stroke="black"
          stroke-width="4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>

      <div className="flex flex-col">
        <span className="text-[#0EB48C] font-semibold text-lg">{title}</span>
        <span className="text-gray-600 font-semibold">{value}</span>
      </div>
    </div>
  );
};

const SaleDep = () => {
  // const [dataAbout, setDataAbout] = useState<ApiResponseAbout>();
  const [settingAbout, setSettingAbout] = useState<ApiResponseSetting>();
  // const [activeItems, setActiveItems] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [setting] = await Promise.all([
          // fetchAbout(),
          fetchSettings(),
        ]);
        // setDataAbout(about);
        setSettingAbout(setting);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <section className="bg-gray-200 text-gray-800 py-20">
      <div className=" mx-auto p-4 pb-0 relative pt-10 lg:pt-0 lg:px-32">
        <div
          className="absolute inset-0 bg-[url('/assets/images/sales-bg.png')] 
          bg-cover bg-center z-0"
        ></div>
        <div className="absolute inset-0 bg-[#20c299cc] z-10"></div>
        <div className="relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center relative -bottom-14 xl:-bottom-40">
            <div className="flex flex-col items-center">
              <h5 className="text-white lg:text-3xl font-bold">
                حاج اسد الله مریم آبادی
              </h5>
              <div className="border-b-2 border-[#0EF6B7] w-40 lg:mt-5 mt-2 lg:mb-12 mb-4"></div>
              <p className="text-xs text-white text-center leading-7 px-4 font-medium">
                حاج اسدالله مریم آبادی با بیش از ۵۰ سال تجربه در دوخت خیمه‌های
                عزای امام حسین (ع)، هنری را به ارث برده که نسل به نسل منتقل شده
                و همواره در خدمت فرهنگ عاشورایی است. خدمات او نه تنها شامل دوخت
                خیمه‌های زیبا و با کیفیت است، بلکه به حفظ و ترویج سنت‌های مذهبی
                و فرهنگی نیز کمک می‌کند. حاج اسدالله مریم آبادی با دقت و مهارت
                خاص خود، خیمه‌هایی را می‌دوزد که نماد عشق و ارادت به اهل بیت (ع)
                هستند و هر کدام از آن‌ها داستانی از وفاداری و تعهد به ارزش‌های
                اسلامی را روایت می‌کنند.
              </p>
              <div className="lg:mt-10 mt-5 flex flex-wrap justify-center gap-5">
                <Link
                  href="/aboutus"
                  className="flex text-sm items-center gap-1 bg-[#0A6A5E] hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition-colors duration-300"
                  aria-label="اطلاعات بیشتر درباره خیمه سرای مریم‌آبادی"
                >
                  بیشتر بدانید
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 30 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15 22.0592L6.25 14M6.25 14L15 5.9408M6.25 14H23.75"
                      stroke="white"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </Link>

                <Link
                  href={`tel:${settingAbout?.result?.info_tel}`}
                  className="flex text-sm items-center gap-1 bg-white hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition-colors duration-300"
                  aria-label="مشاهده محصولات خیمه سرای مریم‌آبادی"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M16 2V8M16 8H22M16 8L22 2M13.832 16.568C14.0385 16.6628 14.2712 16.6845 14.4917 16.6294C14.7122 16.5744 14.9073 16.4458 15.045 16.265L15.4 15.8C15.5863 15.5516 15.8279 15.35 16.1056 15.2111C16.3833 15.0723 16.6895 15 17 15H20C20.5304 15 21.0391 15.2107 21.4142 15.5858C21.7893 15.9609 22 16.4696 22 17V20C22 20.5304 21.7893 21.0391 21.4142 21.4142C21.0391 21.7893 20.5304 22 20 22C15.2261 22 10.6477 20.1036 7.27208 16.7279C3.89642 13.3523 2 8.7739 2 4C2 3.46957 2.21071 2.96086 2.58579 2.58579C2.96086 2.21071 3.46957 2 4 2H7C7.53043 2 8.03914 2.21071 8.41421 2.58579C8.78929 2.96086 9 3.46957 9 4V7C9 7.31049 8.92771 7.61672 8.78885 7.89443C8.65 8.17214 8.44839 8.41371 8.2 8.6L7.732 8.951C7.54842 9.09118 7.41902 9.29059 7.36579 9.51535C7.31256 9.74012 7.33878 9.97638 7.44 10.184C8.80668 12.9599 11.0544 15.2048 13.832 16.568Z"
                      stroke="black"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <span>پشتیبانی</span>
                  {settingAbout?.result?.info_tel}
                </Link>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <Image
                src={"/assets/images/sale-head.png"}
                alt={"kheymah"}
                className="object-contain relative -bottom-2"
                width={500}
                height={450}
                priority
                sizes="(max-width: 768px) 120vw, (max-width: 1200px) 50vw, 40vw"
                quality={90}
                unoptimized={true}
              />
            </div>
          </div>
          <div className="bg-white min-h-36 p-4 relative md:-bottom-20 -bottom-16 md:rounded-full rounded-2xl w-full grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4 md:gap-2">
            <HeadItem title="طراحی حرفه ای " value="پرداختی امن 100" />
            <HeadItem title="طراحی حرفه ای " value="پرداختی امن 100" />
            <HeadItem title="طراحی حرفه ای " value="پرداختی امن 100" />
            <HeadItem title="طراحی حرفه ای " value="پرداختی امن 100" />
          </div>
        </div>
      </div>
      <div className="relative w-full mb-6 overflow-hidden mt-40 max-w-7xl mx-auto">
        <Image
          width={70}
          height={70}
          alt={"icon"}
          src={"/assets/images/landing-half.png"}
          className="mx-auto absolute right-[50%] translate-x-[50%] z-10 -top-22 -rotate-90"
          priority
        />

        <Image
          width={70}
          height={70}
          alt={"icon"}
          src={"/assets/images/landing-half.png"}
          className="mx-auto absolute -rotate-180 md:right-8 -right-5 top-0"
          priority
        />
        <Image
          width={70}
          height={70}
          alt={"icon"}
          src={"/assets/images/landing-half.png"}
          className="mx-auto absolute  md:left-8 -left-5 top-0"
          priority
        />
        <div className="text-center mx-auto rounded-2xl p-4 relative bg-cus pt-12 p-line-h">
          {/* <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: landing?.content }}
          /> */}
          <p>
            حاج اسدالله مریم آبادی با بیش از ۵۰ سال تجربه در دوخت خیمه‌های عزای
            امام حسین (ع)، هنری را به ارث برده که نسل به نسل منتقل شده و همواره
            در خدمت فرهنگ عاشورایی است. خدمات او نه تنها شامل دوخت خیمه‌های زیبا
            و با کیفیت است
          </p>
        </div>
      </div>
      <div className=" mx-auto p-4 pb-0 relative pt-10 lg:pt-0 lg:px-32 lg:mt-40">
        <div className="absolute inset-0 bg-[url('/assets/images/sale-video-bg.png')] bg-cover bg-center z-0"></div>
        <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden lg:py-40">
          <video
            controls
            preload="metadata"
            className="w-full object-cover h-[320px] max-w-3xl mx-auto rounded-2xl"
            itemProp="contentUrl"
          >
            {/* <source src={landing?.video} type="video/mp4" /> */}
          </video>
        </div>
      </div>
    </section>
  );
};

export default SaleDep;
