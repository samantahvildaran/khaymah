/* eslint-disable @typescript-eslint/no-explicit-any */
export interface Category {
  id: number;
  title: string;
  slug: string;
  background_image: string;
  image: string | null;
  category_id: number | null;
  categories: any[];
  products_count: number;
}
export interface Brands {
  description: string | null;
  id: number;
  image: null | string;
  name: string;
  slug: string;
}

export interface ApiResponseCategory {
  success: boolean;
  message: string | null;
  result: {
    data: Category[];
  };
}
export interface ApiResponseBrands {
  success: boolean;
  message: string | null;
  result: {
    data: Brands[];
  };
}
export interface ApiResponseSizes {
  success: boolean;
  message: string | null;
  result: {
    data: Brands[];
  };
}
