"use client";
import AdviceForm from "@/components/preImplementationAdvice/AdviceForm";
import { fetchSettings } from "@/libs/api/dataFetcher";
import { ApiResponseSetting } from "@/types/headerTypes";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const PreImplementationAdvice = () => {
  const [settingAbout, setSettingAbout] = useState<ApiResponseSetting>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [setting] = await Promise.all([fetchSettings()]);
        setSettingAbout(setting);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);
  return (
    <section className="bg-gray-50 min-h-screen py-12" dir="ltr">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav>
          <ul className="flex items-center gap-0.5 text-gray-400 text-sm mt-2">
            <li>
              <Link href={"/#"}>Shopping Guide</Link>
            </li>
            <li>/</li>
            <li>
              <Link href={`#`}>Pre-Implementation Advice</Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col items-center md:mt-20 mt-10">
          <h2 className="relative md:-top-4 -top-3 categoryImageBg-2 h-16 md:h-auto text-lg md:text-xl font-medium text-cyan-600 text-center">
            Pre-Implementation Advice
          </h2>
          <div className="relative md:-top-6 -top-10 -mt-10">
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
        <div className="grid lg:grid-cols-5 gap-6 grid-cols-1 mt-10">
          <div className="lg:col-span-3">
            <AdviceForm />
          </div>
          <div className="lg:col-span-2 pl-5">
            <Image
              width={400}
              height={600}
              className=" object-contain"
              src={"/assets/images/pre-implementation-advice.png"}
              alt="Bottom Title"
              unoptimized={true}
            />
          </div>
        </div>
        <div className="max-w-3xl mx-auto space-y-4 mt-12">
          <div className="rounded-xl overflow-hidden shadow bg-white transition-all duration-300 hover:shadow-md">
            <button
              className={`w-full justify-between items-center p-4 text-left focus:outline-none transition-colors duration-200 flex md:flex-row flex-col`}
            >
              <h3 className=" font-semibold text-[#454545] flex-1">
                Contact Us
              </h3>
              <a
                href={`tel:${settingAbout?.result.info_tel}`}
                className="flex flex-row cursor-pointer items-center font-semibold text-justify text-sm"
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

export default PreImplementationAdvice;
