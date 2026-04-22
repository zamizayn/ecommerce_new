export type Category = "Footwear" | "Equipment" | "Apparel" | "Recovery";

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  gallery: string[];
  rating: number;
  reviewsCount: number;
  isTrending?: boolean;
  isBestSeller?: boolean;
  onSale?: boolean;
  salePrice?: number;
  variants: {
    name: string;
    options: string[];
  }[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}
