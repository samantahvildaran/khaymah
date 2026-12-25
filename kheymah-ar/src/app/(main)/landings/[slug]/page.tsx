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

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/landings/${slug}`,
    );

    if (!res.ok) {
      return {
        title: "الصفحة غير موجودة | خيمة",
        description: "نعتذر، هذه الصفحة غير متوفرة في الموقع.",
      };
    }

    const data = await res.json();
    const landing: Landing = data?.result;

    if (!landing) {
      return {
        title: "الصفحة غير موجودة | خيمة",
        description: "نعتذر، هذه الصفحة غير متوفرة في الموقع.",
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
      locale: "ar_AR",
    });
  } catch (err) {
    console.error("Error generating metadata:", err);

    return {
      title: "خطأ في جلب بيانات الصفحة | خيمة",
      description: "نعتذر، حدثت مشكلة أثناء جلب بيانات هذه الصفحة.",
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
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/landings/${slug}`,
    );

    if (!res.ok) {
      return notFound();
    }

    const data = await res.json();
    const landing: Landing = data?.result;

    if (!landing) {
      return notFound();
    }

    return (
      <div dir="rtl" lang="ar">
        <LandingDetails landing={landing} />
      </div>
    );
  } catch (error) {
    console.error("Error fetching landing:", error);
    return notFound();
  }
}
