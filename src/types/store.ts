export type ProductCategory = "chassis" | "parts";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  subtitle: string;
  description: string;
  priceNok: number;
  leadTime: string;
  specs: string[];
  imageGradient: string;
  imagePath?: string;
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type OrderRequest = {
  customerName: string;
  email: string;
  phone: string;
  company?: string;
  note?: string;
  items: CartItem[];
};
