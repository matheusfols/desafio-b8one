import Image from "next/image";
import { Product } from "@/types/api";

interface ShelfItemProps {
  product: Product;
}

const ShelfItem = ({ product }: ShelfItemProps) => {
  // pega primeira imagem ou usa placeholder
  const imageUrl = product.images?.[0] || "/images/products/product-1.png";

  // formata preço pra BRL
  const preco = product.price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-soft hover:shadow-lift transition-all duration-300 hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-900 group-hover:opacity-100">
        <Image
          src={imageUrl}
          alt={product.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs text-text-muted mb-1">{product.category?.name}</p>
        <h3 className="text-lg font-semibold text-text-main dark:text-white line-clamp-2">
          <a href="#">
            <span aria-hidden="true" className="absolute inset-0"></span>
            {product.title}
          </a>
        </h3>
        <p className="mt-1 text-sm text-text-muted line-clamp-2">{product.description}</p>
        <div className="mt-4 flex flex-1 flex-col justify-end">
          <p className="text-xl font-bold text-primary">{preco}</p>
          <button className="mt-4 w-full rounded-lg bg-primary py-2.5 text-center text-sm font-bold text-white transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 z-20 relative">
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShelfItem;
