import { Metadata } from "next";

type SeoImage = {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
};

type SeoParams = {
  title: string;
  description: string;
  url: string;
  images?: SeoImage[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  locale?: string;
  keywords?: string[];
};

export function generateSeoMetadata(params: SeoParams): Metadata {
  const {
    title,
    description,
    url,
    images = [],
    type = "website",
    publishedTime,
    modifiedTime,
    authors,
    locale = "fa_IR",
    keywords = [
      "خیمه محرم",
      "دوخت خیمه",
      "خیمه حسینیه",
      "پوش عزاداری",
      "خیمه عزاداری",
      "خیمه مشکی",
      "پارچه مشکی محرم",
      "سازه عزاداری",
      "پوش مجالس محرم",
      "خیمه‌ سرای مریم‌آبادی",
      "سفارش خیمه محرم",
      "خیمه‌ برای هیئت",
      "خیمه ایستاده",
      "خیمه سقف دار",
      "پارچه مخصوص محرم",
    ],
  } = params;

  const metadata: Metadata = {
    title: `${title} | خیمه سرای مریم‌آبادی`,
    description,
    keywords,
    metadataBase: new URL("https://kheymah.com"),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | خیمه سرای مریم‌آبادی`,
      description,
      url,
      siteName: "خیمه سرای مریم‌آبادی",
      locale,
      type,
      images: images.map((img) => ({
        url: img.url,
        width: img.width || 1200,
        height: img.height || 630,
        alt: img.alt || title,
      })),
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(authors && { authors }),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | خیمه سرای مریم‌آبادی`,
      description,
      creator: "@kheymah",
      images: images.map((img) => img.url),
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: "/fav.ico",
      shortcut: "/favicon-16x16.png",
      apple: "/apple-touch-icon.png",
    },
    verification: {
      google: "GOOGLE_VERIFICATION_CODE",
    },
  };

  return metadata;
}
