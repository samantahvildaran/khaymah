import ProductCard from "@/components/common/ProductCard";
import { Product } from "@/types/product";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  if (!products.length) {
    return (
      <div className="py-12 text-center text-gray-500" dir="rtl">
        لم يتم العثور على منتجات بهذه الفلاتر
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      dir="rtl"
    >
      {products?.map((product) => (
        <ProductCard
          key={product.id}
          title={product.title}
          image={product.image}
          price={product.sale_price}
          regularPrice={product.regular_price}
          slug={`/products/${product.slug}`}
          discount={
            product.regular_price && product.sale_price
              ? Math.round(
                  ((product.regular_price - product.sale_price) /
                    product.regular_price) *
                    100,
                )
              : 0
          }
        />
      ))}
    </div>
  );
}
