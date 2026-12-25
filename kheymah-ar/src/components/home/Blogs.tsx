"use client";

import Image from "next/image";
import Link from "next/link";
import TitleSection from "../common/TitleSection";
import { BlogsProps } from "@/types/blogTypes";

export default function Blogs({ posts = [] }: BlogsProps) {
  return (
    <section
      aria-labelledby="blog-section-heading"
      className="container mx-auto px-4 lg:px-8 py-12"
      dir="rtl"
    >
      <TitleSection title="المجلة الإلكترونية" />

      <div className="flex justify-end mb-4">
        <Link
          href="/blog"
          className="flex items-center text-cyan-600 hover:text-cyan-700 transition-colors font-semibold text-sm"
          aria-label="عرض جميع المقالات"
        >
          عرض المزيد
          <svg
            viewBox="0 0 1024 1024"
            fill="currentColor"
            className="w-3 h-3 mr-1"
            aria-hidden="true"
          >
            <path d="M724 218.3V141c0-6.7-7.7-10.4-12.9-6.3L260.3 486.8a31.86 31.86 0 000 50.3l450.8 352.1c5.3 4.1 12.9.4 12.9-6.3v-77.3c0-4.9-2.3-9.6-6.1-12.6l-360-281 360-281.1c3.8-3 6.1-7.7 6.1-12.6z" />
          </svg>
        </Link>
      </div>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {posts.slice(0, 5).map((post) => (
            <article
              key={post.id}
              className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="relative w-full h-48">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  unoptimized={true}
                />
              </div>

              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-sm text-center font-medium text-gray-700 mb-3 line-clamp-2">
                  {post.title}
                </h3>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-auto bg-cyan-600 hover:bg-cyan-700 text-white text-sm text-center py-2 px-4 rounded transition-colors"
                  aria-label={`عرض المقال ${post.title}`}
                >
                  عرض المزيد
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          لا توجد مقالات للعرض
        </div>
      )}
    </section>
  );
}
