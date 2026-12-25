import type { Metadata } from "next";
import { generateSeoMetadata } from "@/utils/seo";
import BlogHeader from "@/components/blog/BlogHeader";
import BlogCard from "@/components/blog/BlogCard";
import BlogPagination from "@/components/blog/BlogPagination";
import { fetchBlogs } from "@/libs/api/blogFetcher";

export interface BlogPageProps {
  searchParams: Promise<{
    page?: string;
  }>;
}

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata({
    title: "المقالات والأخبار",
    description:
      "أحدث المقالات والدروس والأخبار المتعلقة بمنتجات الخيام وخيام المناسبات والمجالس.",
    url: "https://kheymah.com/blog",
    locale: "ar_AR",
    keywords: [
      "مقالات الخيام",
      "أخبار محرم",
      "طريقة تركيب الخيمة",
      "محتوى متخصص عن الخيام",
      "مدونة خيمة سراي",
      "مقالات تعليمية عن محرم",
      "خيام العزاء",
      "خيام حسينية",
    ],
  });
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;

  const currentPage = Number(params?.page) || 1;
  const { data, pagination } = await fetchBlogs(currentPage);

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-12" dir="rtl" lang="ar">
        <p className="text-lg text-gray-600">
          لا توجد حالياً مقالات أو أخبار متاحة.
        </p>
      </div>
    );
  }

  return (
    <main className="bg-gray-50 min-h-screen" dir="rtl" lang="ar">
      <BlogHeader title="المدونة" />

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>

        <BlogPagination pagination={pagination} currentPage={currentPage} />
      </div>
    </main>
  );
}
