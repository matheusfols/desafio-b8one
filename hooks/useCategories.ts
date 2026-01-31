"use client";

import { useQuery } from "@tanstack/react-query";
import { getCategories } from "@/services/api";

export const CATEGORIES_KEY = "categories";

export function useCategories() {
  return useQuery({
    queryKey: [CATEGORIES_KEY],
    queryFn: getCategories,
    staleTime: 10 * 60 * 1000, // 10min - categorias mudam pouco
  });
}
