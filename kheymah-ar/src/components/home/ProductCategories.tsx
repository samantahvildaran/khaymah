"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Category } from "@/types/category";
import TitleSection from "../common/TitleSection";
import Link from "next/link";

interface ProductCategoriesProps {
  serverCategories?: Category[];
}

const ProductCategories = ({
  serverCategories = [],
}: ProductCategoriesProps) => {
  if (!serverCategories || serverCategories.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="categories-heading"
      className="mx-auto py-12"
      dir="rtl"
    >
      <TitleSection title={"تصنيفات المنتجات"} />

      <div className="flex lg:flex-nowrap flex-wrap justify-center gap-1 gap-y-2">
        {serverCategories.map((category) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <Link
              href={`/landings/${category.slug}`}
              aria-label={`عرض تصنيف ${category.title}`}
              className="block h-full relative"
            >
              <div className="relative aspect-square hover:brightness-75 duration-300">
                <Image
                  src={
                    category.background_image ||
                    "/assets/images/cat-placeholder.jpg"
                  }
                  alt={category.title}
                  width={190}
                  height={190}
                  className="object-contain group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  quality={85}
                  unoptimized={true}
                />
                <div className="absolute inset-0 transition-colors duration-300" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProductCategories;
