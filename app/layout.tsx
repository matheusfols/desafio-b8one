/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "LojaModern",
    template: "%s | LojaModern",
  },
  description: "Sua loja online com os melhores produtos e ofertas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`light ${inter.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
        />
      </head>
      <body className="bg-background-light dark:bg-background-dark text-text-main dark:text-white antialiased selection:bg-primary/20 selection:text-primary">
        <Providers>
          <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">{children}</div>
        </Providers>
      </body>
    </html>
  );
}
