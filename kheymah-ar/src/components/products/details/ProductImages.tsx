/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { formatPrice } from "@/utils/format";

type ProductImagesProps = {
  mainImage: string;
  images: { id: number; image: string }[];
  price: number;
};

export default function ProductImages({
  mainImage,
  images,
  price,
}: ProductImagesProps) {
  const [currentImage, setCurrentImage] = useState(mainImage);
  const allImages = [{ id: 0, image: mainImage }, ...images];

  return (
    <div
      className="w-full md:w-1/2 lg:w-2/5 relative"
      aria-label="معرض صور المنتج"
      dir="rtl"
    >
      <div className="lg:pl-20">
        <div className="relative w-full shadow-lg mb-4 bg-gray-50">
          <div className="rounded-xl overflow-hidden aspect-square w-full">
            <Image
              src={currentImage}
              alt="الصورة الرئيسية للمنتج"
              className="object-contain hover:scale-105 transition-transform duration-300 cursor-zoom-in z-10 rounded-xl"
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
              quality={90}
              unoptimized={true}
            />
          </div>

          <Image
            width={152}
            height={190}
            alt="أيقونة"
            src={"/assets/images/product-gol.png"}
            className="mx-auto absolute top-[50%] -translate-y-[50%] -left-36 hidden lg:block z-0"
            priority
          />
        </div>

        <div className="px-2">
          <Swiper
            modules={[Navigation, Thumbs]}
            spaceBetween={10}
            slidesPerView={5}
            watchSlidesProgress
            breakpoints={{
              320: { slidesPerView: 4 },
              640: { slidesPerView: 5 },
              1024: { slidesPerView: 6 },
            }}
            className="!pb-2"
            navigation
          >
            {allImages.map((img) => (
              <SwiperSlide key={img.id} className="!w-auto">
                <button
                  onClick={() => setCurrentImage(img.image)}
                  aria-label={`عرض الصورة ${img.id + 1}`}
                  className={`block w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    currentImage === img.image
                      ? "border-primary-500"
                      : "border-transparent hover:border-gray-300"
                  }`}
                >
                  <div className="relative w-full h-full bg-gray-100">
                    <Image
                      src={img.image}
                      alt={`الصورة ${img.id + 1}`}
                      className="object-cover"
                      fill
                      sizes="64px"
                      quality={75}
                      unoptimized={true}
                    />
                  </div>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <Image
          alt="أيقونة"
          src={"/assets/images/product-row.png"}
          className="mx-auto w-full mt-4"
          priority
          width={100}
          height={100}
        />

        <div className="flex items-center justify-between mt-2 text-xl md:text-2xl text-gray-600">
          <span>سعر المنتج:</span>
          <span className="text-cyan-600 mr-2">{formatPrice(price)}</span>
        </div>
      </div>
    </div>
  );
}
