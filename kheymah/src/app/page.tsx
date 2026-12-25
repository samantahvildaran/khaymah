import type { Metadata } from "next";
import { generateSeoMetadata } from "@/utils/seo";
import ProductCategories from "@/components/home/ProductCategories";
import {
  fetchCategories,
  fetchSlides,
  fetchAbout,
  fetchNewProducts,
  fetchBanners,
  fetchProjects,
  fetchBlogs,
  fetchProducts2,
} from "@/libs/api/dataFetcher";
const MainBanner = dynamic(() => import("@/components/home/MainBanner"), {
  loading: () => <FallbackLoading />,
});
import AboutUsBanner from "@/components/home/AboutUsBanner";
import { Suspense } from "react";

const HomeNewProducts = dynamic(
  () => import("@/components/home/HomeNewProducts"),
  {
    loading: () => <FallbackLoading />,
  }
);
import FeaturedProducts from "@/components/home/FeaturedProducts";
import FallbackLoading from "@/components/ui/FallbackLoading";
import DividerLine from "@/components/home/DividerLine";
import BannerSection from "@/components/home/BannerSection";
import Projects from "@/components/home/Projects";
import CooperationBrand from "@/components/home/CooperationBrand";
import Comments from "@/components/home/Comments";
import Blogs from "@/components/home/Blogs";
import dynamic from "next/dynamic";

export const metadata: Metadata = generateSeoMetadata({
  title: "تولید کننده تخصصی خیمه‌های محرم",
  description:
    "تولید کننده تخصصی انواع خیمه‌های عزاداری با کیفیت عالی و قیمت مناسب. سفارش آنلاین خیمه محرم.",
  url: "https://kheymah.com",
  images: [{ url: "/images/og-image.jpg", alt: "خیمه سرای مریم‌آبادی" }],
});

export default async function Home() {
  const [
    slides,
    categories,
    about,
    newProducts,
    products,
    banners,
    projects,
    blog,
  ] = await Promise.all([
    fetchSlides(),
    fetchCategories(),
    fetchAbout(),
    fetchNewProducts(),
    fetchProducts2(),
    fetchBanners(),
    fetchProjects(),
    fetchBlogs(),
  ]);
  const publishedBanners =
    banners?.result?.data.filter((banner) => banner.published === 1) || [];

  const filteredCategory = categories?.result?.data.find(
    (category) => category.slug === "kheymah-main-page"
  );

  return (
    <main className="bg-gray-50">
      <Suspense fallback={<FallbackLoading />}>
        <MainBanner serverSlides={slides?.result} />
      </Suspense>

      <Suspense fallback={<FallbackLoading />}>
        <ProductCategories
          serverCategories={
            filteredCategory?.categories ? filteredCategory?.categories : []
          }
        />
      </Suspense>
      <div className="container mx-auto px-4 py-6">
        <Suspense fallback={<FallbackLoading />}>
          <AboutUsBanner serverAbout={about} />
        </Suspense>
        <Suspense fallback={<FallbackLoading />}>
          <HomeNewProducts products={newProducts?.result?.data || []} />
        </Suspense>
        <DividerLine />
        <Suspense fallback={<FallbackLoading />}>
          <FeaturedProducts
            products={products?.result?.data}
            categorySlug="marasem"
            sideImage="/assets/images/bside.png"
            sideImageAlt="مراسم و مناسبت‌ها"
            title="محصولات ویژه مراسم"
          />
        </Suspense>
        <Suspense fallback={<FallbackLoading />}>
          <FeaturedProducts
            products={products?.result?.data}
            categorySlug="parcham"
            sideImage="/assets/images/aside.png"
            sideImageAlt="پرچم و نشان‌ها"
            reverseLayout={true}
            title="پرچم‌های ویژه"
          />
        </Suspense>
        <DividerLine />
        <Suspense fallback={<FallbackLoading />}>
          <BannerSection banners={publishedBanners} />
        </Suspense>
        <Suspense fallback={<FallbackLoading />}>
          <Projects
            projects={projects?.result || []}
            sideImageAlt="آیکون پروژه‌ها"
            title="مشتریان و پروژه‌های ما"
          />
        </Suspense>
        <Suspense fallback={<FallbackLoading />}>
          <CooperationBrand
            clients={about?.clients || []}
            title="همکاران و مشتریان ما"
          />
        </Suspense>
        <Comments reviews={about?.customer_review || []} />
        <Suspense fallback={<FallbackLoading />}>
          <Blogs posts={blog?.result?.data || []} />
        </Suspense>
      </div>
    </main>
  );
}
