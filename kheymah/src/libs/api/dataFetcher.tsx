import {
  ApiResponseBrands,
  ApiResponseCategory,
  ApiResponseSizes,
} from "@/types/category";
import {
  AboutUsApiResponse,
  FooterApiResponseSetting,
  LinkApiResponse,
} from "@/types/footerTypes";
import { ApiResponseSetting, MenuItem } from "@/types/headerTypes";
import { SliderApiResponse } from "@/types/homeTypes";
import { API_BASE_URL } from "./axios";
import { ApiResponseAbout } from "@/types/aboutUsTypes";
import {
  ApiResponseNewProducts,
  ApiResponseProducts,
  FetchProductsParams,
} from "@/types/product";
import { ApiResponseBanners } from "@/types/bannerTypes";
import {
  ApiResponseProjects,
  ApiResponseProjectsCategories,
} from "@/types/projectTypes";
import { ApiResponseBlogs } from "@/types/blogTypes";

async function fetcher<T>(
  url: string,
  tags: string[],
  revalidate = 3600,
): Promise<T> {
  console.log("[fetcher] request:", url);

  const response = await fetch(url, {
    next: { tags, revalidate },
    cache: "no-cache",
    headers: {
      Accept: "application/json",
    },
  });

  const text = await response.text().catch(() => "");

  console.log("[fetcher] status:", response.status, "url:", url);

  if (!response.ok) {
    console.error("[fetcher] failed url:", url);
    console.error("[fetcher] body:", text);
    throw new Error(
      `HTTP error! status: ${response.status} | url: ${url} | body: ${text}`,
    );
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Invalid JSON response from ${url} | body: ${text}`);
  }
}
// Settings
export const fetchSettings = async (): Promise<ApiResponseSetting> => {
  return fetcher<ApiResponseSetting>(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/settings`,
    ["settings"],
    3600,
  );
};

// Menus
export const fetchMenus = async (): Promise<{
  result: { data: MenuItem[] };
}> => {
  return fetcher<{ result: { data: MenuItem[] } }>(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/menus`,
    ["menus"],
    3600,
  );
};

// Footer Data
export const fetchFooterData = async (): Promise<FooterApiResponseSetting> => {
  return fetcher<FooterApiResponseSetting>(
    `${API_BASE_URL}/settings`,
    ["footer-settings"],
    3600,
  );
};

// Footer Links
export const fetchFooterLinks = async (): Promise<LinkApiResponse> => {
  return fetcher<LinkApiResponse>(
    `${API_BASE_URL}/links`,
    ["footer-links"],
    3600,
  );
};

// Products with params
export const fetchProducts = async (
  params: FetchProductsParams,
): Promise<ApiResponseProducts> => {
  const url = new URL(`${API_BASE_URL}/products`);
  const { sort_by, category_id, price, brand_ids } = params;

  if (sort_by) url.searchParams.append("sort_by", sort_by);
  if (sort_by) url.searchParams.append("sort_order", "desc");
  if (category_id) url.searchParams.append("category_id", category_id);
  if (brand_ids) url.searchParams.append("brand_ids", brand_ids);
  if (price) {
    const [min, max] = price.split("-");
    if (min) url.searchParams.append("min_price", min);
    if (max) url.searchParams.append("max_price", max);
  }
  console.log(url);

  return fetcher<ApiResponseProducts>(
    url.toString(),
    ["products", `products-${category_id || "all"}`],
    3600,
  );
};

// All Products
export const fetchProducts2 = async (): Promise<ApiResponseProducts> => {
  return fetcher<ApiResponseProducts>(
    `${API_BASE_URL}/products`,
    ["all-products"],
    3600,
  );
};

// About Us
export const fetchAboutUs = async (): Promise<AboutUsApiResponse> => {
  return fetcher<AboutUsApiResponse>(
    `${API_BASE_URL}/about-us`,
    ["about-us"],
    3600,
  );
};

// Slides
export const fetchSlides = async (): Promise<SliderApiResponse> => {
  console.log(`${API_BASE_URL}/sliders`);

  return fetcher<SliderApiResponse>(
    `${API_BASE_URL}/sliders`,
    ["slides"],
    3600,
  );
};

// Categories
export const fetchCategories = async (): Promise<ApiResponseCategory> => {
  return fetcher<ApiResponseCategory>(
    `${API_BASE_URL}/categories`,
    ["categories"],
    3600,
  );
};

// Brands
export const fetchBrands = async (): Promise<ApiResponseBrands> => {
  return fetcher<ApiResponseBrands>(`${API_BASE_URL}/brands`, ["brands"], 3600);
};

// Sizes
export const fetchSizes = async (): Promise<ApiResponseSizes> => {
  return fetcher<ApiResponseSizes>(`${API_BASE_URL}/sizes`, ["sizes"], 3600);
};

// About
export const fetchAbout = async (): Promise<ApiResponseAbout> => {
  return fetcher<ApiResponseAbout>(`${API_BASE_URL}/about-us`, ["about"], 3600);
};

// New Products
export const fetchNewProducts = async (): Promise<ApiResponseNewProducts> => {
  return fetcher<ApiResponseNewProducts>(
    `${API_BASE_URL}/products?sort=newest&limit=10`,
    ["new-products"],
    3600,
  );
};

// Banners
export const fetchBanners = async (): Promise<ApiResponseBanners> => {
  return fetcher<ApiResponseBanners>(
    `${API_BASE_URL}/banners`,
    ["banners"],
    3600,
  );
};

// Projects
export const fetchProjects = async (): Promise<ApiResponseProjects> => {
  return fetcher<ApiResponseProjects>(
    `${API_BASE_URL}/projects`,
    ["projects"],
    3600,
  );
};

// Project Categories
export const fetchProjectsCategories =
  async (): Promise<ApiResponseProjectsCategories> => {
    return fetcher<ApiResponseProjectsCategories>(
      `${API_BASE_URL}/project-categories`,
      ["blogs"],
      3600,
    );
  };

// Blogs
export const fetchBlogs = async (): Promise<ApiResponseBlogs> => {
  return fetcher<ApiResponseBlogs>(
    `${API_BASE_URL}/posts?per_page=20`,
    ["blogs"],
    3600,
  );
};
