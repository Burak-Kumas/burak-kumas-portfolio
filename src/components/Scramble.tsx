"use client";
import { useEffect, useRef } from "react";

const CHARS = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ0123456789/#%";

// Görünür olunca harfler rastgele karakterlerden asıl metne "çözülür". Ekran okuyucu düz metni okur.
export default function Scramble({ text, className = "" }: { text: string; className?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = el.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 900;
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / dur);
        const done = Math.floor(p * text.length);
        node.textContent = text.slice(0, done) + [...text.slice(done)].map(c => (c === " " ? " " : CHARS[(Math.random() * CHARS.length) | 0])).join("");
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(node);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [text]);
  return <span className={className} aria-label={text}><span ref={el} aria-hidden>{text}</span></span>;
}
