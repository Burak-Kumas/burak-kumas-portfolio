"use client";
import { useState } from "react";
import WorkCard from "@/components/WorkCard";
import { WORKS, GROUPS, type Group } from "@/lib/work";

export default function WorkIndex() {
  const [group, setGroup] = useState<Group | null>(null);
  const list = WORKS.filter(w => !group || w.group === group);
  return (
    <>
      <div role="group" aria-label="Sektöre göre süz" className="mt-10 flex flex-wrap gap-x-7 gap-y-1 text-[clamp(18px,1.5vw,22px)] md:mt-14">
        {[{ id: null, label: "Hepsi" }, ...GROUPS].map(g => (
          <button key={g.label} type="button" aria-pressed={group === g.id} onClick={() => setGroup(g.id)}
            className="py-2 text-mute decoration-2 underline-offset-8 transition-colors hover:text-bone aria-pressed:text-bone aria-pressed:underline">
            {g.label} <span className="tabular-nums text-[0.75em]">{g.id ? WORKS.filter(w => w.group === g.id).length : WORKS.length}</span>
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{list.length} iş gösteriliyor</p>
      <ul className="mt-12 grid gap-x-5 gap-y-14 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
        {list.map(w => <li key={w.slug}><WorkCard w={w} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" /></li>)}
      </ul>
    </>
  );
}
