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
      title: "Category Not Found",
      description: "We are sorry, this category is not available on the site.",
    };
  }

  return generateSeoMetadata({
    title: `${category.title}`,
    description: `Buy the best ${category.title} products with excellent quality and reasonable price`,
    url: `https://kheymah.com/category/${slug}`,
    keywords: [
      category.title,
      `Buy ${category.title}`,
      `${category.title} price`,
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
    return <div className="py-12 text-center">Category not found</div>;
  }

  if (!products?.result?.data?.length) {
    return (
      <div className="py-12 text-center">
        <h2 className="text-xl font-medium text-white">
          No products found in the {category.title} category
        </h2>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between border-b border-gray-200 pt-6 pb-6">
          <h1 className="text-xl font-bold tracking-tight text-gray-900 md:text-2xl">
            Category Products: {category.title}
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
