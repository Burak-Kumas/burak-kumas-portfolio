import Image from "next/image";
import Link from "next/link";
import Scramble from "@/components/Scramble";
import { Corners, Tag } from "@/components/Hud";
import WorkWall from "@/components/WorkWall";
import { WORKS, FEATURED, GROUPS, asset, CONTACT_URL, MAIL } from "@/lib/work";

const featured = FEATURED.map(s => WORKS.find(w => w.slug === s)!);

const SERVICES = [
  { t: "Web sitesi ve UI/UX", d: "Kurumsal siteler, e-ticaret ve ürün arayüzleri. Global ve ulusal firmalar için 2013'ten beri." },
  { t: "Meta ve reklam yönetimi", d: "Meta reklamları ve kampanya yönetimi; site yayına girdikten sonra doğru kitleye ulaşsın diye." },
  { t: "SEO", d: "Beş yıldır teknik SEO ve içerik; aramada görünür olan, ziyaretçiyi müşteriye çeviren siteler." },
  { t: "Site, e-ticaret ve sunucu yönetimi", d: "Yayındaki siteyi, e-ticaret mağazasını ve sunucusunu Context Root ekibiyle uzun soluklu yönetiyoruz; birçok firmayla aynı anda." },
];

const WHY = [
  { t: "Kreatif sayfalar", d: "Şablon değil; her markaya kendi dilini konuşan, akılda kalan web sayfaları üretiyoruz." },
  { t: "Kuvvetli raporlama", d: "Reklamda, SEO'da ve sitede ne olduğunu düzenli raporlarla açıkça görürsünüz." },
  { t: "Sorunsuz iletişim", d: "Ulaşmak için peşimizden koşmazsınız; soruya cevap, işe dönüş hızlı gelir." },
  { t: "Sürekli çözüm", d: "Site yayına girince iş bitmiyor; çıkan her sorunda çözümü üreten taraf biziz." },
];

const H2 = "text-[clamp(40px,5.2vw,80px)] font-medium leading-none tracking-[-0.035em]";

export default function Home() {
  return (
    <main>
      <WorkWall />

      <section id="isler" aria-labelledby="isler-t" className="px-5 py-28 md:px-10 md:py-40">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 md:mb-20">
          <div>
            <Tag n="01">Seçili işler</Tag>
            <h2 id="isler-t" className={`${H2} mt-5`}><Scramble text="Seçili işler" /></h2>
          </div>
          <Link href="/isler" className="font-mono text-[12px] uppercase tracking-[0.14em] text-fg/70 transition-colors hover:text-lime">Bütün {WORKS.length} iş →</Link>
        </div>
        <ul className="grid gap-x-6 gap-y-16 md:grid-cols-2 md:gap-y-24">
          {featured.map((w, i) => (
            <li key={w.slug} className={i % 2 ? "md:mt-32" : ""}>
              <Link href={`/isler/${w.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-panel">
                  <Corners className="z-10 m-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <Image src={asset(`/work/${w.slug}.webp`)} alt={`${w.name} web sitesi`} fill sizes="(max-width:768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
                </div>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
                  <span className="text-lime">N°{String(i + 1).padStart(2, "0")}</span> · {GROUPS.find(g => g.id === w.group)!.label} · {w.year}
                </p>
                <h3 className="mt-2 text-[clamp(24px,2.2vw,32px)] font-medium tracking-[-0.02em] transition-colors group-hover:text-lime">{w.name}</h3>
                <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-fg/75">{w.desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="hizmetler" aria-labelledby="hiz-t" className="grid gap-12 border-t border-line px-5 py-28 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:px-10 md:py-40">
        <div className="md:sticky md:top-28 md:self-start">
          <Tag n="02">Hizmetler</Tag>
          <h2 id="hiz-t" className={`${H2} mt-5`}><Scramble text="Neler yapıyorum" /></h2>
        </div>
        <dl>
          {SERVICES.map(s => (
            <div key={s.t} className="grid gap-3 border-t border-line py-9 first:border-t-0 first:pt-0 md:grid-cols-2 md:gap-10">
              <dt className="text-[clamp(22px,2vw,30px)] font-medium leading-tight tracking-[-0.02em]">{s.t}</dt>
              <dd className="max-w-[46ch] text-[16px] leading-relaxed text-fg/70">{s.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="neden-t" className="border-t border-line px-5 py-28 md:px-10 md:py-40">
        <Tag n="03">Fark</Tag>
        <h2 id="neden-t" className={`${H2} mt-5 max-w-[14ch]`}><Scramble text="Neden bizimle çalışıyorlar" /></h2>
        <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <li key={w.t} className="group relative bg-ink p-8 transition-colors duration-500 hover:bg-panel md:p-10">
              <Corners className="m-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="font-mono text-[12px] tabular-nums tracking-[0.14em] text-lime">0{i + 1} /</span>
              <h3 className="mt-10 text-[clamp(22px,1.8vw,28px)] font-medium leading-tight tracking-[-0.02em]">{w.t}</h3>
              <p className="mt-4 text-[16px] leading-relaxed text-fg/70">{w.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="hakkimda" aria-labelledby="hak-t" className="grid gap-12 border-t border-line px-5 py-28 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:px-10 md:py-40">
        <div className="md:sticky md:top-28 md:self-start">
          <Tag n="04">Profil</Tag>
          <h2 id="hak-t" className={`${H2} mt-5`}><Scramble text="Hakkımda" /></h2>
        </div>
        <p className="max-w-[40ch] text-[clamp(22px,2.2vw,32px)] leading-snug tracking-[-0.01em]">
          2013&apos;ten beri global ve ulusal firmalar için web sitesi ve arayüz tasarlıyorum; 2022&apos;de Context Root&apos;u kurdum. <span className="text-mute">İşin dışında gezmeyi, Asya mutfağını ve iyi bir parfümü seviyorum.</span>
        </p>
      </section>

      <section id="urun" aria-labelledby="urun-t" className="border-t border-line px-5 py-28 md:px-10 md:py-40">
        <Tag n="05">Kendi ürünüm</Tag>
        <h2 id="urun-t" className="mt-5 max-w-[18ch] text-[clamp(36px,4.6vw,68px)] font-medium leading-[1] tracking-[-0.03em]"><Scramble text="Ajanslar için SEO paneli" /></h2>
        <p className="mt-6 max-w-[56ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed text-fg/75">
          Sıralama takibi, içerik planı ve brief, kalite kontrollü içerik, WordPress yayını ve aylık müşteri raporu tek panelde. Ajanslarda yıllardır elle yapılan SEO işini daha basit ve kullanışlı hale getirmek için geliştirdim.
        </p>
        <a href="https://seo.contextroot.com/" target="_blank" rel="noopener" className="mt-10 inline-flex items-center gap-3 rounded-full border border-line px-6 py-3 text-[16px] transition-colors hover:border-lime hover:text-lime">
          seo.contextroot.com
          <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-none stroke-current stroke-2"><path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
        {/* Telefonda ekran okunabilsin diye görsel geniş kalır, yana kaydırılır */}
        <div className="-mx-5 mt-14 overflow-x-auto px-5 md:mx-0 md:mt-20 md:px-0">
          <Image src={asset("/work/seo-panel.webp")} alt="Context Root SEO panelinin operasyon ekranı: kritik uyarılar, sıra düşüşü grafiği ve onay bekleyen işler" width={1568} height={712} sizes="(max-width:768px) 820px, 100vw" className="h-auto w-[820px] max-w-none rounded-2xl border border-line md:w-full" />
        </div>
      </section>

      <section id="iletisim" aria-labelledby="ilt-t" className="border-t border-line px-5 py-28 md:px-10 md:py-40">
        <Tag n="06" className="mb-6">İletişim</Tag>
        <h2 id="ilt-t" className="max-w-[16ch] text-[clamp(44px,6.6vw,96px)] font-medium leading-[0.95] tracking-[-0.035em]">
          Bir sonraki işi <span className="text-lime">birlikte</span> yapalım.
        </h2>
        <a href={CONTACT_URL} className="mt-12 inline-flex items-center gap-3 rounded-full bg-lime px-8 py-4 shadow-[0_0_40px_rgb(200_240_60/0.3)] text-[clamp(17px,1.6vw,22px)] font-medium text-ink transition-transform duration-300 hover:scale-[1.03]">
          {MAIL}
          <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-2"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </section>
    </main>
  );
}
