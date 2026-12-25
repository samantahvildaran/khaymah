"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { CartItem, Product, Price } from "@/types/product";

interface CartContextType {
  cartItems: CartItem[];
  loading: boolean;
  error: string | null;
  totalPrice: number;
  addItem: (product: Product, selectedPrice: Price, quantity: number) => void;
  removeItem: (productId: number, priceId: number) => void;
  updateQuantity: (
    productId: number,
    priceId: number,
    newQuantity: number,
  ) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "my_ecom_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const saveCartToLocalStorage = (items: CartItem[]) => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      setError(null);
    } catch (e) {
      console.error("Failed to save cart to local storage", e);
      setError("حدث خطأ أثناء حفظ سلة التسوق.");
    }
  };

  const loadCartFromLocalStorage = () => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      setError(null);
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (e) {
      console.error("Failed to load cart from local storage", e);
      setError("حدث خطأ أثناء تحميل سلة التسوق.");
      return [];
    }
  };

  useEffect(() => {
    setLoading(true);
    const initialCart = loadCartFromLocalStorage();
    setCartItems(initialCart);
    setLoading(false);

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY) {
        try {
          setCartItems(event.newValue ? JSON.parse(event.newValue) : []);
          setError(null);
        } catch (e) {
          console.error("Failed to parse cart from storage event", e);
          setError("حدث خطأ أثناء مزامنة سلة التسوق.");
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const addItem = (
    product: Product,
    selectedPrice: Price,
    quantity: number,
  ) => {
    console.log(product);

    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (item) => item.id === product.id && item.priceId === selectedPrice.id,
      );

      let updatedItems: CartItem[];
      if (existingItemIndex > -1) {
        updatedItems = prevItems.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      } else {
        const newItem: CartItem = {
          id: product.id,
          title: product.title,
          image: product.image,
          quantity: quantity,
          price: selectedPrice,
          priceId: selectedPrice.id,
          slug: product.slug,
        };
        updatedItems = [...prevItems, newItem];
      }

      saveCartToLocalStorage(updatedItems);
      return updatedItems;
    });
  };

  const removeItem = (productId: number, priceId: number) => {
    setCartItems((prevItems) => {
      const updatedItems = prevItems.filter(
        (item) => !(item.id === productId && item.priceId === priceId),
      );
      saveCartToLocalStorage(updatedItems);
      return updatedItems;
    });
  };

  const updateQuantity = (
    productId: number,
    priceId: number,
    newQuantity: number,
  ) => {
    const quantity = Math.max(0, newQuantity);
    setCartItems((prevItems) => {
      const updatedItems = prevItems
        .map((item) =>
          item.id === productId && item.priceId === priceId
            ? { ...item, quantity: quantity }
            : item,
        )
        .filter((item) => item.quantity > 0);

      saveCartToLocalStorage(updatedItems);
      return updatedItems;
    });
  };

  const totalPrice = cartItems?.reduce(
    (total, item) => total + (item.price?.price || 0) * item.quantity,
    0,
  );

  const contextValue = {
    cartItems,
    loading,
    error,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
  };

  return (
    <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("يجب استخدام useCart داخل CartProvider");
  }
  return context;
}
