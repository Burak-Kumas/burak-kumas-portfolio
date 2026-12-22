"use client";
import { useEffect, useRef } from "react";

// Sayfanın arkasındaki ince ızgara ve imleci izleyen limon ışık.
export default function Backdrop() {
  const glow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => glow.current?.style.setProperty("transform", `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`);
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_50%_30%,black,transparent_75%)]" />
      <div ref={glow} className="absolute left-0 top-0 size-[600px] rounded-full bg-[radial-gradient(circle,rgb(200_240_60/0.07),transparent_65%)] transition-transform duration-500 ease-out max-md:hidden" />
    </div>
  );
}
