import type { Metadata } from "next";
import { generateSeoMetadata } from "@/utils/seo";
import { Suspense } from "react";
import LoadingSpinner from "@/components/ui/laoding";
import ProductGrid from "@/components/products/list/ProductGrid";
import ProductSort from "@/components/products/list/ProductSort";
import {
  fetchCategoryBySlug,
  fetchCategoryProducts,
} from "@/libs/api/categoriesFetcher";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    sort?: string;
    price?: string;
  }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const category = await fetchCategoryBySlug(slug);

  if (!category) {
    return {
      title: "دسته‌بندی یافت نشد",
      description: "متأسفیم، این دسته‌بندی در سایت موجود نیست.",
    };
  }

  return generateSeoMetadata({
    title: `${category.title}`,
    description: `خرید بهترین محصولات ${category.title} با کیفیت عالی و قیمت مناسب`,
    url: `https://kheymah.com/category/${slug}`,
    keywords: [
      category.title,
      `خرید ${category.title}`,
      `قیمت ${category.title}`,
    ],
  });
}

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;

  const [category, products] = await Promise.all([
    fetchCategoryBySlug(slug),
    fetchCategoryProducts(slug),
  ]);

  if (!category) {
    return <div className="py-12 text-center">دسته‌بندی یافت نشد</div>;
  }

  if (!products?.result?.data?.length) {
    return (
      <div className="py-12 text-center">
        <h2 className="text-xl font-medium text-white">
          هیچ محصولی در دسته‌بندی {category.title} یافت نشد
        </h2>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between border-b border-gray-200 pt-6 pb-6">
          <h1 className="text-xl font-bold tracking-tight text-gray-900 md:text-2xl">
            محصولات دسته بندی: {category.title}
          </h1>
          <div className="flex items-center">
            <Suspense fallback={<LoadingSpinner size="sm" />}>
              <ProductSort />
            </Suspense>
          </div>
        </div>

        <section aria-labelledby="products-heading" className="pt-6 pb-24">
          <div className="lg:col-span-4">
            <Suspense fallback={<LoadingSpinner />}>
              <ProductGrid products={products.result.data} />
            </Suspense>
          </div>
        </section>
      </div>
    </div>
  );
}
