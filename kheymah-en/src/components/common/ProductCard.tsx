"use client";
import Image from "next/image";
import Link from "next/link";
import { FaShoppingCart } from "react-icons/fa";

interface ProductCardProps {
  title: string;
  image: string;
  price: number;
  regularPrice: number;
  slug: string;
  discount?: number;
}

const ProductCard = ({
  title,
  image,
  price,
  regularPrice,
  slug,
  discount = 0,
}: ProductCardProps) => {
  const hasDiscount = discount > 0 && regularPrice > price;

  return (
    <article
      className="group p-3 relative bg-white rounded-lg  hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col h-full"
      dir="ltr"
    >
      {hasDiscount && (
        <div className="absolute top-0 left-0 bg-[#d19d15] text-white text-xs font-bold px-2 py-1 rounded-md z-10">
          {discount}% Discount
        </div>
      )}
      <div className="relative aspect-square bg-gray-50">
        <Link
          href={slug}
          className="block h-full p-4"
          aria-label={`View ${title}`}
        >
          <Image
            src={image || "/images/placeholder-product.jpg"}
            alt={title}
            fill
            className="object-contain rounded-2xl overflow-hidden transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            quality={85}
            unoptimized={true}
          />
        </Link>
      </div>
      <div className="py-3 px-1 flex flex-col flex-grow">
        <h3 className="text-xs md:text-sm font-medium text-gray-800 mb-2 line-clamp-1 text-left">
          <Link href={slug} className="hover:text-primary-600 transition">
            {title}
          </Link>
        </h3>

        <div className="mt-auto space-y-1">
          <div className="flex items-center gap-1">
            <span className="md:text-sm text-xs font-bold text-[#68a49c]">
              {price?.toLocaleString("en-US")} Toman
            </span>
            {hasDiscount && (
              <span className="text-xs text-gray-400 line-through">
                {regularPrice?.toLocaleString("en-US")} Toman
              </span>
            )}
          </div>

          <Link
            href={slug}
            className="mt-2 bg-[#68a49c] hover:bg-[#5a8f87] text-white text-sm py-2 min-w-32 px-1 rounded flex items-center justify-center gap-2 transition-colors"
          >
            <FaShoppingCart className="text-sm" />
            <span>Add to Cart</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
