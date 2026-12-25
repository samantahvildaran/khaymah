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
      title: "Article Not Found",
      description: "We are sorry, this article is not available on the site.",
    };
  }

  return generateSeoMetadata({
    title: `${blog.title}`,
    description: blog.short_description || `An article about ${blog.title}`,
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
    publishedTime: blog.created_at,
    modifiedTime: blog.updated_at,
    authors: ["Maryam Abadi Tent House"],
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
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Article Not Found
        </h1>
        <p className="text-gray-600">
          We are sorry, the article you are looking for is not available on the
          site.
        </p>
      </div>
    );
  }

  return (
    <article className="bg-white">
      <BlogDetailHeader title={blog.title} image={blog.image} />

      <div className="container mx-auto px-4 py-8 bg-[#fbfbfb] md:p-[100px] mb-[38px]">
        <BlogMetaInfo
          date={blog.created_at_jalali}
          views={blog.view}
          author={blog.author || "Maryam Abadi Tent House"}
        />

        <BlogContent content={blog.content} />
      </div>
    </article>
  );
}
