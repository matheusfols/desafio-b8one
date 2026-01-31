export interface ProductFilters {
  search: string;
  categoryId: number | null;
  priceMin: number | null;
  priceMax: number | null;
}

export interface PaginationState {
  page: number;
  limit: number;
  total: number;
}

export interface ProductContextState {
  filters: ProductFilters;
  pagination: PaginationState;
}

export interface ProductContextActions {
  setSearch: (search: string) => void;
  setCategoryId: (categoryId: number | null) => void;
  setPriceRange: (min: number | null, max: number | null) => void;
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  setTotal: (total: number) => void;
  resetFilters: () => void;
}

export interface ProductContextValue extends ProductContextState, ProductContextActions {}

export const DEFAULT_FILTERS: ProductFilters = {
  search: "",
  categoryId: null,
  priceMin: null,
  priceMax: null,
};

export const DEFAULT_PAGINATION: PaginationState = {
  page: 1,
  limit: 6,
  total: 0,
};
