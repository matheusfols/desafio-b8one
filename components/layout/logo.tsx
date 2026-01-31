import { LogoLayoutProps } from "@/types/layout/logo";
import Link from "next/link";

const LogoLayout = ({ colorMode }: LogoLayoutProps = {}) => {
  const isDark = colorMode === "dark";

  return (
    <div className="logo-layout flex items-center">
      <Link href="/" title="LojaModern - Home" className="flex gap-3 justify-center items-center">
        <div
          className={`flex size-8 items-center justify-center rounded text-primary ${
            isDark ? "bg-primary/20" : "bg-primary/10 dark:bg-primary/20"
          }`}
        >
          <span className="material-symbols-outlined text-xl">storefront</span>
        </div>
        <span
          className={`text-xl font-bold tracking-tight ${isDark ? "text-white" : "text-text-main dark:text-white"}`}
        >
          LojaModern
        </span>
      </Link>
    </div>
  );
};

export default LogoLayout;
