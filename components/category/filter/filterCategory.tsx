"use client";

import { useProductContext } from "@/contexts/products";
import { useCategories } from "@/hooks";
import { useMemo, useState } from "react";
import PriceRangeInputs from "./priceRangeInputs";

const FilterCategory = () => {
  const { filters, setCategoryId } = useProductContext();
  const { data: categories, isLoading } = useCategories();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  /**
   * Renderiza os itens de categoria com base nas categorias obtidas da API
   */
  const caterogyItems = useMemo(() => {
    if (categories && categories.length > 0) {
      return categories.map((category) => (
        <div key={category.id} className="flex items-center">
          <input
            className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
            id={`cat-${category.slug}`}
            name="cat[]"
            type="checkbox"
            checked={filters.categoryId === category.id}
            onChange={() => {
              // se já tá marcado, desmarca (null), senão marca
              const novoValor = filters.categoryId === category.id ? null : category.id;
              setCategoryId(novoValor);
            }}
          />
          <label
            className="ml-3 text-sm text-text-muted hover:text-text-main cursor-pointer"
            htmlFor={`cat-${category.slug}`}
          >
            {category.name}
          </label>
        </div>
      ));
    }
    return null;
  }, [categories, filters.categoryId, setCategoryId]);

  /**
   * Skeleton de loading para as categorias
   */
  const loadingSkeleton = (
    <div className="animate-pulse space-y-3">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center">
          <div className="h-4 w-4 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="ml-3 h-4 w-24 rounded bg-slate-200 dark:bg-slate-700" />
        </div>
      ))}
    </div>
  );

  /**
   * Conteúdo do filtro (reutilizado no desktop e mobile)
   */
  const filterContent = (
    <div className="space-y-8">
      {isLoading ? (
        <div className="border-b border-slate-200 dark:border-slate-700 pb-6">
          <h3 className="text-lg font-bold text-text-main dark:text-white mb-4">Categorias</h3>
          {loadingSkeleton}
        </div>
      ) : (
        categories &&
        categories.length > 0 && (
          <div className="border-b border-slate-200 dark:border-slate-700 pb-6">
            <h3 className="text-lg font-bold text-text-main dark:text-white mb-4">Categorias</h3>
            <div className="space-y-3">{caterogyItems}</div>
          </div>
        )
      )}
      <PriceRangeInputs />
    </div>
  );

  return (
    <>
      {/* Botão Mobile para abrir filtro */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"
            />
          </svg>
          Filtrar
        </button>
      </div>

      {/* Drawer Mobile */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Overlay */}
          <div className="fixed inset-0 bg-black/50 transition-opacity" onClick={() => setIsMobileOpen(false)} />

          {/* Drawer */}
          <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-white dark:bg-slate-900 shadow-xl p-6 overflow-y-auto">
            {/* Header do Drawer */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-text-main dark:text-white">Filtros</h2>
              <button
                onClick={() => setIsMobileOpen(false)}
                className="p-2 text-text-muted hover:text-text-main dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Conteúdo do Filtro */}
            {filterContent}

            {/* Botão de aplicar (fecha o drawer) */}
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setIsMobileOpen(false)}
                className="w-full py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Aplicar Filtros
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filtro Desktop */}
      <aside className="hidden lg:block lg:col-span-1 pr-4">{filterContent}</aside>
    </>
  );
};

export default FilterCategory;
