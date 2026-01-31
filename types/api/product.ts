export interface Category {
  id: number;
  name: string;
  image: string;
  slug: string;
}

export interface Product {
  id: number;
  title: string;
  slug: string;
  price: number;
  description: string;
  category: Category;
  images: string[];
  creationAt?: string;
  updatedAt?: string;
}

export interface ProductsParams {
  offset?: number;
  limit?: number;
  title?: string;
  price_min?: number;
  price_max?: number;
  categoryId?: number;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
}
