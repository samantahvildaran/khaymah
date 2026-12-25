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
        title: "Product Not Found | Kheymah",
        description: "We are sorry, this product is not available on the site.",
      };
    }

    const data = await res.json();
    const product: Product = data?.result;

    if (!product) {
      return {
        title: "Product Not Found | Kheymah",
        description: "We are sorry, this product is not available on the site.",
      };
    }

    return generateSeoMetadata({
      title: `${product.title}`,
      description:
        product.short_description?.replace(/<[^>]*>/g, "").slice(0, 160) ||
        `Buy ${product.title} with high quality and reasonable price`,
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
    });
  } catch (err) {
    console.error("Error generating metadata:", err);
    return {
      title: "Error fetching product information | Kheymah",
      description: "We encountered an error loading the product details.",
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

    return <ProductDetails product={product} />;
  } catch (error) {
    console.error("Error fetching product:", error);
    return notFound();
  }
}
