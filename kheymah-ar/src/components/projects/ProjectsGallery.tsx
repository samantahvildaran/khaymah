"use client";

import { useState, useEffect, Fragment } from "react";
import Image from "next/image";
import { Project } from "@/types/projectTypes";
import { Dialog, Transition } from "@headlessui/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css/bundle";

type ProjectsGalleryProps = {
  projects: Project[];
};

export default function ProjectsGallery({ projects }: ProjectsGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  const openModal = (index: number) => {
    setSelectedIndex(index);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (isOpen && swiperInstance) {
      swiperInstance.slideTo(selectedIndex);
    }
  }, [isOpen, swiperInstance, selectedIndex]);

  if (!projects || projects.length === 0) {
    return null;
  }

  return (
    <>
      <div
        className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 w-full gap-4 px-4"
        dir="rtl"
      >
        {projects.map((project, index) => (
          <article
            key={project.id}
            className="relative shadow-md shadow-gray-200 border border-gray-300 rounded-[25px] lg:h-[420px] h-[330px] w-full overflow-hidden text-white group cursor-pointer"
            onClick={() => openModal(index)}
            aria-label={`عرض تفاصيل المشروع ${project.name}`}
          >
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
              loading="lazy"
              unoptimized={true}
            />

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[95%] bg-[#ba8819]/90 text-white text-center rounded-2xl p-4 transition-all duration-300 group-hover:-translate-y-2">
              <h3 className="font-semibold">{project.name}</h3>
              <p className="text-xs mt-2 line-clamp-2">{project.description}</p>
            </div>
          </article>
        ))}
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

          <div className="fixed inset-0 overflow-y-auto" dir="rtl">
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
                <Dialog.Panel className="w-full max-w-6xl transform overflow-hidden rounded-2xl text-right align-middle shadow-xl transition-all">
                  <div className="relative dir-ltr">
                    <button
                      type="button"
                      className="absolute right-4 top-4 z-10 rounded-full bg-white p-2 text-gray-800 shadow-lg hover:bg-gray-100 focus:outline-none"
                      onClick={closeModal}
                      aria-label="إغلاق معرض الصور"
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

                    <Swiper
                      modules={[Navigation, Keyboard]}
                      navigation
                      keyboard={{ enabled: true }}
                      spaceBetween={20}
                      initialSlide={selectedIndex}
                      onSwiper={setSwiperInstance}
                      className="full-size-swiper"
                    >
                      {projects.map((project) => (
                        <SwiperSlide key={project.id}>
                          <div className="flex flex-col h-full">
                            <div className="flex-1 flex items-center justify-center bg-black">
                              <Image
                                src={project.image}
                                alt={project.name}
                                width={1200}
                                height={800}
                                className="max-h-[70vh] object-contain"
                                sizes="(max-width: 768px) 100vw, 33vw"
                                loading="lazy"
                                unoptimized={true}
                              />
                            </div>

                            <div className="bg-white p-4 text-gray-800">
                              <h3 className="text-xl font-bold text-center">
                                {project.name}
                              </h3>
                              {project.description && (
                                <p className="mt-2 text-center">
                                  {project.description}
                                </p>
                              )}
                            </div>
                          </div>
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
          width: 34px;
          height: 34px;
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
    </>
  );
}
