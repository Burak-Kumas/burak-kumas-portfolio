"use client";
import { useEffect, useRef } from "react";

const IDS = ["isler", "hizmetler", "neden", "urun", "hakkimda", "iletisim"];

// Sahne açıkken ana sayfanın bölümleri bu panelde durur ve #hizmetler gibi adreslerle açılır. Sahne yoksa düz akıştır.
export default function Panel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const close = () => { history.pushState(null, "", location.pathname); dispatchEvent(new HashChangeEvent("hashchange")); };
  useEffect(() => {
    const root = document.documentElement; let back: HTMLElement | null = null;
    const sync = () => {
      const id = location.hash.slice(1), open = IDS.includes(id) && root.dataset.dunya === "1", was = root.dataset.panel;
      if (open) { root.dataset.panel = "1"; if (!was) back = document.activeElement as HTMLElement; document.getElementById(id)!.scrollIntoView({ behavior: was ? "smooth" : "instant" }); if (!was) ref.current!.focus({ preventScroll: true }); }
      else { delete root.dataset.panel; if (was) back?.focus({ preventScroll: true }); }
    };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape" && root.dataset.panel) close(); };
    sync(); addEventListener("hashchange", sync); addEventListener("popstate", sync); addEventListener("keydown", key);
    return () => { removeEventListener("hashchange", sync); removeEventListener("popstate", sync); removeEventListener("keydown", key); delete root.dataset.panel; };
  }, []);
  return (
    <>
      <div aria-hidden className="perde" onClick={close} />
      <div ref={ref} tabIndex={-1} data-lenis-prevent className="panel">
        <button type="button" onClick={close} className="dugme kapat">Kapat</button>
        {children}
      </div>
    </>
  );
}
