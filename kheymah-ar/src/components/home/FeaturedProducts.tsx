"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper/types";
import Image from "next/image";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import "swiper/css";
import "swiper/css/navigation";
import { useEffect, useState } from "react";
import LoadingSpinner from "../ui/laoding";
import ProductCard from "../common/ProductCard";
import { Product } from "@/types/product";

interface FeaturedProductsProps {
  products: Product[];
  categorySlug: string;
  sideImage: string;
  sideImageAlt: string;
  reverseLayout?: boolean;
  title?: string;
}

export default function FeaturedProducts({
  products,
  categorySlug,
  sideImage,
  sideImageAlt,
  reverseLayout = false,
  title = "المنتجات المميزة",
}: FeaturedProductsProps) {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (products) {
      const filtered = products.filter(
        (product) => product.category.slug === categorySlug,
      );
      setFilteredProducts(filtered);
      setLoading(false);
    }
  }, [products, categorySlug]);

  const handlePrev = () => swiperInstance?.slidePrev();
  const handleNext = () => swiperInstance?.slideNext();

  if (loading) {
    return (
      <section className="w-full py-8" dir="rtl">
        <LoadingSpinner />
      </section>
    );
  }

  if (!filteredProducts.length) {
    return null;
  }

  return (
    <section
      aria-labelledby={`featured-products-${categorySlug}`}
      className="w-full py-8"
      dir="rtl"
    >
      <div
        className={`container mx-auto flex flex-col md:flex-row items-center justify-center ${
          reverseLayout ? "md:flex-row-reverse" : ""
        }`}
      >
        <div className="w-full md:w-1/4 h-[455px] relative">
          <Image
            src={sideImage}
            alt={sideImageAlt}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 25vw"
            unoptimized={true}
          />
        </div>

        <div className="w-full md:w-3/4">
          {title && (
            <h2
              id={`featured-products-${categorySlug}`}
              className="text-xl font-bold text-[#68a49c] mb-6 text-center md:text-right"
            >
              {title}
            </h2>
          )}

          <div className="relative md:px-5">
            <Swiper
              modules={[Navigation, Autoplay]}
              slidesPerView={1}
              spaceBetween={10}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              navigation={{
                prevEl: `.prev-button-${categorySlug}`,
                nextEl: `.next-button-${categorySlug}`,
              }}
              breakpoints={{
                422: { slidesPerView: 2 },
                992: { slidesPerView: 3 },
                1124: { slidesPerView: 4 },
              }}
              onSwiper={setSwiperInstance}
              className="px-8"
            >
              {filteredProducts.map((product, index) => (
                <SwiperSlide key={`${product.id}${index}`} className="py-4">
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

            <button
              onClick={handlePrev}
              aria-label="المنتجات السابقة"
              className={`prev-button-${categorySlug} absolute md:-right-3 right-1 top-1/2 z-10 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12`}
            >
              <div className="relative w-full h-full">
                <Image
                  src="/assets/images/arrow.png"
                  alt="السابق"
                  fill
                  className="object-contain rotate-180"
                  sizes="(max-width: 768px) 32px, 48px"
                />
                <IoIosArrowForward className="absolute inset-0 w-4 h-4 md:w-6 md:h-6 m-auto text-white" />
              </div>
            </button>

            <button
              onClick={handleNext}
              aria-label="المنتجات التالية"
              className={`next-button-${categorySlug} absolute md:-left-3 left-1 top-1/2 z-10 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12`}
            >
              <div className="relative w-full h-full">
                <Image
                  src="/assets/images/arrow.png"
                  alt="التالي"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 32px, 48px"
                />
                <IoIosArrowBack className="absolute inset-0 w-4 h-4 md:w-6 md:h-6 m-auto text-white" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
