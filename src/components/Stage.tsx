"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Passage } from "@/components/pasaj";
import { startSound, type Sound } from "@/components/ses";
import { WORKS, asset } from "@/lib/work";

// Sahne layout'ta durur, sayfa değişince sökülmez: vitrine tıklayınca kamera içeri girer, metin üstüne gelir.
export default function Stage() {
  const canvas = useRef<HTMLCanvasElement>(null), label = useRef<HTMLDivElement>(null), stage = useRef<Passage | null>(null), sound = useRef<Sound | null>(null);
  const router = useRouter(), path = usePathname().replace(/\/$/, "");
  const slug = path.match(/^\/isler\/(.+)$/)?.[1] ?? null, home = path === "", active = home || !!slug;
  const now = useRef({ slug, active }), [place, setPlace] = useState("dis"), [ready, setReady] = useState(false), [loud, setLoud] = useState(false);

  useEffect(() => {
    const root = document.documentElement; let dead = false;
    if (root.dataset.dunya !== "1") return;
    const fail = (e: unknown) => { console.error("Sahne açılamadı", e); delete root.dataset.dunya; };
    import("@/components/pasaj").then(({ createPassage }) => {
      if (dead) return;
      const s = createPassage(canvas.current!, {
        base: process.env.NEXT_PUBLIC_BASE_PATH ?? "", slug: now.current.slug, still: matchMedia("(prefers-reduced-motion: reduce)").matches,
        items: WORKS.map(w => ({ slug: w.slug, name: w.name, cover: asset(`/work/${w.slug}.webp`) })),
        onOpen: x => router.push(`/isler/${x}`), onPlace: setPlace, onReady: () => { root.dataset.hazir = "1"; setReady(true); },
        onHover: (i, x, y) => {
          const l = label.current!; l.style.opacity = i < 0 ? "0" : "1"; if (i < 0) return;
          l.firstElementChild!.textContent = WORKS[i].name; l.lastElementChild!.textContent = WORKS[i].sector;
          l.style.transform = `translate(${Math.min(x + 20, innerWidth - l.offsetWidth - 16)}px,${Math.min(y + 22, innerHeight - l.offsetHeight - 16)}px)`;
        },
      });
      stage.current = s; if (process.env.NODE_ENV !== "production") (window as unknown as { __p: Passage }).__p = s;
      s.show(now.current.slug); if (now.current.active) s.start(); s.done.catch(fail);
    }).catch(fail);
    const vis = () => { if (document.hidden) stage.current?.stop(); else if (now.current.active) stage.current?.start(); };
    document.addEventListener("visibilitychange", vis);
    return () => { dead = true; document.removeEventListener("visibilitychange", vis); stage.current?.dispose(); stage.current = null; sound.current?.stop(); sound.current = null; delete root.dataset.hazir; };
  }, [router]);

  useEffect(() => {
    now.current = { slug, active }; document.documentElement.dataset.sayfa = home ? "ev" : slug ? "proje" : "diger";
    const s = stage.current; if (!s) return; if (!active) return s.stop(); s.show(slug); s.start();
  }, [slug, active, home]);

  const toggle = () => {
    if (sound.current) { sound.current.stop(); sound.current = null; setLoud(false); return; }
    sound.current = startSound(() => stage.current?.depth() ?? 0); setLoud(true);
  };

  return (
    <div className="dunya" hidden={!active}>
      <canvas ref={canvas} aria-hidden className={`size-full select-none ${slug ? "touch-pan-y" : "touch-none"}`} />
      <div ref={label} aria-hidden className="pointer-events-none fixed left-0 top-0 z-30 rounded-xl bg-bone px-4 py-2.5 text-ink opacity-0 transition-opacity duration-200">
        <span className="block font-display text-[19px] leading-tight" /><span className="block text-[14px] text-ink/70" />
      </div>
      {home && ready && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-5 *:pointer-events-auto md:p-8">
          <p className="pointer-events-none! max-w-[30ch] text-[15px] leading-snug text-bone/85"><span className="pointer-fine:hidden">Yukarı kaydırıp yürüyün, yana çekip bakın, bir vitrine dokunun.</span><span className="hidden pointer-fine:inline">Kaydırıp yürüyün, sürükleyip bakın, bir vitrine tıklayın.</span></p>
          <div className="flex gap-2">
            <button type="button" aria-pressed={loud} onClick={toggle} className="dugme">{loud ? "Sesi kapat" : "Sesi aç"}</button>
            <button type="button" onClick={() => stage.current?.go(place === "son" ? "dis" : "son")} className="dugme">{place === "son" ? "Girişe dön" : "Sona yürü"}</button>
          </div>
        </div>
      )}
    </div>
  );
}
