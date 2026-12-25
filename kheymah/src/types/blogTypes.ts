export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  short_description?: string;
  category: {
    id: number;
    title: string;
    slug: string;
  };
  image: string;
  view: number;
  created_at: string;
  created_at_jalali: string;
}
export interface Pagination {
  current_page: number;
  last_page: number;
  links: {
    url: string | null;
    label: string;
    active: boolean;
  }[];
}
export interface BlogsProps {
  posts: BlogPost[];
}

export interface ApiResponseBlogs {
  result: {
    data: BlogPost[];
  };
  status: "success" | "error";
}
export interface BlogApiResponse {
  result: {
    data: BlogPost[];
    meta: {
      current_page: number;
      last_page: number;
      links: {
        url: string | null;
        label: string;
        active: boolean;
      }[];
    };
  };
}
export interface RelatedBlog {
  id: number;
  title: string;
  slug: string;
  image: string;
}
export interface Blog {
  id: number;
  title: string;
  slug: string;
  short_description?: string;
  content: string;
  category: {
    id: number;
    title: string;
    slug: string;
  };
  image: string;
  view: number;
  created_at: string;
  created_at_jalali: string;
  updated_at?: string;
  author?: string;
  tags?: string[];
}

export interface SingleBlogApiResponse {
  success: boolean;
  message: string | null;
  result: Blog;
}
