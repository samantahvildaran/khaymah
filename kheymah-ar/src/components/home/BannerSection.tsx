"use client";

import Image from "next/image";
import Link from "next/link";

interface BannerSectionProps {
  banners: {
    id: number;
    image: string;
    link: string;
    title: string | null;
    description: string | null;
  }[];
}

export default function BannerSection({ banners }: BannerSectionProps) {
  if (!banners.length) return null;

  return (
    <section
      aria-label="اللافتات الإعلانية"
      className="w-full py-4 lg:py-7 bg-gray-50"
      dir="rtl"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {banners.map((banner) => (
            <Link
              key={banner.id}
              href={banner.link || "#"}
              className="relative aspect-[16/9] rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
              aria-label={banner.title || "لافتة إعلانية"}
            >
              <Image
                src={banner.image}
                alt={banner.description || "لافتة إعلانية"}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                unoptimized={true}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
