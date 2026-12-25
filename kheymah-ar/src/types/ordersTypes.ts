interface OrderItemProduct {
  id: number;
  title: string;
  title_en: string;
  price: number;
  regular_price: number | null;
  sale_price: number;
  slug: string;
  image: string;
  category: string;
  published_date: string;
  is_available: boolean;
}

interface OrderItem {
  id: number;
  title: string;
  price: number;
  real_price: number;
  quantity: number;
  discount: number;
  product: OrderItemProduct;
}

export interface Order {
  id: number;
  name: string;
  mobile: string;
  province: string;
  city: string;
  postal_code: string;
  address: string;
  description: string;
  shipping_cost: number;
  price: number;
  status: string;
  status_text: string;
  shipping_status: string;
  shipping_status_text: string;
  created_at: string;
  created_at_jalali: string;
  discount_amount: number;
  items: OrderItem[];
}
