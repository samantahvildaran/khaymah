import { Category } from "@/types/category";
import { ApiResponseProducts } from "@/types/product";

export const fetchCategoryBySlug = async (
  slug: string
): Promise<Category | null> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/products/category/${slug}`,
      {
        // next: {
        //   tags: [`category-${slug}`],
        //   revalidate: 3600,
        // },
      }
    );

    if (!response.ok) return null;

    const data = await response.json();
    return data.result;
  } catch (error) {
    console.error("Error fetching category:", error);
    return null;
  }
};

export const fetchCategoryProducts = async (
  slug: string
): Promise<ApiResponseProducts> => {
  try {
    const url = new URL(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/products/category-products/${slug}`
    );

    const response = await fetch(url.toString(), {
      // next: {
      //   tags: [`products-${slug}`],
      //   revalidate: 3600,
      // },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch category products");
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching category products:", error);
    throw error;
  }
};
