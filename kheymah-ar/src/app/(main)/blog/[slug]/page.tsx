import { generateSeoMetadata } from "@/utils/seo";
import { fetchBlogBySlug } from "@/libs/api/blogFetcher";
import BlogDetailHeader from "@/components/blog/BlogDetailHeader";
import BlogMetaInfo from "@/components/blog/BlogMetaInfo";
import BlogContent from "@/components/blog/BlogContent";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    return {
      title: "المقال غير موجود",
      description: "نعتذر، هذا المقال غير متوفر في الموقع.",
    };
  }

  return generateSeoMetadata({
    title: `${blog.title}`,
    description: blog.short_description || `مقال عن ${blog.title}`,
    url: `https://kheymah.com/blog/${slug}`,
    images: [
      {
        url: blog.image,
        alt: blog.title,
        width: 800,
        height: 600,
      },
    ],
    type: "article",
    locale: "ar_AR",
    publishedTime: blog.created_at,
    modifiedTime: blog.updated_at,
    authors: ["خيمة سراي مريم‌آبادي"],
    keywords: blog.tags || [],
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    return (
      <div className="text-center py-12" dir="rtl" lang="ar">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          المقال غير موجود
        </h1>

        <p className="text-gray-600">
          نعتذر، المقال الذي تبحث عنه غير متوفر في الموقع.
        </p>
      </div>
    );
  }

  return (
    <article className="bg-white" dir="rtl" lang="ar">
      <BlogDetailHeader title={blog.title} image={blog.image} />

      <div className="container mx-auto px-4 py-8 bg-[#fbfbfb] md:p-[100px] mb-[38px]">
        <BlogMetaInfo
          date={blog.created_at_jalali}
          views={blog.view}
          author={blog.author || "خيمة سراي مريم‌آبادي"}
        />

        <BlogContent content={blog.content} />

        {/* <div className="mt-12 border-t border-gray-200 pt-8">
          <RelatedBlogs currentBlogId={blog.id} categoryId={blog.category.id} />
        </div> */}
      </div>
    </article>
  );
}
