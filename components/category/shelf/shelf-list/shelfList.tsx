"use client";

import { useFilteredProducts } from "@/hooks";
import Pagination from "@/components/pagination/pagination";
import ShelfItem from "../shelf-item/shelfItem";

const ShelfList = () => {
  const { products, isLoading, error } = useFilteredProducts();

  if (isLoading && products.length === 0) {
    return (
      <div className="lg:col-span-3 flex items-center justify-center py-20">
        <span className="material-symbols-outlined animate-spin text-4xl text-primary">progress_activity</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="lg:col-span-3 flex flex-col items-center justify-center py-20 text-center">
        <span className="material-symbols-outlined text-4xl text-red-500 mb-2">error</span>
        <p className="text-text-muted">Erro ao carregar produtos</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="lg:col-span-3 flex flex-col items-center justify-center py-20 text-center">
        <span className="material-symbols-outlined text-4xl text-text-muted mb-2">inventory_2</span>
        <p className="text-text-muted">Nenhum produto encontrado</p>
      </div>
    );
  }

  return (
    <div className="lg:col-span-3">
      <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
        {products.map((product) => (
          <ShelfItem key={product.id} product={product} />
        ))}
      </div>
      <Pagination />
    </div>
  );
};

export default ShelfList;
