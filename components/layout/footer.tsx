import LogoLayout from "./logo";

const FooterLayout = () => {
  return (
    <footer
      id="FooterLayout"
      className=" footer-layout bg-background-dark text-slate-300 py-12 border-t border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <LogoLayout colorMode="dark" />
          <div className="footer-layout-links flex flex-wrap justify-center gap-8 text-sm font-medium">
            <a className="footer-layout-link dark:text-white hover:text-primary transition-colors" href="#">
              Sobre Nós
            </a>
            <a className="footer-layout-link dark:text-white hover:text-primary transition-colors" href="#">
              Contato
            </a>
            <a className="footer-layout-link dark:text-white hover:text-primary transition-colors" href="#">
              Termos de Uso
            </a>
            <a className="footer-layout-link dark:text-white hover:text-primary transition-colors" href="#">
              Privacidade
            </a>
          </div>
        </div>
        <div className="footer-layout-bottom mt-8 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p className="footer-layout-bottom-text">
            © {new Date().getFullYear()} LojaModern. Todos os direitos reservados.
          </p>
          <div className="footer-layout-bottom-icons flex gap-4">
            <span className="material-symbols-outlined text-base hover:text-white dark:text-whitecursor-pointer transition-colors">
              thumb_up
            </span>
            <span className="material-symbols-outlined text-base hover:text-white dark:text-whitecursor-pointer transition-colors">
              photo_camera
            </span>
            <span className="material-symbols-outlined text-base hover:text-white dark:text-white cursor-pointer transition-colors">
              public
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterLayout;
