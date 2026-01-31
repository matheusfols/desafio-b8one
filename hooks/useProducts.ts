"use client";

import { useQuery } from "@tanstack/react-query";
import { getProducts, getAllProducts } from "@/services/api";
import { ProductsParams } from "@/types/api";

export const PRODUCTS_KEY = "products";

export function useProducts(params?: ProductsParams) {
  return useQuery({
    queryKey: [PRODUCTS_KEY, params],
    queryFn: () => getProducts(params),
    staleTime: 5 * 60 * 1000, // 5min
  });
}

export function useAllProducts() {
  return useQuery({
    queryKey: [PRODUCTS_KEY, "all"],
    queryFn: getAllProducts,
    staleTime: 5 * 60 * 1000,
  });
}
