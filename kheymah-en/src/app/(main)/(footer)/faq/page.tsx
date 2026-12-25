"use client";

import { fetchAbout, fetchSettings } from "@/libs/api/dataFetcher";
import { ApiResponseAbout } from "@/types/aboutUsTypes";
import { ApiResponseSetting } from "@/types/headerTypes";
import Image from "next/image";
import { useEffect, useState } from "react";

const ContactUs = () => {
  const [dataAbout, setDataAbout] = useState<ApiResponseAbout>();
  const [settingAbout, setSettingAbout] = useState<ApiResponseSetting>();
  const [activeItems, setActiveItems] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [about, setting] = await Promise.all([
          fetchAbout(),
          fetchSettings(),
        ]);
        setDataAbout(about);
        setSettingAbout(setting);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  const toggleItem = (index: number) => {
    setActiveItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  console.log(dataAbout);

  return (
    <section className="bg-gray-50 min-h-screen py-12" dir="ltr">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Image
          alt={"icon"}
          src={"/assets/images/product-row.png"}
          className="mx-auto w-full max-w-md my-4"
          priority
          width={100}
          height={100}
        />
        <div className="flex flex-col items-center -mt-20">
          <Image
            className="rotate-90 hidden md:block"
            alt="headImg"
            src={"/assets/images/product-gol.png"}
            width={170}
            height={100}
            unoptimized={true}
          />
          <Image
            className="rotate-90 block md:hidden"
            alt="headImg"
            src={"/assets/images/product-gol.png"}
            width={120}
            height={80}
            unoptimized={true}
          />
          <h2 className="relative md:-top-14 -top-13 categoryImageBg-2 h-16 md:h-auto text-lg md:text-xl font-medium text-cyan-600 text-center">
            <div className="absolute md:-top-16 -top-12 left-[50%] -translate-x-[50%] md:p-3 p-2 rounded-full bg-gray-50">
              <svg
                width="40"
                height="40"
                viewBox="0 0 84 92"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M41.9997 0.333374C65.0122 0.333374 83.6663 18.9875 83.6663 42C83.6663 65.0125 65.0122 83.6667 41.9997 83.6667C18.9872 83.6667 0.333008 65.0125 0.333008 42C0.333008 18.9875 18.9872 0.333374 41.9997 0.333374ZM41.9997 8.66671C33.1591 8.66671 24.6807 12.1786 18.4294 18.4298C12.1782 24.681 8.66634 33.1595 8.66634 42C8.66634 50.8406 12.1782 59.3191 18.4294 65.5703C24.6807 71.8215 33.1591 75.3334 41.9997 75.3334C50.8402 75.3334 59.3187 71.8215 65.5699 65.5703C71.8211 59.3191 75.333 50.8406 75.333 42C75.333 33.1595 71.8211 24.681 65.5699 18.4298C59.3187 12.1786 50.8402 8.66671 41.9997 8.66671ZM41.9997 58.6667C43.1047 58.6667 44.1645 59.1057 44.9459 59.8871C45.7274 60.6685 46.1663 61.7283 46.1663 62.8334C46.1663 63.9384 45.7274 64.9983 44.9459 65.7797C44.1645 66.5611 43.1047 67 41.9997 67C40.8946 67 39.8348 66.5611 39.0534 65.7797C38.272 64.9983 37.833 63.9384 37.833 62.8334C37.833 61.7283 38.272 60.6685 39.0534 59.8871C39.8348 59.1057 40.8946 58.6667 41.9997 58.6667ZM41.9997 19.0834C45.5092 19.0835 48.9091 20.3057 51.6154 22.54C54.3218 24.7744 56.1656 27.8814 56.8301 31.3274C57.4947 34.7735 56.9385 38.3433 55.2571 41.4238C53.5757 44.5043 50.8741 46.9032 47.6163 48.2084C47.1338 48.3858 46.6989 48.6724 46.3455 49.0459C46.1622 49.2542 46.133 49.5209 46.1372 49.7959L46.1663 50.3334C46.1652 51.3954 45.7585 52.4168 45.0295 53.1891C44.3004 53.9613 43.304 54.426 42.2439 54.4883C41.1837 54.5505 40.1398 54.2056 39.3254 53.5239C38.511 52.8423 37.9876 51.8754 37.8622 50.8209L37.833 50.3334V49.2917C37.833 44.4875 41.708 41.6042 44.5163 40.475C45.6593 40.0186 46.6564 39.2595 47.4004 38.2791C48.1445 37.2988 48.6075 36.1343 48.7397 34.9107C48.8718 33.6871 48.6682 32.4506 48.1506 31.334C47.633 30.2173 46.8211 29.2628 45.8019 28.5729C44.7828 27.8829 43.5949 27.4836 42.3659 27.4178C41.137 27.352 39.9133 27.6223 38.8263 28.1995C37.7393 28.7767 36.8301 29.6391 36.1963 30.6941C35.5625 31.7491 35.228 32.9568 35.2288 34.1875C35.2288 35.2926 34.7899 36.3524 34.0084 37.1338C33.2271 37.9152 32.1672 38.3542 31.0622 38.3542C29.9571 38.3542 28.8973 37.9152 28.1159 37.1338C27.3345 36.3524 26.8955 35.2926 26.8955 34.1875C26.8955 30.1817 28.4868 26.3399 31.3194 23.5073C34.152 20.6747 37.9938 19.0834 41.9997 19.0834Z"
                  fill="#0092B8"
                />
              </svg>
            </div>
            Frequently Asked Questions
          </h2>
          <div className="relative md:-top-16 -top-20 -mt-10">
            <Image
              width={80}
              height={70}
              className=""
              src={"/assets/images/faq-b.png"}
              alt="Bottom Title"
              unoptimized={true}
            />
          </div>
        </div>
        <div className="max-w-3xl mx-auto space-y-4 md:mt-0 -mt-4">
          {dataAbout?.faqs?.map((faq, index) => (
            <div
              key={index}
              className="rounded-xl overflow-hidden shadow-sm faq-card transition-all duration-300 hover:shadow-md"
            >
              <button
                onClick={() => toggleItem(index)}
                className={`w-full flex justify-between items-center md:p-4 p-3 text-left focus:outline-none transition-colors duration-200 ${
                  activeItems[index] ? "bg-cyan-50" : "bg-white"
                }`}
              >
                <h3 className=" font-semibold text-[#454545] flex-1">
                  {faq.question}
                </h3>
                <span
                  className={`mr-3 transform transition-transform duration-300 ${
                    activeItems[index] ? "rotate-180" : ""
                  }`}
                >
                  <svg
                    className="w-5 h-5 text-cyan-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </button>

              <div
                className={`transition-all duration-300 overflow-hidden ${
                  activeItems[index] ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="p-3 text-gray-600 bg-white">
                  <p className="leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
          <Image
            alt={"icon"}
            src={"/assets/images/product-row.png"}
            className="mx-auto w-full max-w-md my-20"
            priority
            width={100}
            height={100}
          />
          <div className="rounded-xl overflow-hidden shadow-sm faq-card transition-all duration-300 hover:shadow-md">
            <button
              className={`w-full justify-between items-center p-4 text-left focus:outline-none transition-colors duration-200 flex md:flex-row flex-col`}
            >
              <h3 className=" font-semibold text-[#454545] flex-1 text-left">
                If your question is not listed, please contact us.
              </h3>
              <a
                href={`tel:${settingAbout?.result.info_tel}`}
                className="flex flex-row cursor-pointer items-center font-semibold text-justify"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 70 70"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M40.344 48.3233C40.9464 48.6 41.625 48.6632 42.2681 48.5025C42.9112 48.3419 43.4804 47.967 43.8819 47.4396L44.9173 46.0833C45.4607 45.3588 46.1652 44.7708 46.9752 44.3658C47.7852 43.9608 48.6784 43.75 49.584 43.75H58.334C59.8811 43.75 61.3648 44.3646 62.4588 45.4585C63.5527 46.5525 64.1673 48.0362 64.1673 49.5833V58.3333C64.1673 59.8804 63.5527 61.3641 62.4588 62.4581C61.3648 63.5521 59.8811 64.1666 58.334 64.1666C44.4101 64.1666 31.0565 58.6354 21.2109 48.7898C11.3652 38.9441 5.83398 25.5905 5.83398 11.6666C5.83398 10.1195 6.44857 8.63582 7.54253 7.54186C8.63649 6.44789 10.1202 5.83331 11.6673 5.83331H20.4173C21.9644 5.83331 23.4481 6.44789 24.5421 7.54186C25.6361 8.63582 26.2506 10.1195 26.2506 11.6666V20.4166C26.2506 21.3222 26.0398 22.2154 25.6348 23.0254C25.2298 23.8354 24.6418 24.54 23.9173 25.0833L22.5523 26.1071C22.0169 26.5159 21.6395 27.0975 21.4842 27.7531C21.329 28.4086 21.4054 29.0977 21.7007 29.7033C25.6868 37.7996 32.2427 44.3473 40.344 48.3233Z"
                    stroke="#0092B8"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="mx-1 text-gray-600">
                  {settingAbout?.result.info_tel.slice(0, 3)}
                </span>
                <span className="text-[#0092B8]">
                  {settingAbout?.result.info_tel.slice(3, 11)}
                </span>
              </a>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
