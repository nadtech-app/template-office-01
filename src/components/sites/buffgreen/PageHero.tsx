import Link from "next/link";
import type { Crumb } from "@/lib/data";

export default function PageHero({ title, crumbs }: { title: string; crumbs: Crumb[] }) {
  return (
    <section className="container-x">
      <div className="rounded-b-[30px] bg-soft px-4 py-10 text-center xl:py-12">
        <h1 className="mb-2 text-2xl font-bold uppercase text-primary xl:text-[32px]">{title}</h1>
        <ol className="flex flex-wrap justify-center gap-x-2 text-sm">
          {crumbs.map((c, i) => (
            <li key={c.href} className="flex gap-2">
              {i > 0 && <span>›</span>}
              {i < crumbs.length - 1 ? <Link href={c.href} className="hover:text-primary">{c.label}</Link> : <span>{c.label}</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
