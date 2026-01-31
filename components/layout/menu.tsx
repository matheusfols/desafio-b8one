"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const MenuHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const linksMenus = [
    { title: "Home", href: "/", target: "_self" },
    { title: "Ofertas da Semana", href: "/ofertas", target: "_self" },
  ];

  // Bloqueia scroll do body quando menu está aberto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Menu Desktop */}
      <nav className="header-layout-nav hidden md:flex items-center gap-8">
        {linksMenus.map((link, index) => (
          <Link
            key={index}
            className={`header-layout-nav-link text-sm font-medium ${
              link.title === "Ofertas"
                ? "text-primary"
                : "text-text-muted hover:text-primary dark:text-white transition-colors"
            }`}
            href={link.href}
            title={link.title}
            target={link.target}
          >
            {link.title}
          </Link>
        ))}
      </nav>

      {/* Menu Mobile */}
      <div className="md:hidden">
        {/* Botão Menu Mobile */}
        {!isMenuOpen && (
          <button
            className="header-layout-menu-button text-text-main dark:text-white cursor-pointer"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
          >
            <span className="header-layout-menu-button-icon material-symbols-outlined">
              {isMenuOpen ? "close" : "menu"}
            </span>
          </button>
        )}

        {/* Overlay para fechar menu */}
        {isMenuOpen && <div className="fixed inset-0 bg-black/50 z-40" onClick={closeMenu} aria-hidden="true" />}

        {/* Menu Mobile Drawer */}
        <nav
          className={`fixed inset-0 h-screen w-screen bg-white dark:bg-gray-900 z-50 shadow-xl transform transition-transform duration-300 ease-in-out overflow-y-auto overscroll-contain ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          aria-label="Menu mobile"
        >
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <span className="text-lg font-semibold text-text-main dark:text-white">Menu</span>
            <button
              className="text-text-main dark:text-white cursor-pointer"
              onClick={closeMenu}
              aria-label="Fechar menu"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <div className="flex flex-col p-4 gap-4">
            {linksMenus.map((link, index) => (
              <Link
                key={index}
                className="text-base font-medium text-text-muted hover:text-primary dark:text-white transition-colors py-2"
                href={link.href}
                title={link.title}
                onClick={closeMenu}
              >
                {link.title}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
};

export default MenuHeader;
