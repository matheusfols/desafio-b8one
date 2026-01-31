"use client";

import { useFilteredProducts } from "@/hooks";

const Pagination = () => {
  const { hasNextPage, fetchNextPage, isFetchingNextPage } = useFilteredProducts();

  if (!hasNextPage) return null;

  return (
    <div className="mt-12 flex justify-center">
      <button
        onClick={() => fetchNextPage()}
        disabled={isFetchingNextPage}
        className="flex items-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isFetchingNextPage ? (
          <>
            <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span>
            Carregando...
          </>
        ) : (
          <>
            <span className="material-symbols-outlined text-lg">expand_more</span>
            Carregar mais produtos
          </>
        )}
      </button>
    </div>
  );
};

export default Pagination;
