import { notFound } from "next/navigation";
import { generateSeoMetadata } from "@/utils/seo";
import { Landing } from "@/types/landingTypes";
import LandingDetails from "@/components/landing/LandingDetails";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  try {
    const { slug } = await params;
    console.log(`${process.env.NEXT_PUBLIC_API_BASE_URL}/landings/${slug}`);
    
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/landings/${slug}`
    );

    if (!res.ok) {
      return {
        title: "صفحه یافت نشد | خیمه",
        description: "متأسفیم، این صفحه در سایت موجود نیست.",
      };
    }

    const data = await res.json();
    const landing: Landing = data?.result;

    if (!landing) {
      return {
        title: "صفحه یافت نشد | خیمه",
        description: "متأسفیم، این صفحه در سایت موجود نیست.",
      };
    }

    return generateSeoMetadata({
      title: `${landing.title}`,
      description: landing.short_description,
      url: `https://kheymah.com/landings/${slug}`,
      images: [
        {
          url: landing.image,
          alt: landing.title,
          width: 800,
          height: 600,
        },
      ],
      type: "website",
    });
  } catch (err) {
    console.error("Error generating metadata:", err);
    return {
      title: "خطا در دریافت اطلاعات محصول | خیمه",
      description: "متأسفیم، در دریافت اطلاعات محصول مشکل پیش آمده است.",
    };
  }
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/landings/${slug}`
    );

    if (!res.ok) {
      return notFound();
    }

    const data = await res.json();
    const landing: Landing = data?.result;

    if (!landing) {
      return notFound();
    }

    return <LandingDetails landing={landing} />;
  } catch (error) {
    console.error("Error fetching landing:", error);
    return notFound();
  }
}
