import type { Metadata, Viewport } from "next";
import { Anybody, Geologica } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Stage from "@/components/Stage";
import { SITE, MAIL } from "@/lib/work";

const display = Anybody({ variable: "--font-anybody", subsets: ["latin", "latin-ext"], axes: ["wdth"] });
const sans = Geologica({ variable: "--font-geologica", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Burak Kumaş · Web, yazılım, pazarlama",
  description: "Burak Kumaş: web tasarım ve geliştirme, yazılım ürünleri, dijital pazarlama ve SEO. Fikirden yayına, tek elden.",
  metadataBase: new URL(SITE + "/"),
  alternates: { canonical: "./" },
  openGraph: { type: "website", locale: "tr_TR", siteName: "Burak Kumaş", images: [{ url: "og/home.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

// Arama motorları için kişi bilgisi (schema.org Person).
const person = {
  "@context": "https://schema.org", "@type": "Person", name: "Burak Kumaş", url: SITE, email: `mailto:${MAIL}`,
  jobTitle: "Kurucu", worksFor: { "@type": "Organization", name: "Context Root", url: "https://contextroot.com" },
  knowsAbout: ["Web tasarım", "UI/UX", "SEO", "Dijital reklam"],
};
export const viewport: Viewport = { themeColor: "#0b0b0c" };

// Sayfa çizilmeden karar verilir: WebGL2 varsa sahne düzeni, yoksa düz sayfa (yanıp sönme olmaz).
const DETECT = `try{if(document.createElement("canvas").getContext("webgl2"))document.documentElement.dataset.dunya="1"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" suppressHydrationWarning className={`${display.variable} ${sans.variable} antialiased`}>
      <body className="relative min-h-svh font-sans">
        <script dangerouslySetInnerHTML={{ __html: DETECT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <SmoothScroll />
        <Stage />
        <Header />
        {children}
        <footer className="relative flex flex-wrap justify-between gap-4 bg-ink px-5 py-8 text-mute md:px-[2.4vw]">
          <span>© 2026 Burak Kumaş</span>
          <a href="https://contextroot.com/tr/" target="_blank" rel="noopener" className="link">contextroot.com</a>
        </footer>
      </body>
    </html>
  );
}
