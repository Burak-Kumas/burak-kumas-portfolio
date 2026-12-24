import Image from "next/image";
import Link from "next/link";
import { asset, type Work } from "@/lib/work";

export default function WorkCard({ w, sizes, big = false }: { w: Work; sizes: string; big?: boolean }) {
  return (
    <Link href={`/isler/${w.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-kat">
        <Image src={asset(`/work/${w.slug}.webp`)} alt={`${w.name} web sitesi`} fill sizes={sizes} className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className={`font-display decoration-1 underline-offset-[6px] group-hover:underline ${big ? "text-[clamp(24px,2.6vw,40px)] leading-tight" : "text-[clamp(20px,1.6vw,24px)] leading-snug"}`}>{w.name}</h3>
        <span className="tabular-nums text-mute">{w.year}</span>
      </div>
      <p className="mt-1 text-mute">{w.sector}</p>
    </Link>
  );
}
