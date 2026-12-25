import { BlogPost } from "@/types/blogTypes";
import Image from "next/image";
import Link from "next/link";

interface BlogCardProps {
  blog: BlogPost;
}

const BlogCard = ({ blog }: BlogCardProps) => {
  return (
    <article
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 relative pb-14"
      dir="ltr"
    >
      <Link href={`/blog/${blog.slug}`} className="block">
        <div className="relative h-52 w-full">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            priority={false}
            unoptimized={true}
          />
        </div>
      </Link>

      <div className="p-4 flex flex-col h-full">
        <h2 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 text-left">
          <span className="hover:text-cyan-600">{blog.title}</span>
        </h2>

        <div className="flex justify-between items-center text-sm text-gray-500">
          <time dateTime={blog.created_at_jalali}>
            Publication Date:
            {" " + blog.created_at_jalali?.split("-").join("/")}
          </time>
          {/* <span>{blog.view} views</span>  */}
        </div>
        <div className="absolute bottom-4 w-full left-[50%] -translate-x-[50%] px-4">
          <Link
            // target="_blank"
            href={`/blog/${blog.slug}`}
            className="inline-block text-center px-4 py-2 text-sm text-white bg-[#818181] rounded-lg hover:bg-[#ddc181] transition-colors w-full"
            aria-label={`Read article ${blog.title}`}
          >
            Read
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
