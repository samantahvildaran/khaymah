"use client";

import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import { useMemo } from "react";
import { Client } from "@/types/aboutUsTypes";
import TitleSection from "../common/TitleSection";

import "swiper/css";

interface BrandSwiperProps {
  items: Client[];
  reverse?: boolean;
}

const BrandSwiper = ({ items, reverse = false }: BrandSwiperProps) => {
  return (
    <div className="overflow-hidden">
      <Swiper
        modules={[Autoplay]}
        dir={reverse ? "rtl" : "ltr"}
        slidesPerView="auto"
        spaceBetween={20}
        allowTouchMove={false}
        loop={true}
        centeredSlides={false}
        speed={7000}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          320: {
            spaceBetween: 10,
          },
          640: {
            spaceBetween: 15,
          },
          1024: {
            spaceBetween: 20,
          },
        }}
        className="marquee-swiper !overflow-visible"
      >
        {items.map((item, index) => (
          <SwiperSlide
            key={`${item.id}-${index}`}
            className="!w-auto select-none flex-shrink-0"
          >
            <div className="relative h-14 w-24 px-4 flex items-center justify-center rounded-lg transition-shadow">
              <Image
                src={item.logo}
                alt={item.name ? `شعار ${item.name}` : "شعار العميل"}
                width={160}
                height={80}
                className="object-contain max-h-[60px]"
                loading="lazy"
                quality={80}
                unoptimized={true}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

interface CooperationBrandProps {
  clients: Client[];
  title?: string;
}

export default function CooperationBrand({
  clients = [],
  title = "عملاؤنا",
}: CooperationBrandProps) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const trulyDuplicatedClients = useMemo(() => {
    if (!clients.length) return [];
    return Array(50).fill(clients).flat();
  }, [clients]);

  const half = useMemo(() => Math.ceil(clients.length / 2), [clients]);
  const firstHalfBase = useMemo(() => clients.slice(0, half), [clients, half]);
  const secondHalfBase = useMemo(() => clients.slice(half), [clients, half]);

  const repeatedFirstHalf = useMemo(() => {
    if (!firstHalfBase.length) return [];
    return Array(50).fill(firstHalfBase).flat();
  }, [firstHalfBase]);

  const repeatedSecondHalf = useMemo(() => {
    if (!secondHalfBase.length) return [];
    return Array(50).fill(secondHalfBase).flat();
  }, [secondHalfBase]);

  if (!clients.length) return null;

  return (
    <section
      aria-labelledby="our-clients-heading"
      className="py-12 bg-gray-50"
      dir="rtl"
    >
      <div className="container mx-auto px-4">
        <TitleSection title={title} />

        <div className="w-full py-6 flex flex-col gap-8">
          <BrandSwiper items={repeatedFirstHalf} />
          <BrandSwiper items={repeatedSecondHalf} reverse />
        </div>
      </div>
    </section>
  );
}
