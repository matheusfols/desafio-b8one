"use client";

import { createContext, useCallback, useMemo, useState, ReactNode } from "react";
import { ProductContextValue, ProductFilters, PaginationState, DEFAULT_FILTERS, DEFAULT_PAGINATION } from "./types";

export const ProductContext = createContext<ProductContextValue | null>(null);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<ProductFilters>(DEFAULT_FILTERS);
  const [pagination, setPagination] = useState<PaginationState>(DEFAULT_PAGINATION);

  // volta pra primeira página quando muda filtro
  const setSearch = useCallback((search: string) => {
    setFilters((prev) => ({ ...prev, search }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const setCategoryId = useCallback((categoryId: number | null) => {
    setFilters((prev) => ({ ...prev, categoryId }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const setPriceRange = useCallback((min: number | null, max: number | null) => {
    setFilters((prev) => ({ ...prev, priceMin: min, priceMax: max }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const setPage = useCallback((page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  }, []);

  const setLimit = useCallback((limit: number) => {
    setPagination((prev) => ({ ...prev, limit, page: 1 }));
  }, []);

  const setTotal = useCallback((total: number) => {
    setPagination((prev) => ({ ...prev, total }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setPagination(DEFAULT_PAGINATION);
  }, []);

  const value = useMemo<ProductContextValue>(
    () => ({
      filters,
      pagination,
      setSearch,
      setCategoryId,
      setPriceRange,
      setPage,
      setLimit,
      setTotal,
      resetFilters,
    }),
    [filters, pagination, setSearch, setCategoryId, setPriceRange, setPage, setLimit, setTotal, resetFilters]
  );

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}
