import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WORKS, GROUPS, DETAILS, asset, CONTACT_URL, SCOPE } from "@/lib/work";

export const dynamicParams = false;
export const generateStaticParams = () => WORKS.map(w => ({ slug: w.slug }));

export async function generateMetadata({ params }: PageProps<"/isler/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const w = WORKS.find(x => x.slug === slug)!;
  return {
    title: `${w.name} · Burak Kumaş`, description: w.desc, alternates: { canonical: `isler/${slug}` },
    openGraph: { type: "article", siteName: "Burak Kumaş", locale: "tr_TR", title: w.name, description: w.desc, images: [{ url: `og/${slug}.jpg`, width: 1200, height: 630 }] },
  };
}

export default async function Project({ params }: PageProps<"/isler/[slug]">) {
  const { slug } = await params;
  const i = WORKS.findIndex(x => x.slug === slug);
  const w = WORKS[i], next = WORKS[(i + 1) % WORKS.length];
  const { body, gallery } = DETAILS[slug];
  const [lead, ...rest] = body;
  const result = rest.pop();
  const H2 = "font-display text-[clamp(21px,1.7vw,27px)]";
  // En uzun kelime sütuna sığsın.
  const size = { "--n": Math.max(...w.name.split(" ").map(p => p.length)) } as React.CSSProperties;

  return (
    // Kamera layout'taki sahnede (Stage) bu işin vitrinine girer; metin nesnenin yanında durur.
    <main className="proje">
      <header>
        <p className="text-mute">{GROUPS.find(g => g.id === w.group)!.label}, <span className="tabular-nums">{w.year}</span></p>
        <h1 style={size} className="proje-ad mt-3 font-display leading-[0.95]">{w.name}</h1>
      </header>

      <p className="mt-10 max-w-[44ch] text-[clamp(19px,1.45vw,24px)] leading-[1.45]">{lead}</p>
      <dl className="mt-12 grid gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-2">
        {[["Sektör", w.sector], ["Kapsam", SCOPE[w.slug]]].map(([k, v]) => (
          <div key={k}><dt className="text-mute">{k}</dt><dd className="mt-1 max-w-[34ch]">{v}</dd></div>
        ))}
      </dl>

      {rest.length > 0 && (
        <section className="mt-20">
          <h2 className={H2}>İhtiyaç</h2>
          {rest.map(p => <p key={p} className="mt-5 max-w-[62ch] text-[18px] leading-relaxed text-bone/90">{p}</p>)}
        </section>
      )}
      {result && (
        <section className="mt-16">
          <h2 className={H2}>Sonuç</h2>
          <p className="mt-5 max-w-[62ch] text-[18px] leading-relaxed text-bone/90">{result}</p>
        </section>
      )}

      {gallery.length > 0 && (
        <section aria-label="Proje görselleri" className="mt-20 space-y-5">
          {gallery.map(([n, gw, gh], k) => (
            <Image key={n} src={asset(`/work/g/${n}.webp`)} alt={`${w.name} projesinden görsel ${k + 1}`} width={gw} height={gh} sizes="(max-width:900px) 100vw, 50vw" className="h-auto w-full rounded-2xl bg-kat" />
          ))}
        </section>
      )}

      <section aria-labelledby="sonraki" className="mt-28 border-t border-line pt-8">
        <h2 id="sonraki" className="text-mute">Sıradaki vitrin</h2>
        <Link href={`/isler/${next.slug}`} className="mt-3 block font-display text-[clamp(32px,3.9vw,64px)] leading-[1] decoration-2 underline-offset-[0.14em] [overflow-wrap:anywhere] hover:underline">{next.name}</Link>
        <div className="mt-12 flex flex-wrap gap-3">
          <a href={CONTACT_URL} className="rounded-full bg-bone px-7 py-3.5 font-medium text-ink transition-colors hover:bg-turuncu hover:text-bone">Benzer bir iş için yazın</a>
          <Link href="/" className="rounded-full border border-bone/50 px-7 py-3.5 font-medium transition-colors hover:border-bone hover:bg-bone hover:text-ink">Pasaja dön</Link>
          <Link href="/isler" className="rounded-full border border-bone/50 px-7 py-3.5 font-medium transition-colors hover:border-bone hover:bg-bone hover:text-ink">Bütün işler</Link>
        </div>
      </section>
    </main>
  );
}
