import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Scramble from "@/components/Scramble";
import { Corners, Tag } from "@/components/Hud";
import { WORKS, GROUPS, DETAILS, asset, CONTACT_URL } from "@/lib/work";

export const dynamicParams = false;
export const generateStaticParams = () => WORKS.map(w => ({ slug: w.slug }));

export async function generateMetadata({ params }: PageProps<"/isler/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const w = WORKS.find(x => x.slug === slug)!;
  return { title: `${w.name} · Burak Kumaş`, description: w.desc };
}

export default async function Project({ params }: PageProps<"/isler/[slug]">) {
  const { slug } = await params;
  const i = WORKS.findIndex(x => x.slug === slug);
  const w = WORKS[i], next = WORKS[(i + 1) % WORKS.length];
  const { body, gallery } = DETAILS[slug];
  const [lead, ...rest] = body;
  const result = rest.pop();
  const label = (t: string) => <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime">{t}</h2>;

  return (
    <main>
      <section className="px-5 pt-32 md:px-10 md:pt-44">
        <Link href="/isler" className="font-mono text-[12px] uppercase tracking-[0.14em] text-mute transition-colors hover:text-lime">← Bütün işler</Link>
        <Tag n={`${String(i + 1).padStart(2, "0")}/${WORKS.length}`} className="mt-12">{GROUPS.find(g => g.id === w.group)!.label}</Tag>
        <h1 className="mt-5 text-[clamp(48px,8vw,128px)] font-medium leading-[0.92] tracking-[-0.04em]"><Scramble text={w.name} /></h1>
        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line font-mono text-[12px] uppercase tracking-[0.12em] md:grid-cols-3">
          {[["Sektör", w.sector], ["Yıl", String(w.year)], ["Kapsam", "Web tasarım · UI/UX"]].map(([k, v]) => (
            <div key={k} className="bg-ink p-5 last:max-md:col-span-2">
              <dt className="text-mute">{k}</dt>
              <dd className="mt-2 text-fg">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="relative mx-5 mt-10 aspect-[4/3] overflow-hidden rounded-2xl bg-panel md:mx-10 md:aspect-[16/9]">
        <Corners className="z-10 m-4" />
        <Image src={asset(`/work/${w.slug}.webp`)} alt={`${w.name} web sitesi`} fill priority sizes="100vw" className="object-cover" />
      </div>

      <article className="grid gap-14 px-5 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-20 md:px-10 md:py-36">
        <p className="text-[clamp(22px,2.2vw,32px)] leading-snug tracking-[-0.01em] md:sticky md:top-28 md:self-start">{lead}</p>
        <div className="space-y-12">
          {rest.length > 0 && (
            <div>
              {label("İhtiyaç")}
              {rest.map(p => <p key={p} className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-fg/75">{p}</p>)}
            </div>
          )}
          {result && (
            <div className="border-t border-line pt-12">
              {label("Sonuç")}
              <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-fg/75">{result}</p>
            </div>
          )}
        </div>
      </article>

      {gallery.length > 0 && (
        <section aria-label="Proje görselleri" className="grid gap-4 px-5 md:grid-cols-2 md:gap-6 md:px-10">
          {gallery.map(([n, gw, gh], k) => (
            <div key={n} className={`overflow-hidden rounded-2xl bg-panel ${k % 3 === 0 ? "md:col-span-2" : ""}`}>
              <Image src={asset(`/work/g/${n}.webp`)} alt={`${w.name} projesinden görsel ${k + 1}`} width={gw} height={gh} sizes={k % 3 === 0 ? "100vw" : "(max-width:768px) 100vw, 50vw"} className="h-auto w-full" />
            </div>
          ))}
        </section>
      )}

      <section className="mt-24 border-t border-line px-5 py-20 md:mt-36 md:px-10 md:py-28">
        <Tag n="→">Sıradaki iş</Tag>
        <Link href={`/isler/${next.slug}`} className="group mt-6 flex items-center justify-between gap-6">
          <span className="text-[clamp(40px,6vw,96px)] font-medium leading-none tracking-[-0.035em] transition-colors group-hover:text-lime">{next.name}</span>
          <span className="relative hidden aspect-[4/3] w-[clamp(160px,18vw,280px)] shrink-0 overflow-hidden rounded-xl bg-panel sm:block">
            <Image src={asset(`/work/${next.slug}.webp`)} alt="" fill sizes="280px" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06]" />
          </span>
        </Link>
        <a href={CONTACT_URL} className="mt-16 inline-flex rounded-full border border-line px-6 py-3 font-mono text-[12px] uppercase tracking-[0.14em] transition-colors hover:border-lime hover:text-lime">Benzer bir iş için yazın</a>
      </section>
    </main>
  );
}
