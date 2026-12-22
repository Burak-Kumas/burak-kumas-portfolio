import Link from "next/link";
import Clock from "@/components/Clock";
import { CONTACT_URL } from "@/lib/work";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-gradient-to-b from-ink/90 via-ink/50 to-transparent px-5 py-5 md:px-10">
      <Link href="/" className="flex items-center gap-3 text-[15px] font-medium tracking-tight">
        <span aria-hidden className="size-2.5 rotate-45 bg-lime shadow-[0_0_12px_var(--color-lime)]" />
        Burak Kumaş
        <span className="hidden font-mono text-[11px] font-normal tracking-[0.14em] text-mute lg:inline"><Clock /></span>
      </Link>
      <nav aria-label="Ana menü" className="hidden items-center gap-1 rounded-full border border-line bg-panel/70 p-1 font-mono text-[12px] uppercase tracking-[0.12em] text-fg/70 backdrop-blur-md md:flex">
        {[["İşler", "/#isler"], ["Hizmetler", "/#hizmetler"], ["Hakkımda", "/#hakkimda"]].map(([l, h]) => (
          <Link key={h} href={h} className="rounded-full px-4 py-2 transition-colors hover:bg-white/5 hover:text-lime">{l}</Link>
        ))}
      </nav>
      <a href={CONTACT_URL} className="rounded-full bg-lime px-5 py-2.5 text-[14px] font-medium text-ink shadow-[0_0_24px_rgb(200_240_60/0.35)] transition-transform duration-300 hover:scale-[1.04]">
        Konuşalım
      </a>
    </header>
  );
}
