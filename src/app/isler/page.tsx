import type { Metadata } from "next";
import WorkIndex from "@/components/WorkIndex";
import { WORKS } from "@/lib/work";

export const metadata: Metadata = { title: "İşler · Burak Kumaş", description: `Sağlıktan sanayiye ${WORKS.length} web projesi.`, alternates: { canonical: "isler" } };

export default function Works() {
  return (
    <main className="px-5 pb-28 pt-32 md:px-[2.4vw] md:pb-48 md:pt-40">
      <h1 className="font-display text-[clamp(46px,10.4vw,180px)] leading-[0.92]">Bütün işler</h1>
      <WorkIndex />
    </main>
  );
}
