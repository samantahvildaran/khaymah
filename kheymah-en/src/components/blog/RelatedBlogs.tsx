import Link from "next/link";
import Image from "next/image";
import { fetchRelatedBlogs } from "@/libs/api/blogFetcher";

interface RelatedBlogsProps {
  currentBlogId: number;
  categoryId: number;
}

const RelatedBlogs = async ({
  currentBlogId,
  categoryId,
}: RelatedBlogsProps) => {
  const relatedBlogs = await fetchRelatedBlogs(currentBlogId, categoryId);

  if (!relatedBlogs || relatedBlogs.length === 0) return null;

  return (
    <section aria-labelledby="related-blogs" dir="ltr">
      <h2
        id="related-blogs"
        className="text-xl font-bold text-gray-900 mb-6 text-left"
      >
        Related Articles
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedBlogs.map((blog) => (
          <article key={blog.id} className="group">
            <Link
              href={`/blog/${blog.slug}`}
              className="block hover:opacity-90 transition-opacity"
            >
              <div className="relative h-48 mb-3 rounded-lg overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  unoptimized={true}
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 group-hover:text-cyan-600 transition-colors text-left">
                {blog.title}
              </h3>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
};

export default RelatedBlogs;
