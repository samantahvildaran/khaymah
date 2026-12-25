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
    locale = "en_US",
    keywords = [
      "Muharram tent",
      "Tent sewing",
      "Husseiniyah tent",
      "Mourning canopy",
      "Mourning tent",
      "Black tent",
      "Muharram black fabric",
      "Mourning structure",
      "Muharram gathering canopy",
      "Maryam Abadi Tent House",
      "Order Muharram tent",
      "Tent for religious delegation",
      "Standing tent",
      "Roofed tent",
      "Special Muharram fabric",
    ],
  } = params;

  const metadata: Metadata = {
    title: `${title} | Maryam Abadi Tent House`,
    description,
    keywords,
    metadataBase: new URL("https://kheymah.com"),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | Maryam Abadi Tent House`,
      description,
      url,
      siteName: "Maryam Abadi Tent House",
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
      title: `${title} | Maryam Abadi Tent House`,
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
