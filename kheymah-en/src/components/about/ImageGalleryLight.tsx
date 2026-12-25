"use client";

import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Keyboard, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import TitleSection from "../common/TitleSection";

type ImageType = {
  id: number | string;
  src: string;
  alt?: string;
};

type ImageGalleryProps = {
  images: ImageType[];
  thumbsPerView?: number;
  spaceBetween?: number;
};

export default function ImageGalleryLight({
  images = [],
  spaceBetween = 20,
}: ImageGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  function openModal(index: number) {
    setSelectedImage(index);
    setIsOpen(true);
    swiperInstance?.slideTo(index);
  }

  function closeModal() {
    setIsOpen(false);
  }

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="w-full px-4 md:px-8 xl:px-16" dir="ltr">
      <TitleSection title="Certificates and Honors" />

      {/* Thumbnail Swiper */}
      <div className="relative">
        <div className="md:px-20">
          <Swiper
            modules={[Navigation, Autoplay]}
            slidesPerView={2}
            breakpoints={{
              640: { slidesPerView: 2 },
              992: { slidesPerView: 4 },
              1124: { slidesPerView: 6 },
            }}
            navigation
            spaceBetween={spaceBetween}
            className="px-2"
          >
            {images.map((image, index) => (
              <SwiperSlide key={image.id}>
                <div
                  className="cursor-pointer overflow-hidden rounded-lg aspect-square mx-auto"
                  onClick={() => openModal(index)}
                  role="button"
                  aria-label={`Show large view of ${image.alt || `image ${index + 1}`}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt || `Certificate image ${index + 1}`}
                    width={130}
                    height={200}
                    className="object-contain transition-transform duration-300 hover:scale-105 mx-auto w-full h-full"
                    loading="lazy"
                    unoptimized={true}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/90" aria-hidden="true" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto" dir="ltr">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all">
                  <div className="relative dir-ltr">
                    <button
                      type="button"
                      className="absolute left-4 top-4 z-10 rounded-full bg-white p-2 text-gray-800 shadow-lg hover:bg-gray-100 focus:outline-none"
                      onClick={closeModal}
                      aria-label="Close image gallery"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>

                    {/* Main Swiper */}
                    <Swiper
                      modules={[Navigation, Keyboard]}
                      navigation
                      keyboard={{ enabled: true }}
                      spaceBetween={20}
                      initialSlide={selectedImage}
                      onSwiper={setSwiperInstance}
                      className="full-size-swiper"
                      slidesPerView={1}
                    >
                      {images.map((image) => (
                        <SwiperSlide key={image.id}>
                          <div className="flex h-full items-center justify-center bg-black">
                            <Image
                              src={image.src}
                              alt={image.alt || `Certificate image`}
                              width={1200}
                              height={800}
                              className="max-h-[80vh] object-contain"
                              priority
                              unoptimized={true}
                            />
                          </div>
                          {image.alt && (
                            <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-4 text-center text-white">
                              {image.alt}
                            </div>
                          )}
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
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
          // z-index: 99;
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
    </div>
  );
}
