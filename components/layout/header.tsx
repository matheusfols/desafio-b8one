import LogoLayout from "./logo";
import MenuHeader from "./menu";

const HeaderLayout = () => {
  return (
    <header
      id="HeaderLayout"
      className="header-layout sticky top-0 z-50 w-full border-b border-[#e7eef3] bg-white/80 dark:bg-background-dark/80 backdrop-blur-md"
    >
      <div className="header-layout-container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <LogoLayout />
        <MenuHeader />
      </div>
    </header>
  );
};

export default HeaderLayout;
