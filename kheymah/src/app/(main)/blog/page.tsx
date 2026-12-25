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
    title: "مقالات و اخبار",
    description:
      "آخرین مقالات، آموزش‌ها و اخبار مرتبط با محصولات خیمه و چادر مراسم",
    url: "https://kheymah.com/blog",
    keywords: [
      "مقالات خیمه",
      "اخبار محرم",
      "آموزش نصب خیمه",
      "مطالب تخصصی خیمه",
      "وبلاگ خیمه سرا",
      "مطالب آموزشی محرم",
    ],
  });
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;

  const currentPage = Number(params?.page) || 1;
  const { data, pagination } = await fetchBlogs(currentPage);

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-gray-600">
          در حال حاضر مقاله و اخباری وجود ندارد.
        </p>
      </div>
    );
  }

  console.log(data);
  

  return (
    <main className="bg-gray-50 min-h-screen">
      <BlogHeader title="وبلاگ‌ها" />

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
