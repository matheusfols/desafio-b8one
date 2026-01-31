import { Product, ProductsParams } from "@/types/api";
import { apiClient } from "./client";

export async function getProducts(params?: ProductsParams): Promise<Product[]> {
  const searchParams = new URLSearchParams();

  if (params?.offset !== undefined) {
    searchParams.append("offset", params.offset.toString());
  }
  if (params?.limit !== undefined) {
    searchParams.append("limit", params.limit.toString());
  }
  if (params?.title) {
    searchParams.append("title", params.title);
  }
  if (params?.price_min !== undefined) {
    searchParams.append("price_min", params.price_min.toString());
    if (params?.price_max === undefined) {
      searchParams.append("price_max", "9999");
    }
  }
  if (params?.price_max !== undefined) {
    if (params?.price_min === undefined) {
      searchParams.append("price_min", "0");
    }
    searchParams.append("price_max", params.price_max.toString());
  }
  if (params?.categoryId !== undefined) {
    searchParams.append("categoryId", params.categoryId.toString());
  }
  console.log("params", params);
  console.log("searchParams", searchParams);

  const queryString = searchParams.toString();
  const endpoint = `/products${queryString ? `?${queryString}` : ""}`;

  return apiClient<Product[]>(endpoint);
}

export async function getProductById(id: number): Promise<Product> {
  return apiClient<Product>(`/products/${id}`);
}

export async function getProductBySlug(slug: string): Promise<Product> {
  return apiClient<Product>(`/products/slug/${slug}`);
}

export async function getAllProducts(): Promise<Product[]> {
  return apiClient<Product[]>("/products");
}
