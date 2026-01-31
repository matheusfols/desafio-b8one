"use client";

import { useProductContext } from "@/contexts/products";
import { useCallback, useState } from "react";

const PriceRangeInputs = () => {
  const { filters, setPriceRange } = useProductContext();

  // estado local pra não disparar muitas requests
  const [priceMin, setPriceMin] = useState(filters.priceMin ?? 0);
  const [priceMax, setPriceMax] = useState(filters.priceMax ?? 2000);
  console.log("filters", filters);

  // aplica filtro de preço
  const setPrice = useCallback(
    (priceMin: number, priceMax: number) => {
      console.log("setPriceRange", priceMin, priceMax);
      setPriceMin(priceMin);
      setPriceMax(priceMax);
      setPriceRange(priceMin || null, priceMax || null);
    },
    [setPriceRange]
  );

  return (
    <div className="border-b border-slate-200 dark:border-slate-700 pb-6">
      <h3 className="text-lg font-bold text-text-main dark:text-white mb-4">Faixa de Preço</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm text-text-muted">
          <span>R$ {priceMin}</span>
          <span className="font-medium text-primary">R$ {priceMax}</span>
        </div>
        {/* Price RANGE */}
        <input
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-primary"
          max="2000"
          min="0"
          step="50"
          type="range"
          value={priceMax}
          onChange={(e) => {
            const val = Number(e.target.value);
            setPriceMax(val);
            // se max ficar menor que min, ajusta o min
            if (val < priceMin) setPriceMin(val);
          }}
          onMouseUp={() => setPrice(priceMin, priceMax)}
          onTouchEnd={() => setPrice(priceMin, priceMax)}
        />
        {/* Price RANGE INPUTS */}
        <div className="flex items-center gap-2">
          <div className="relative w-full">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <span className="text-slate-500 sm:text-xs">R$</span>
            </div>
            <input
              className="block w-full rounded-md border-0 py-1.5 pl-8 pr-2 text-text-main ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 dark:bg-slate-800 dark:ring-slate-700 dark:text-white"
              placeholder="Min"
              type="number"
              min={0}
              max={priceMax}
              onChange={(e) => setPrice(Number(e.target.value) || 0, priceMax)}
              value={priceMin || ""}
            />
          </div>
          <span className="text-text-muted">-</span>
          <div className="relative w-full">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <span className="text-slate-500 sm:text-xs">R$</span>
            </div>
            <input
              className="block w-full rounded-md border-0 py-1.5 pl-8 pr-2 text-text-main ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 dark:bg-slate-800 dark:ring-slate-700 dark:text-white"
              placeholder="Max"
              type="number"
              min={priceMin}
              max={2000}
              onChange={(e) => setPrice(priceMin, Number(e.target.value) || 2000)}
              value={priceMax || ""}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceRangeInputs;
