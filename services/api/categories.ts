import { Category } from "@/types/api";
import { apiClient } from "./client";

export async function getCategories(): Promise<Category[]> {
  return apiClient<Category[]>("/categories");
}

export async function getCategoryById(id: number): Promise<Category> {
  return apiClient<Category>(`/categories/${id}`);
}
