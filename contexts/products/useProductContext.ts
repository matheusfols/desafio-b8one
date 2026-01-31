"use client";

import { useContext } from "react";
import { ProductContext } from "./ProductContext";
import { ProductContextValue } from "./types";

export function useProductContext(): ProductContextValue {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error("useProductContext precisa estar dentro do ProductProvider");
  }

  return context;
}
