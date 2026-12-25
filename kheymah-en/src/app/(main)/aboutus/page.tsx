import type { Metadata } from "next";
import { generateSeoMetadata } from "@/utils/seo";
import { fetchAbout } from "@/libs/api/dataFetcher";
import { Suspense } from "react";
import FallbackLoading from "@/components/ui/FallbackLoading";
import dynamic from "next/dynamic";
import AboutCards from "@/components/about/AboutCards";
import { AboutTeamSection } from "@/components/about/AboutTeamSection";
import VideoCardAbout from "@/components/about/VideoCardAbout";
import AsiaOnlyMap from "@/components/about/AboutMap";

const BannerHeader = dynamic(() => import("@/components/about/BannerHeader"), {
  loading: () => <FallbackLoading />,
  ssr: true,
});

const ImageGalleryLight = dynamic(
  () => import("@/components/about/ImageGalleryLight"),
  {
    loading: () => <FallbackLoading />,
  },
);

export const metadata: Metadata = generateSeoMetadata({
  title: "About Us",
  description:
    "Specialized manufacturer of Muharram tents with over 20 years of experience. Our expertise lies in designing and sewing high-quality tents for religious congregations and Husseiniyahs.",
  url: "https://kheymah.com/about-us",
  images: [
    {
      url: "/images/about-og-image.jpg",
      alt: "Maryam Abadi Tent House Production Workshop",
      width: 1200,
      height: 630,
    },
  ],
  type: "website",
  keywords: [
    "Maryam Abadi Tent House History",
    "About Us",
    "Tent Production Experience",
    "Black Tent Manufacturer",
    "Tent Sewing Workshop",
    "Mourning Tents Expertise",
    "Maryam Abadi Tents Quality",
  ],
});

export default async function Home() {
  const [about] = await Promise.all([fetchAbout()]);

  return (
    <main className="bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        <Suspense fallback={<FallbackLoading />}>
          <BannerHeader
            section1={{
              title: "Maryam Abadi ",
              title2: "Tent House",
              subtitle: about?.about.slogan ?? "",
              description: about?.about.short_description ?? "",
            }}
            section3={{
              achivements: about?.achievements ?? [],
            }}
            section2={{
              image: about?.about.middle_image ?? "/assets/images/aboutbg.jpg",
            }}
          />
        </Suspense>
        {about?.about.teaser_video && (
          <Suspense fallback={<FallbackLoading />}>
            <VideoCardAbout
              image={about?.about.teaser_video ?? ""}
              poster={
                about?.about.cover_video ??
                "https://admin.kheymah.com/uploads/about/1747473238_cover.jpeg"
              }
            />
          </Suspense>
        )}
        <Suspense fallback={<FallbackLoading />}>
          <ImageGalleryLight
            images={
              about?.certificates.map((item, id) => ({
                id: id,
                src: item.image,
                alt: item.title,
              })) ?? []
            }
          />
        </Suspense>
        <AboutCards />
        <AboutTeamSection personnel={about?.personnel || []} />
        <AsiaOnlyMap />
      </div>
    </main>
  );
}
