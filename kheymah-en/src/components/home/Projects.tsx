"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper/types";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";

import "swiper/css/bundle";
import LoadingSpinner from "../ui/laoding";
import { Project } from "@/types/projectTypes";
import TitleSection from "../common/TitleSection";
import ProjectCard from "../projects/ProjectCard";

interface ProjectsProps {
  projects: Project[];
  sideImageAlt: string;
  reverseLayout?: boolean;
  title?: string;
}

export default function Projects({
  projects,
  sideImageAlt,
  reverseLayout = false,
  title = "Our Clients",
}: ProjectsProps) {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [lightboxSwiper, setLightboxSwiper] = useState<SwiperType | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (projects) {
      setLoading(false);
    }
  }, [projects]);

  useEffect(() => {
    if (isOpen && lightboxSwiper) {
      lightboxSwiper.slideTo(selectedIndex);
    }
  }, [isOpen, lightboxSwiper, selectedIndex]);

  const handlePrev = () => swiperInstance?.slidePrev();
  const handleNext = () => swiperInstance?.slideNext();

  const openModal = (index: number) => {
    setSelectedIndex(index);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  if (loading) {
    return (
      <section className="w-full py-8">
        <LoadingSpinner />
      </section>
    );
  }

  if (!projects.length) {
    return null;
  }

  return (
    <section aria-labelledby="Projects-section-heading" className="w-full py-8">
      <TitleSection title={title} />

      <div
        className={`flex flex-col md:flex-row items-stretch justify-center gap-4 ${
          reverseLayout ? "md:flex-row-reverse" : ""
        }`}
      >
        <div className="w-full md:w-1/5 text-lg rounded-[25px] bg-[url('/assets/images/bgpr.jpg')] m-1 p-3 gap-6 text-white flex flex-col items-center justify-center pt-8 min-w-64">
          <div className="flex flex-col items-center text-sm text-center">
            <span className="font-semibold text-amber-500">
              Domestic Projects
            </span>
            <span className="text-gray-100 p-12 md:p-[18px] xl:p-[42px] leading-[38px]">
              Our latest domestic projects and what we have accomplished so
              far...
            </span>
          </div>

          <Image
            src="https://shamim831.ir/demo-export/wp-content/uploads/2024/10/kindpng.webp"
            alt={sideImageAlt}
            className="mt-2 mx-auto"
            width={120}
            height={100}
            unoptimized={true}
          />

          <Link
            href="/projects"
            className="bg-[#ba8819] text-sm text-center rounded-4xl py-3 px-6 hover:scale-110 transform duration-200 cursor-pointer"
            aria-label="View all projects"
          >
            View All
          </Link>
        </div>

        <div className="w-full lg:w-3/4 md:w-3/5 px-3">
          <div className="relative">
            <Swiper
              modules={[Navigation, Autoplay]}
              slidesPerView={1}
              spaceBetween={10}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              navigation={{
                prevEl: ".Projects-prev-button",
                nextEl: ".Projects-next-button",
              }}
              breakpoints={{
                422: { slidesPerView: 2 },
                992: { slidesPerView: 3 },
                1124: { slidesPerView: 4 },
              }}
              onSwiper={setSwiperInstance}
              className=""
              loop={true}
            >
              {projects.map((project, index) => (
                <SwiperSlide
                  key={project.id}
                  className="cursor-pointer"
                  onClick={() => openModal(index)}
                >
                  <ProjectCard isHome={true} project={project} />
                </SwiperSlide>
              ))}
            </Swiper>

            <button
              onClick={handlePrev}
              aria-label="Previous project"
              className="Projects-prev-button absolute md:-right-10 right-0 top-1/2 z-10 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12"
            >
              <div className="relative w-full h-full">
                <Image
                  src="/assets/images/arrow.png"
                  alt="Previous"
                  fill
                  className="object-contain rotate-180"
                  sizes="(max-width: 768px) 32px, 48px"
                />
              </div>
            </button>

            <button
              onClick={handleNext}
              aria-label="Next project"
              className="Projects-next-button absolute md:-left-10 left-0 top-1/2 z-10 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12"
            >
              <div className="relative w-full h-full">
                <Image
                  src="/assets/images/arrow.png"
                  alt="Next"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 32px, 48px"
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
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

          <div className="fixed inset-0 overflow-y-auto">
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
                <Dialog.Panel className="w-full max-w-6xl transform overflow-hidden rounded-2xl text-left align-middle shadow-xl transition-all">
                  <div className="relative dir-ltr">
                    <button
                      type="button"
                      className="absolute right-4 top-4 z-10 rounded-full bg-white p-2 text-gray-800 shadow-lg hover:bg-gray-100 focus:outline-none"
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

                    <Swiper
                      key={selectedIndex}
                      modules={[Navigation, Keyboard]}
                      navigation
                      keyboard={{ enabled: true }}
                      spaceBetween={20}
                      initialSlide={selectedIndex}
                      onSwiper={setLightboxSwiper}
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
    </section>
  );
}
