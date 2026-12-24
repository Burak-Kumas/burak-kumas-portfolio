import Image from "next/image";
import Link from "next/link";
import Panel from "@/components/Panel";
import WorkCard from "@/components/WorkCard";
import { WORKS, FEATURED, asset, CONTACT_URL, MAIL } from "@/lib/work";

const featured = FEATURED.map(s => WORKS.find(w => w.slug === s)!);

const SERVICES = [
  { t: "Web sitesi ve UI/UX", c: "bg-turuncu", d: "Kurumsal siteler, e-ticaret ve ürün arayüzleri. Global ve ulusal firmalar için 2010'dan beri." },
  { t: "Meta ve reklam yönetimi", c: "bg-kirmizi", d: "Meta reklamları ve kampanya yönetimi; site yayına girdikten sonra doğru kitleye ulaşsın diye." },
  { t: "SEO", c: "bg-mor", d: "Beş yıldır teknik SEO ve içerik; aramada görünür olan, ziyaretçiyi müşteriye çeviren siteler." },
  { t: "Site, e-ticaret ve sunucu yönetimi", c: "bg-mavi", d: "Yayındaki siteyi, e-ticaret mağazasını ve sunucusunu Context Root ekibiyle uzun soluklu yönetiyoruz; birçok firmayla aynı anda." },
];

const WHY = [
  { t: "Kreatif sayfalar", d: "Şablon değil; her markaya kendi dilini konuşan, akılda kalan web sayfaları üretiyoruz." },
  { t: "Kuvvetli raporlama", d: "Reklamda, SEO'da ve sitede ne olduğunu düzenli raporlarla açıkça görürsünüz." },
  { t: "Sorunsuz iletişim", d: "Ulaşmak için peşimizden koşmazsınız; soruya cevap, işe dönüş hızlı gelir." },
  { t: "Sürekli çözüm", d: "Site yayına girince iş bitmiyor; çıkan her sorunda çözümü üreten taraf biziz." },
];

// Seçili işlerin düzeni: büyük ve küçük parçalar dönüşümlü, tek tip kart ızgarası değil.
const SPAN = ["md:col-span-7", "md:col-span-5 md:mt-[22vh]", "md:col-span-5", "md:col-span-7 md:mt-[12vh]"];
const PAD = "px-5 md:px-[2.4vw]";
const H2 = "font-display text-[clamp(34px,5vw,76px)] leading-[1.02]";

export default function Home() {
  return (
    <main>
      {/* Pasaj sahnesi layout'ta (Stage). Sahne hazır olunca adı cephedeki harfler taşır, bu başlık ekran okuyucuya kalır. */}
      <section aria-labelledby="ad" className={`giris flex h-svh min-h-[600px] flex-col justify-end pb-10 ${PAD}`}>
        <h1 id="ad" className="baslik text-[clamp(52px,12.4vw,220px)] leading-[0.9]">Burak Kumaş</h1>
      </section>

      <Panel>
      <section aria-labelledby="giris" className={`bg-ink pb-24 pt-28 md:pb-40 md:pt-48 ${PAD}`}>
        <h2 id="giris" className={`${H2} max-w-[15ch]`}>Kreatif web siteleri, yayından sonra da yanınızda.</h2>
        <p className="mt-10 max-w-[46ch] text-[clamp(19px,1.6vw,24px)] leading-normal text-bone/85 md:ml-auto md:mr-[8vw]">
          Ben Burak Kumaş. 2010&apos;dan beri web sitesi, arayüz, reklam ve SEO işi yapıyorum; 2022&apos;den beri Context Root&apos;un kurucusuyum.
        </p>
      </section>

      <section id="isler" aria-labelledby="isler-t" className={`bg-ink pb-12 md:pb-20 ${PAD}`}>
        <h2 id="isler-t" className="sr-only">Seçili işler</h2>
        <ul className="grid gap-x-5 gap-y-16 md:grid-cols-12 md:gap-y-28">
          {featured.map((w, i) => <li key={w.slug} className={SPAN[i % 4]}><WorkCard w={w} big sizes="(max-width:768px) 100vw, 58vw" /></li>)}
        </ul>
        <Link href="/isler" className="mt-20 inline-flex rounded-full border border-bone/30 px-8 py-4 text-[clamp(18px,1.5vw,22px)] font-medium transition-colors hover:border-bone hover:bg-bone hover:text-ink md:mt-28">Bütün {WORKS.length} işi görün</Link>
      </section>

      {/* Kaydırdıkça üst üste binen hizmetler */}
      <section id="hizmetler" aria-labelledby="hiz-t" className="bg-ink pt-28 md:pt-36">
        <h2 id="hiz-t" className={`${H2} pb-12 md:pb-20 ${PAD}`}>Neler yapıyorum</h2>
        <ol>
          {SERVICES.map((s, i) => (
            <li key={s.t} style={{ "--i": i } as React.CSSProperties} className={`sticky top-[calc(var(--i)*60px)] flex min-h-[58svh] flex-col justify-between gap-16 pb-10 md:top-[calc(var(--i)*92px)] md:min-h-[64svh] md:pb-14 ${s.c} ${PAD}`}>
              <h3 className="flex h-[60px] items-center font-display text-[clamp(19px,3.4vw,50px)] leading-none md:h-[92px]">{s.t}</h3>
              <p className="max-w-[30ch] text-[clamp(21px,2.3vw,34px)] leading-[1.3] md:ml-auto">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="neden" aria-labelledby="neden-t" className={`relative grid gap-14 bg-ink py-28 md:grid-cols-12 md:gap-5 md:py-48 ${PAD}`}>
        <h2 id="neden-t" className={`${H2} md:col-span-6`}>Neden bizimle çalışıyorlar</h2>
        <dl className="space-y-12 md:col-span-5 md:col-start-8 md:space-y-16">
          {WHY.map(w => (
            <div key={w.t}>
              <dt className="font-display text-[clamp(24px,2.2vw,34px)] leading-tight">{w.t}</dt>
              <dd className="mt-3 max-w-[44ch] text-[18px] text-bone/80">{w.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="urun" aria-labelledby="urun-t" className={`relative bg-bone py-24 text-ink md:py-40 ${PAD}`}>
        <div className="grid gap-8 md:grid-cols-12 md:gap-5">
          <h2 id="urun-t" className={`${H2} md:col-span-7`}>Ajanslar için SEO paneli</h2>
          <div className="md:col-span-5 md:col-start-8 md:pt-3">
            <p className="max-w-[48ch] text-[clamp(18px,1.4vw,21px)] text-ink/85">
              Sıralama takibi, içerik planı ve brief, kalite kontrollü içerik, WordPress yayını ve aylık müşteri raporu tek panelde. Ajanslarda yıllardır elle yapılan SEO işini daha basit ve kullanışlı hale getirmek için geliştirdim.
            </p>
            <a href="https://seo.contextroot.com/" target="_blank" rel="noopener" className="mt-8 inline-flex rounded-full bg-ink px-7 py-3.5 font-medium text-bone transition-colors hover:bg-turuncu">seo.contextroot.com</a>
          </div>
        </div>
        {/* Telefonda ekran okunabilsin diye görsel geniş kalır, yana kaydırılır */}
        <div className="-mx-5 mt-14 overflow-x-auto px-5 md:mx-0 md:mt-24 md:px-0" tabIndex={0} role="region" aria-label="Panel ekran görüntüsü">
          <Image src={asset("/work/seo-panel.webp")} alt="Context Root SEO panelinin operasyon ekranı: kritik uyarılar, sıra düşüşü grafiği ve onay bekleyen işler" width={1568} height={712} sizes="(max-width:768px) 820px, 100vw" className="h-auto w-[820px] max-w-none md:w-full" />
        </div>
      </section>

      <section id="hakkimda" aria-labelledby="hak-t" className={`relative bg-ink py-28 md:py-52 ${PAD}`}>
        <h2 id="hak-t" className="sr-only">Hakkımda</h2>
        <p className="max-w-[24ch] font-display text-[clamp(27px,3.7vw,58px)] leading-[1.12]">
          2010&apos;dan beri global ve ulusal firmalar için web sitesi ve arayüz tasarlıyorum; 2022&apos;de Context Root&apos;u kurdum. <span className="text-mute">İşin dışında gezmeyi, Asya mutfağını ve iyi bir parfümü seviyorum.</span>
        </p>
      </section>

      <section id="iletisim" aria-labelledby="ilt-t" className={`relative flex min-h-svh flex-col justify-center overflow-hidden bg-turuncu pb-[14svh] ${PAD}`}>
        <h2 id="ilt-t" className="relative max-w-[12ch] font-display text-[clamp(42px,7.4vw,124px)] leading-[0.95]">Bir sonraki işi birlikte yapalım.</h2>
        <a href={CONTACT_URL} className="relative mt-12 inline-flex self-start rounded-full bg-bone px-8 py-4 text-[clamp(18px,1.7vw,26px)] font-medium text-ink transition-colors hover:bg-ink hover:text-bone">{MAIL}</a>
      </section>
      </Panel>
    </main>
  );
}
