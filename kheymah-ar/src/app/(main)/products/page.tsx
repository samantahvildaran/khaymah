import type { Metadata } from "next";
import { generateSeoMetadata } from "@/utils/seo";
import {
  fetchProducts,
  fetchCategories,
  fetchBrands,
} from "@/libs/api/dataFetcher";
import { Suspense } from "react";
import LoadingSpinner from "@/components/ui/laoding";
import ProductFilters from "@/components/products/list/ProductFilters";
import ProductGrid from "@/components/products/list/ProductGrid";
import ProductSort from "@/components/products/list/ProductSort";
import MobileFilterDialog from "@/components/products/list/MobileFilterDialog";
import Image from "next/image";

export interface ProductsPageProps {
  searchParams: Promise<{
    sort?: string;
    category_id?: string;
    price?: string;
    brand_ids?: string;
  }>;
}

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata({
    title: "منتجات خيمة سراي مريم‌آبادي",
    description: "مجموعة متنوعة من الخيام ومنتجات خيام المناسبات بجودة عالية.",
    url: "https://kheymah.com/products",
    locale: "ar_AR",
    keywords: [
      "منتجات الخيام",
      "خيام محرم",
      "خيام عزاء",
      "خيام حسينية",
      "شراء الخيام",
      "خيمة سراي مريم‌آبادي",
    ],
  });
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const filters = await searchParams;

  const [products, categories, brands] = await Promise.all([
    fetchProducts(filters),
    fetchCategories(),
    fetchBrands(),
  ]);

  return (
    <div className="bg-white" dir="rtl" lang="ar">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between border-b border-gray-200 pt-10 pb-6">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 md:text-4xl">
            المنتجات
          </h1>

          <div className="flex items-center">
            <Suspense fallback={<LoadingSpinner size="sm" />}>
              <ProductSort />
            </Suspense>

            <MobileFilterDialog brands={brands} categories={categories} />
          </div>
        </div>

        <section aria-labelledby="products-heading" className="pt-6 pb-24">
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
            <div className="hidden lg:block">
              <ProductFilters brands={brands} categories={categories} />
            </div>

            <div className="lg:col-span-3">
              {!products?.result?.data?.length ? (
                <div className="py-12 text-center text-gray-600 flex flex-col items-center justify-center font-medium">
                  <Image
                    alt="لم يتم العثور على منتجات"
                    width={200}
                    height={200}
                    src="/assets/images/404-product.png"
                  />
                  لا توجد منتجات متاحة.
                </div>
              ) : (
                <Suspense fallback={<LoadingSpinner />}>
                  <ProductGrid products={products.result.data} />
                </Suspense>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
