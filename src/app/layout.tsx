import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Backdrop from "@/components/Backdrop";

const grotesk = Schibsted_Grotesk({ variable: "--font-grotesk", subsets: ["latin", "latin-ext"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Burak Kumaş · Web, yazılım, pazarlama",
  description: "Burak Kumaş: web tasarım ve geliştirme, yazılım ürünleri, dijital pazarlama ve SEO. Fikirden yayına, tek elden.",
};
export const viewport: Viewport = { themeColor: "#050606" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${grotesk.variable} ${mono.variable} antialiased`}>
      <body className="min-h-svh font-sans">
        <SmoothScroll />
        <Backdrop />
        <Header />
        {children}
        <footer className="flex justify-between border-t border-line px-5 py-7 font-mono text-[11px] uppercase tracking-[0.14em] text-mute md:px-10">
          <span>© 2026 Burak Kumaş</span>
          <a href="https://contextroot.com/tr/" target="_blank" rel="noopener" className="transition-colors hover:text-fg">contextroot.com</a>
        </footer>
      </body>
    </html>
  );
}
