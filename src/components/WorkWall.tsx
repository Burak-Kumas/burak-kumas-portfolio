"use client";
import { useRouter } from "next/navigation";
import { createRing, type Ring } from "@/components/ring";
import Scramble from "@/components/Scramble";
import { Corners } from "@/components/Hud";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WORKS, GROUPS, asset, type Group } from "@/lib/work";

gsap.registerPlugin(ScrollTrigger);

// Açılış: gerçek işlerin kapaklarından akan duvar. Sektör seçilince o sektörün işleri öne çıkar.
export default function WorkWall() {
  const root = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), ring = useRef<Ring | null>(null);
  const router = useRouter();
  const [group, setGroup] = useState<Group | null>(null);
  const count = group ? WORKS.filter(w => w.group === group).length : WORKS.length;

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let r: Ring | null = null;
    try { r = createRing(canvas.current!, WORKS.map(w => ({ slug: w.slug, src: asset(`/work/${w.slug}.webp`) })), { still }); }
    catch { return; } // WebGL yoksa yazılar tek başına kalır
    ring.current = r;
    const c = canvas.current!;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? r!.start() : r!.stop()));
    io.observe(c);

    let down: { x: number; moved: boolean } | null = null;
    const move = (e: PointerEvent) => {
      const b = c.getBoundingClientRect();
      r!.pointer(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
      if (down) { const dx = e.clientX - down.x; if (Math.abs(dx) > 3) down.moved = true; r!.drag(dx); down.x = e.clientX; }
    };
    const press = (e: PointerEvent) => { down = { x: e.clientX, moved: false }; move(e); };
    const release = () => {
      const slug = down && !down.moved ? r!.hit() : null;
      down = null;
      if (slug) router.push(`/isler/${slug}`);
    };
    const leave = () => { down = null; r!.leave(); };
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerdown", press);
    c.addEventListener("pointerup", release);
    c.addEventListener("pointerleave", leave);

    const ctx = gsap.context(() => {
      if (!still) gsap.from(".wall-in", { y: 32, opacity: 0, duration: 1.3, ease: "expo.out", stagger: 0.08, delay: 0.3 });
      ScrollTrigger.create({ trigger: root.current, start: "top top", end: "bottom top", onUpdate: s => r!.setScroll(s.progress) });
    }, root);
    return () => {
      ctx.revert(); io.disconnect(); r!.dispose(); ring.current = null;
      c.removeEventListener("pointermove", move); c.removeEventListener("pointerdown", press);
      c.removeEventListener("pointerup", release); c.removeEventListener("pointerleave", leave);
    };
  }, [router]);

  useEffect(() => { ring.current?.setActive(slug => !group || WORKS.find(w => w.slug === slug)!.group === group, !!group); }, [group]);

  return (
    <section ref={root} id="top" aria-labelledby="hero-t" className="relative h-svh min-h-[640px] overflow-hidden">
      {/* Panellerin tıklanabilir hali erişilebilirlik için aşağıdaki "Seçili işler" ve /isler sayfasında */}
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full touch-pan-y" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_6%,rgb(5_6_6/0.7)_30%,transparent_55%)]" />

      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--color-lime),transparent)] opacity-60 shadow-[0_0_18px_var(--color-lime)] motion-safe:animate-[scan_7s_linear_infinite]" />
      <Corners className="m-4 md:m-6" />
      <div aria-hidden className="pointer-events-none absolute right-5 top-24 hidden text-right font-mono text-[11px] uppercase leading-6 tracking-[0.16em] text-mute md:right-10 md:block">
        <p><span className="text-lime">{String(WORKS.length).padStart(3, "0")}</span> proje</p>
        <p><span className="text-lime">{String(GROUPS.length).padStart(3, "0")}</span> sektör</p>
        <p>2013 → 2026</p>
      </div>

      <div className="pointer-events-none relative flex h-full flex-col justify-end px-5 pb-10 md:px-10 md:pb-14">
        <h1 id="hero-t" className="wall-in max-w-[15ch] text-[clamp(44px,6.6vw,92px)] font-medium leading-[0.95] tracking-[-0.035em]">
          <Scramble text="Kreatif web siteleri," /> <span className="text-lime [text-shadow:0_0_40px_rgb(200_240_60/0.35)]">yayından sonra da</span> yanınızda.
        </h1>
        <p className="wall-in mt-6 max-w-[52ch] text-[clamp(16px,1.3vw,19px)] leading-relaxed text-fg/75">
          Ben Burak Kumaş. 2010&apos;dan beri web sitesi, arayüz, reklam ve SEO işi yapıyorum; 2022&apos;den beri Context Root&apos;un kurucusuyum. Arkadaki halkada son dönemde yaptığımız işler dönüyor; sürükleyin, birine tıklayın.
        </p>
        <div className="wall-in pointer-events-auto -mx-5 mt-8 flex items-center gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Sektöre göre işler">
          <button type="button" onClick={() => setGroup(null)} aria-pressed={!group}
            className={`shrink-0 rounded-full border px-4 py-2.5 font-mono text-[12px] uppercase tracking-[0.1em] transition-colors ${!group ? "border-lime bg-lime text-ink" : "border-line text-fg/80 hover:border-fg/40"}`}>Hepsi</button>
          {GROUPS.map(g => (
            <button key={g.id} type="button" onClick={() => setGroup(group === g.id ? null : g.id)} aria-pressed={group === g.id}
              className={`shrink-0 rounded-full border px-4 py-2.5 font-mono text-[12px] uppercase tracking-[0.1em] transition-colors ${group === g.id ? "border-lime bg-lime text-ink" : "border-line bg-ink/40 text-fg/80 backdrop-blur-sm hover:border-fg/40"}`}>{g.label}</button>
          ))}
          <span role="status" className="ml-2 shrink-0 font-mono text-[12px] uppercase tracking-[0.1em] tabular-nums text-mute">{count} iş</span>
        </div>
      </div>
    </section>
  );
}
