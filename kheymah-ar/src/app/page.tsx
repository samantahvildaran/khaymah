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
  },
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
  title: "المنتج المتخصص في خيام محرم",
  description:
    "المنتج المتخصص في جميع أنواع خيام العزاء بجودة عالية وسعر مناسب. اطلب خيام محرم عبر الإنترنت.",
  url: "https://kheymah.com",
  images: [{ url: "/images/og-image.jpg", alt: "خيمة سراي مريم‌آبادي" }],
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
    (category) => category.slug === "kheymah-main-page",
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
            sideImageAlt="المراسم والمناسبات"
            title="منتجات مميزة للمراسم"
          />
        </Suspense>
        <Suspense fallback={<FallbackLoading />}>
          <FeaturedProducts
            products={products?.result?.data}
            categorySlug="parcham"
            sideImage="/assets/images/aside.png"
            sideImageAlt="الأعلام والشعارات"
            reverseLayout={true}
            title="أعلام مميزة"
          />
        </Suspense>
        <DividerLine />
        <Suspense fallback={<FallbackLoading />}>
          <BannerSection banners={publishedBanners} />
        </Suspense>
        <Suspense fallback={<FallbackLoading />}>
          <Projects
            projects={projects?.result || []}
            sideImageAlt="أيقونة المشاريع"
            title="عملاؤنا ومشاريعنا"
          />
        </Suspense>
        <Suspense fallback={<FallbackLoading />}>
          <CooperationBrand
            clients={about?.clients || []}
            title="شركاؤنا وعملاؤنا"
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
