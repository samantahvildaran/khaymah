"use client";

import Image from "next/image";
import { CustomerReview } from "@/types/aboutUsTypes";
import { FreeMode, Keyboard, Mousewheel, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

interface CommentsProps {
  reviews: CustomerReview[];
}

export default function Comments({ reviews = [] }: CommentsProps) {
  return (
    <section
      aria-labelledby="customer-reviews-heading"
      className="lg:px-8 py-12 mt-12"
      dir="rtl"
    >
      <div className="bg-[url('/assets/images/bg12.jpg')] lg:h-48 h-72 rounded-2xl sm:p-8 p-4 py-8 flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2 text-justify">
          <h2 className="text-xl text-[#68a49c] font-bold pb-4">
            آراء عملائنا
          </h2>
          <p className="text-gray-300 sm:text-base text-sm">
            تجربة عملائنا في التعاون معنا هي أفضل دليل على التزامنا وخبرتنا
            وجودة خدماتنا. نحن نؤمن بأن رضاكم هو أكبر استثمار لنا، وأن آراءكم
            القيّمة تساعدنا على التحسن يومًا بعد يوم.
          </p>
        </div>

        <div className="lg:w-1/2 w-full lg:-mt-24 sm:mt-0 -mt-5">
          {reviews.length > 0 ? (
            <Swiper
              cssMode={true}
              navigation={true}
              mousewheel={true}
              keyboard={true}
              centeredSlides={true}
              spaceBetween={30}
              loop={true}
              modules={[Navigation, Mousewheel, Keyboard, FreeMode]}
              className="rounded-3xl"
            >
              {reviews.map((review) => (
                <SwiperSlide key={review.id} className="rounded-2xl">
                  <div className="bg-white rounded-2xl overflow-hidden shadow-inner p-3 border border-gray-200">
                    <div className="flex items-start gap-4 p-4 bg-gray-200 rounded-2xl">
                      <div className="relative h-16 w-16 rounded-full overflow-hidden">
                        <Image
                          src={review.image}
                          alt={`صورة ${review.name}`}
                          fill
                          className="object-cover"
                          unoptimized={true}
                        />
                      </div>
                      <div>
                        <h3 className="text-gray-700 font-medium text-sm">
                          {review.name}
                        </h3>
                        <p className="text-gray-400 text-sm">
                          {review.short_description}
                        </p>
                      </div>
                    </div>
                    <p className="p-6 text-gray-600 text-sm leading-6">
                      {review.description}
                    </p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="text-center py-8 text-gray-400">
              لا توجد آراء للعرض
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
