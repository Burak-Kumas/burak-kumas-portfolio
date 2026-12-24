"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT_URL, MAIL } from "@/lib/work";

const NAV = [["İşler", "/isler"], ["Hizmetler", "/#hizmetler"], ["Hakkımda", "/#hakkimda"]];
// Ana sayfadayken düz bağlantı: tarayıcının hashchange olayı paneli açar.
const Go = ({ home, href, ...p }: React.ComponentProps<"a"> & { home: boolean; href: string }) => home && href.startsWith("/#") ? <a {...p} href={href.slice(1)} /> : <Link {...p} href={href} />;

// Aşağı kaydırınca çekilir, yukarı kaydırınca zeminiyle geri gelir; başlıkların üstüne binmez.
export default function Header() {
  const [s, set] = useState({ top: true, hidden: false });
  const menu = useRef<HTMLDialogElement>(null), home = usePathname() === "/";
  useEffect(() => {
    let last = scrollY;
    const f = () => {
      const y = scrollY, top = y < 40;
      if (!top && Math.abs(y - last) < 6) return;
      const hidden = !top && y > last; last = y;
      set(p => (p.top === top && p.hidden === hidden ? p : { top, hidden }));
    };
    const id = requestAnimationFrame(f); // sayfa ortasında yenilenirse zemin gelsin
    addEventListener("scroll", f, { passive: true });
    return () => { cancelAnimationFrame(id); removeEventListener("scroll", f); };
  }, []);
  const close = () => menu.current?.close();

  return (
    <header className={`ust fixed inset-x-0 top-0 z-50 flex h-[72px] items-center justify-between px-5 transition-[translate,background-color] duration-500 ease-out-expo focus-within:translate-y-0 md:px-[2.4vw] ${s.hidden ? "-translate-y-full" : ""} ${s.top ? "" : "bg-ink"}`}>
      <Link href="/" className="font-display text-[19px]">{home && s.top ? <span className="font-sans text-[16px]"><span className="sr-only">Burak Kumaş, </span>Web, yazılım, reklam ve SEO</span> : "Burak Kumaş"}</Link>
      <nav aria-label="Ana menü" className="hidden items-center gap-9 md:flex">
        {NAV.map(([l, h]) => <Go key={h} home={home} href={h} className="link">{l}</Go>)}
        <a href={CONTACT_URL} className="rounded-full bg-bone px-5 py-2.5 font-medium text-ink transition-colors hover:bg-turuncu hover:text-bone">Konuşalım</a>
      </nav>
      <button type="button" onClick={() => menu.current?.showModal()} className="-mr-3 p-3 font-medium md:hidden">Menü</button>
      <dialog ref={menu} aria-label="Menü" className="menu m-0 h-dvh max-h-none w-full max-w-none bg-turuncu p-5 text-bone">
        <div className="flex h-full flex-col">
          <button type="button" onClick={close} className="-mr-3 -mt-1 self-end p-3 font-medium">Kapat</button>
          <nav aria-label="Mobil menü" className="mt-auto flex flex-col gap-3 font-display text-[clamp(36px,11vw,60px)] leading-none">
            {[["Ana sayfa", "/"], ...NAV].map(([l, h]) => <Go key={h} home={home} href={h} onClick={close}>{l}</Go>)}
          </nav>
          <a href={CONTACT_URL} className="mt-10 pb-4 text-[20px] underline underline-offset-4">{MAIL}</a>
        </div>
      </dialog>
    </header>
  );
}
