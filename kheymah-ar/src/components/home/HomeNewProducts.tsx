"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";

import "swiper/css";
import "swiper/css/navigation";
import ProductCard from "../common/ProductCard";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

interface Product {
  id: number;
  title: string;
  sale_price: number;
  regular_price: number;
  slug: string;
  image: string;
}

interface HomeNewProductsProps {
  products: Product[];
}

export default function HomeNewProducts({ products }: HomeNewProductsProps) {
  if (!products.length) return null;

  return (
    <section
      aria-labelledby="new-products-heading"
      className="bg-white py-8 mb-8 shadow-2xl rounded-2xl"
      dir="rtl"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center mb-6">
          <h2
            id="new-products-heading"
            className="text-xl font-bold text-[#68a49c] mb-4 md:mb-0"
          >
            أحدث المنتجات
          </h2>

          <div className="hidden md:block relative w-1/2 h-3">
            <Image
              src="/assets/images/frametitle1.png"
              alt="زخرفة العنوان"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="relative">
          <div className="md:px-20">
            <Swiper
              modules={[Navigation, Autoplay]}
              slidesPerView={1}
              spaceBetween={10}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              navigation={{
                prevEl: ".prev-button",
                nextEl: ".next-button",
              }}
              breakpoints={{
                640: { slidesPerView: 3 },
                992: { slidesPerView: 4 },
                1124: { slidesPerView: 5 },
              }}
              className="px-10"
            >
              {products.map((product, index) => (
                <SwiperSlide key={`${product.id}${index}`}>
                  <ProductCard
                    title={product.title}
                    image={product.image}
                    price={product.sale_price}
                    regularPrice={product.regular_price}
                    slug={`/products/${product.slug}`}
                    discount={
                      product.regular_price && product.sale_price
                        ? Math.round(
                            ((product.regular_price - product.sale_price) /
                              product.regular_price) *
                              100,
                          )
                        : 0
                    }
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <button
            className="next-button absolute left-0 top-1/2 z-10 -translate-y-1/2 w-8 h-8 md:w-16 md:h-16"
            aria-label="المنتجات السابقة"
          >
            <div className="relative w-full h-full">
              <Image
                src="/assets/images/arrow.png"
                alt="السابق"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 32px, 64px"
              />
              <IoIosArrowBack className="absolute inset-0 w-6 h-6 m-auto text-white left-3" />
            </div>
          </button>

          <button
            className="prev-button absolute right-0 top-1/2 z-10 -translate-y-1/2 w-8 h-8 md:w-16 md:h-16"
            aria-label="المنتجات التالية"
          >
            <div className="relative w-full h-full">
              <Image
                src="/assets/images/arrow.png"
                alt="التالي"
                fill
                className="object-contain rotate-180"
                sizes="(max-width: 768px) 32px, 64px"
              />
              <IoIosArrowForward className="absolute inset-0 w-6 h-6 m-auto text-white right-3" />
            </div>
          </button>
        </div>

        <div className="text-center mt-6">
          <Link
            href="/products"
            className="inline-block px-4 text-sm py-2 bg-gray-400 text-white rounded hover:bg-gray-600 transition"
            aria-label="عرض جميع المنتجات"
          >
            عرض جميع المنتجات
          </Link>
        </div>
      </div>
    </section>
  );
}
