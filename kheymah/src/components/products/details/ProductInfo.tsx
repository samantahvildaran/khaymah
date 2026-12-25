import { Product } from "@/types/product";
import AddToCart from "./AddToCart";
import Image from "next/image";

export default function ProductInfo({ product }: { product: Product }) {
  return (
    <>
      <h1 className="text-2xl md:text-3xl font-medium mb-2 text-center z-40 ">
        {product?.title}
      </h1>
      <Image
        alt={"icon"}
        src={"/assets/images/product-row.png"}
        className="mx-auto w-full mt-4"
        priority
        width={100}
        height={100}
      />

      <div className="mb-4 flex items-center gap-2 mt-8">
        {/* <span className="text-xl md:text-2xl font-bold text-cyan-600 mr-2">
          {formatPrice(product?.sale_price)}
        </span> */}
        {/* {product?.regular_price !== product?.sale_price && (
          <span className="text-gray-500 line-through">
            {formatPrice(product?.regular_price)}
          </span>
        )} */}
        ویژگی ها:
      </div>
      <div className="grid lg:grid-cols-2 gap-x-6 gap-y-4 ">
        {product?.specificationGroups &&
          product?.specificationGroups[0] &&
          product?.specificationGroups[0].specifications &&
          product?.specificationGroups[0].specifications?.map((item) => {
            return (
              <div
                key={item?.id}
                className="bg-[#EAEAEA] p-5 rounded-xl flex items-center gap-4"
              >
                <span>{item?.name}:</span>
                {/* <div className="bg-[#BC0D1B] p-3 rounded-full"></div> */}
                <span>{item?.value}</span>
              </div>
            );
          })}
      </div>

      <div className="mb-6 prose max-w-none">
        <h2 className="text-lg font-semibold mb-2 mt-7 text-[#454545]">
          نکات مهم:
        </h2>
        <div dangerouslySetInnerHTML={{ __html: product?.description }} />
      </div>
      <AddToCart
        slug={product.slug}
        prices={product.prices}
        isAvailable={product.is_available}
        product={product}
      />
    </>
  );
}
