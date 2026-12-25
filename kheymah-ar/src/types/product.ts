import { Category } from "./category";

export interface Price {
  id: number;
  price: number;
  regular_price: number;
  sale_price: number;
  discount: number;
  cart_max: number;
  cart_min: number;
  stock: number;
  attributes: {
    id: number;
    name: string;
    value: string;
    group: {
      id: number;
      name: string;
      type: string;
    };
  }[];
}

export type Product = {
  id: number;
  title: string;
  title_en: string;
  slug: string;
  image: string;
  unit: string;
  current_stock: string;
  price: number;
  regular_price: number;
  sale_price: number;
  description: string;
  short_description: string;
  category: Category;
  images: { id: number; image: string; ordering: number }[];
  is_available: boolean;
  prices: Price[];
  specificationGroups?: {
    id: number;
    name: string;
    specifications: {
      id: number;
      name: string;
      value: string;
    }[];
  }[];
};

export interface ApiResponseProducts {
  success: boolean;
  message: string | null;
  result: {
    data: Product[];
  };
}
export interface ApiResponseNewProducts {
  success: boolean;
  message: string | null;
  result: {
    data: Product[];
  };
}
export interface FetchProductsParams {
  sort_by?: string;
  category_id?: string;
  brand_ids?: string;
  price?: string;
}
export interface CartItem {
  id: number;
  title: string;
  image: string;
  quantity: number;
  price: Price;
  priceId: number;
  slug: string;
}
