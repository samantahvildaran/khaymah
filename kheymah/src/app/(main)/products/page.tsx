import type { Metadata } from "next";
import { generateSeoMetadata } from "@/utils/seo";
import {
  fetchProducts,
  fetchCategories,
  fetchBrands,
  fetchSizes,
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
    title: "محصولات خیمه سرای مریم‌آبادی",
    description: "انواع محصولات با کیفیت خیمه و چادر مراسم",
    url: "https://kheymah.com/products",
  });
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const filters = await searchParams;

  const [products, categories, brands, sizes] = await Promise.all([
    fetchProducts(filters),
    fetchCategories(),
    fetchBrands(),
    fetchSizes(),
  ]);

  // if (!products?.result?.data?.length) {
  //   return <div className="py-12 text-center">محصولی یافت نشد</div>;
  // }
  console.log(sizes);

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between border-b border-gray-200 pt-10 pb-6">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 md:text-4xl">
            محصولات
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
                    alt="not-found"
                    width={200}
                    height={200}
                    src={"/assets/images/404-product.png"}
                  />
                  محصولی یافت نشد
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
