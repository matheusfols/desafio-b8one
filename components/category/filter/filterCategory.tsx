"use client";

import { useProductContext } from "@/contexts/products";
import { useCategories } from "@/hooks";
import { useMemo } from "react";
import PriceRangeInputs from "./priceRangeInputs";

const FilterCategory = () => {
  const { filters, setCategoryId } = useProductContext();
  const { data: categories } = useCategories();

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

  return (
    <aside className="hidden lg:block lg:col-span-1 space-y-8 pr-4">
      {categories && categories.length > 0 && (
        <div className="border-b border-slate-200 dark:border-slate-700 pb-6">
          <h3 className="text-lg font-bold text-text-main dark:text-white mb-4">Categorias</h3>
          <div className="space-y-3">{caterogyItems}</div>
        </div>
      )}
      <PriceRangeInputs />
    </aside>
  );
};

export default FilterCategory;
