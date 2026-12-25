import {
  BlogPost,
  BlogApiResponse,
  Pagination,
  RelatedBlog,
  SingleBlogApiResponse,
  Blog,
} from "@/types/blogTypes";

export const fetchBlogs = async (
  page: number = 1
): Promise<{
  data: BlogPost[];
  pagination: Pagination;
}> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/posts?page=${page}&per_page=12`,
      {
        // next: {
        // tags: ["blogs"],
        // revalidate: 3600,
        // },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch blogs");
    }

    const data: BlogApiResponse = await response.json();

    return {
      data: data.result.data,
      pagination: {
        current_page: data.result.meta.current_page,
        last_page: data.result.meta.last_page,
        links: data.result.meta.links,
      },
    };
  } catch (error) {
    console.error("Error fetching blogs:", error);
    throw error;
  }
};
export const fetchBlogBySlug = async (slug: string): Promise<Blog | null> => {
  try {
    console.log(`${process.env.NEXT_PUBLIC_API_BASE_URL}/posts/${slug}`);

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/posts/${slug}`,
      {
        // next: {
        // tags: [`blog-${slug}`],
        // revalidate: 3600,
        // },
      }
    );
    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error("Failed to fetch blog");
    }

    const data: SingleBlogApiResponse = await response.json();
    return data.result;
  } catch (error) {
    console.error("Error fetching blog:", error);
    return null;
  }
};

export const fetchRelatedBlogs = async (
  currentBlogId: number,
  categoryId: number,
  limit: number = 3
): Promise<RelatedBlog[]> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/posts/related/${currentBlogId}/${categoryId}?limit=${limit}`,
      {
        // next: {
        // tags: [`related-blogs-${currentBlogId}`],
        // revalidate: 3600,
        // },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch related blogs");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching related blogs:", error);
    return [];
  }
};
