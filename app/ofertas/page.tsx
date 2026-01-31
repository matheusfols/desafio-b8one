import BannerCategory from "@/components/banner/bannerCategory";
import FilterCategory from "@/components/category/filter/filterCategory";
import ShelfList from "@/components/category/shelf/shelf-list/shelfList";
import FooterLayout from "@/components/layout/footer";
import HeaderLayout from "@/components/layout/header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ofertas da Semana",
  description: "Descontos de até 50% em produtos selecionados para renovar seu estilo e sua casa.",
};

export default function Ofertas() {
  return (
    <>
      <HeaderLayout />
      {/* Banner Section */}
      <BannerCategory
        title="Ofertas da Semana"
        alt="Ofertas da Semana Banner"
        fileName="banner-offertas-da-semana.png"
      />
      <main className="flex-1 pb-20 pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
          <div className="lg:grid lg:grid-cols-4 lg:gap-x-8 xl:grid-cols-4">
            {/* Filter Section */}
            <FilterCategory />
            {/* Product Section */}
            <ShelfList />
          </div>
        </div>
      </main>
      <FooterLayout />
    </>
  );
}
