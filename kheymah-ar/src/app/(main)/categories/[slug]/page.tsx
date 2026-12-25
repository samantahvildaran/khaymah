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
      title: "التصنيف غير موجود",
      description: "نعتذر، هذا التصنيف غير متوفر في الموقع.",
    };
  }

  return generateSeoMetadata({
    title: `${category.title}`,
    description: `تسوق أفضل منتجات ${category.title} بجودة عالية وسعر مناسب.`,
    url: `https://kheymah.com/category/${slug}`,
    locale: "ar_AR",
    keywords: [
      category.title,
      `شراء ${category.title}`,
      `سعر ${category.title}`,
      `منتجات ${category.title}`,
    ],
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  const [category, products] = await Promise.all([
    fetchCategoryBySlug(slug),
    fetchCategoryProducts(slug),
  ]);

  if (!category) {
    return (
      <div className="py-12 text-center" dir="rtl" lang="ar">
        التصنيف غير موجود
      </div>
    );
  }

  if (!products?.result?.data?.length) {
    return (
      <div className="py-12 text-center" dir="rtl" lang="ar">
        <h2 className="text-xl font-medium text-gray-700">
          لا توجد منتجات في تصنيف {category.title}.
        </h2>
      </div>
    );
  }

  return (
    <div className="bg-white" dir="rtl" lang="ar">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between border-b border-gray-200 pt-6 pb-6">
          <h1 className="text-xl font-bold tracking-tight text-gray-900 md:text-2xl">
            منتجات التصنيف: {category.title}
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
