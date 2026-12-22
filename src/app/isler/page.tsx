import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Scramble from "@/components/Scramble";
import { Corners, Tag } from "@/components/Hud";
import { WORKS, GROUPS, asset } from "@/lib/work";

export const metadata: Metadata = { title: "İşler · Burak Kumaş", description: `Sağlıktan sanayiye ${WORKS.length} web projesi.` };

export default function Works() {
  return (
    <main className="px-5 pb-28 pt-36 md:px-10 md:pb-40 md:pt-44">
      <Tag n={String(WORKS.length).padStart(3, "0")}>Arşiv</Tag>
      <h1 className="mt-5 text-[clamp(48px,7vw,104px)] font-medium leading-[0.95] tracking-[-0.035em]"><Scramble text="Bütün işler" /></h1>
      {GROUPS.map(g => {
        const list = WORKS.filter(w => w.group === g.id);
        return (
          <section key={g.id} aria-labelledby={`g-${g.id}`} className="mt-20 md:mt-28">
            <h2 id={`g-${g.id}`} className="flex items-baseline justify-between border-b border-line pb-4 font-mono text-[12px] uppercase tracking-[0.16em] text-mute">
              {g.label}<span className="tabular-nums text-lime">{String(list.length).padStart(2, "0")}</span>
            </h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
              {list.map(w => (
                <li key={w.slug}>
                  <Link href={`/isler/${w.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-panel">
                      <Corners className="z-10 m-2 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <Image src={asset(`/work/${w.slug}.webp`)} alt="" fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.05]" />
                    </div>
                    <h3 className="mt-4 text-[clamp(17px,1.4vw,20px)] font-medium tracking-[-0.01em] transition-colors group-hover:text-lime">{w.name}</h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-mute">{w.year}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
