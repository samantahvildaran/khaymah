import { Product } from "@/types/product";
import ProductImages from "./ProductImages";
import ProductInfo from "./ProductInfo";
import Link from "next/link";
import Image from "next/image";

export default function ProductDetails({ product }: { product: Product }) {
  console.log(product);

  return (
    <div className="bg-gray-50 text-gray-800">
      <div className="container mx-auto px-4 py-8">
        <nav>
          <ul className="flex items-center gap-0.5 text-gray-400 text-sm mt-2">
            <li>
              <Link href={"/products"}>محصولات</Link>
            </li>
            <li>/</li>
            <li>
              <Link href={`/products/${product.slug}`}>{product.title}</Link>
            </li>
          </ul>
        </nav>
        <div className="flex flex-col md:flex-row md:gap-20 gap-8 mt-8">
          <ProductImages
            price={product?.sale_price}
            mainImage={product.image}
            images={product.images}
          />
          <div className="relative w-full md:w-1/2  overflow-hidden">
            <Image
              width={1000}
              height={200}
              alt={"icon"}
              src="/assets/images/header3.png"
              className="mx-auto w-full absolute top-24 left-0 hidden lg:block z-0"
              priority
            />
            <Image
              width={200}
              height={100}
              alt={"icon"}
              src="/assets/images/header4.png"
              className=" absolute top-24 left-0 hidden lg:block z-0 "
              priority
            />
            <div className="z-10 relative md:p-5">
              <ProductInfo product={product} />
            </div>
          </div>
        </div>
        {product?.short_description && (
          <div className="w-full mt-5">
            <span className="border-b-4 relative -top-1 border-[#63A79E] text-[#63A79E] font-medium">
              توضیحات
            </span>
            <div className="w-full border-b border-gray-300 mb-8"></div>
            <div className="mb-6 prose max-w-none leading-9">
              {/* <div
              dangerouslySetInnerHTML={{ __html: product?.short_description }}
            /> */}
              {product?.short_description}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
