import { notFound } from "next/navigation";
import { Product } from "@/types/product";
import { generateSeoMetadata } from "@/utils/seo";
import ProductDetails from "@/components/products/details/ProductDetails";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  try {
    const { slug } = await params;

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/products/${slug}`,
    );

    if (!res.ok) {
      return {
        title: "المنتج غير موجود | خيمة",
        description: "نعتذر، هذا المنتج غير متوفر في الموقع.",
      };
    }

    const data = await res.json();
    const product: Product = data?.result;

    if (!product) {
      return {
        title: "المنتج غير موجود | خيمة",
        description: "نعتذر، هذا المنتج غير متوفر في الموقع.",
      };
    }

    return generateSeoMetadata({
      title: `${product.title}`,
      description:
        product.short_description?.replace(/<[^>]*>/g, "").slice(0, 160) ||
        `اشترِ ${product.title} بأفضل جودة وسعر مناسب.`,
      url: `https://kheymah.com/products/${slug}`,
      images: [
        {
          url: product.image,
          alt: product.title,
          width: 800,
          height: 600,
        },
      ],
      type: "website",
      locale: "ar_AR",
      keywords: [
        product.title,
        `شراء ${product.title}`,
        `سعر ${product.title}`,
        "خيام محرم",
        "خيام عزاء",
      ],
    });
  } catch (err) {
    console.error("Error generating metadata:", err);

    return {
      title: "خطأ في جلب بيانات المنتج | خيمة",
      description: "نعتذر، حدثت مشكلة أثناء جلب بيانات المنتج.",
    };
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/products/${slug}`,
    );

    if (!res.ok) {
      return notFound();
    }

    const data = await res.json();
    const product: Product = data?.result;

    if (!product) {
      return notFound();
    }

    return (
      <div dir="rtl" lang="ar">
        <ProductDetails product={product} />
      </div>
    );
  } catch (error) {
    console.error("Error fetching product:", error);
    return notFound();
  }
}
