/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

interface SliderItem {
  id: number;
  title: string;
  image: string;
  description?: string;
  link?: string;
}

export default function MainBanner({
  serverSlides = [],
}: {
  serverSlides?: SliderItem[];
}) {
  const swiperRef = useRef<any>(null);

  if (!serverSlides || serverSlides.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Product slideshow"
      className="flex flex-row items-center justify-center bg-gradient-to-b from-gray-200 to-gray-50 py-6 w-full md:px-0 px-4"
    >
      {/* Side Banner - Right */}
      <div className="hidden md:block relative">
        <Image
          src="/assets/images/sidebanner.png"
          alt="Side banner"
          width={200}
          height={500}
          className="object-contain scale-75 transform origin-right"
          priority
          sizes="200px"
        />
      </div>

      {/* Main Slider */}
      <div className="w-full md:w-10/12 h-fit relative mx-4">
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect="fade"
          speed={1000}
          slidesPerView={1}
          spaceBetween={0}
          navigation
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet bg-gray-300",
            bulletActiveClass:
              "swiper-pagination-bullet-active !bg-primary-500",
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop
          className="h-full rounded-lg overflow-hidden shadow-lg"
          onInit={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {serverSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative w-full h-[300px] md:h-[500px]">
                <Image
                  src={slide.image}
                  alt={slide.title || "Product slide"}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 1200px"
                  quality={85}
                  unoptimized={true}
                />
                {slide.title && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
                    <h2 className="text-xl md:text-2xl font-bold">
                      {slide.title}
                    </h2>
                  </div>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Side Banner - Left */}
      <div className="hidden md:block relative">
        <Image
          src="/assets/images/sidebanner.png"
          alt="Side banner"
          width={200}
          height={500}
          className="object-contain scale-75 transform origin-left"
          priority
          sizes="200px"
        />
      </div>

      {/* Swiper Styles */}
      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          background-color: white;
          border-radius: 9999px;
          width: 40px;
          height: 40px;
          color: black;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }
        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          background-color: #f5f5f5;
          transform: scale(1.1);
        }
        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-size: 18px;
          font-weight: bold;
        }
        .swiper {
          height: 100%;
        }
        .swiper-pagination {
          bottom: 20px !important;
        }
      `}</style>
    </section>
  );
}
