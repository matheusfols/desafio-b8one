"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getProducts } from "@/services/api";
import { useProductContext } from "@/contexts/products";
import { useDebounce } from "./useDebounce";
import { ProductsParams } from "@/types/api";

const LIMIT = 6;

export function useFilteredProducts() {
  const { filters } = useProductContext();
  const debouncedSearch = useDebounce(filters.search, 300);

  const query = useInfiniteQuery({
    queryKey: ["products", debouncedSearch, filters.categoryId, filters.priceMin, filters.priceMax],
    queryFn: async ({ pageParam = 0 }) => {
      const params: ProductsParams = {
        offset: pageParam,
        limit: LIMIT,
      };

      if (debouncedSearch) params.title = debouncedSearch;
      if (filters.categoryId !== null) params.categoryId = filters.categoryId;
      if (filters.priceMin !== null) params.price_min = filters.priceMin;
      if (filters.priceMax !== null) params.price_max = filters.priceMax;

      return getProducts(params);
    },
    getNextPageParam: (lastPage, allPages) => {
      // se retornou menos que o limit, não tem mais páginas
      if (lastPage.length < LIMIT) return undefined;
      // próximo offset
      return allPages.length * LIMIT;
    },
    initialPageParam: 0,
    staleTime: 5 * 60 * 1000,
  });

  // junta todos os produtos de todas as páginas
  const products = query.data?.pages.flat() ?? [];

  return {
    products,
    isLoading: query.isLoading,
    isFetchingNextPage: query.isFetchingNextPage,
    hasNextPage: query.hasNextPage,
    fetchNextPage: query.fetchNextPage,
    error: query.error,
  };
}
