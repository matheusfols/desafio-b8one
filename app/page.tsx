import FooterLayout from "@/components/layout/footer";
import HeaderLayout from "@/components/layout/header";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description: "Bem-vindo à LojaModern - Sua loja online com os melhores produtos.",
};

export default function Home() {
  return (
    <>
      <HeaderLayout />
      <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        <div className="max-w-[800px] animate-in fade-in duration-700">
          <h1 className="text-[#0d161b] dark:text-white tracking-tight text-[48px] md:text-[64px] font-black leading-tight pb-8">
            Bem-vindo à nossa loja
          </h1>

          <div className="flex justify-center">
            <Link
              href="/ofertas"
              title="Ofertas da Semana"
              className="flex min-w-[280px] md:min-w-[320px] h-16 cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-primary text-white text-lg font-bold leading-normal tracking-wide shadow-xl shadow-primary/20 hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <span className="truncate">Ir para Ofertas da Semana</span>
              <span className="material-symbols-outlined ml-2">arrow_forward</span>
            </Link>
          </div>
        </div>
      </main>
      <FooterLayout />
    </>
  );
}
