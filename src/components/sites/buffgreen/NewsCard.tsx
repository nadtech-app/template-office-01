import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { News } from "@/lib/data";

export default function NewsCard({ n }: { n: News }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white">
      <Link href={n.href} className="block overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={n.image!} alt={n.title} loading="lazy" className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="rounded bg-primary px-2 py-0.5 text-xs font-medium uppercase text-white">{n.category}</span>
          <time>{n.date}</time>
        </div>
        <h3 className="mb-2 line-clamp-2 text-lg font-semibold leading-snug text-black hover:text-primary">
          <Link href={n.href}>{n.title}</Link>
        </h3>
        <p className="mb-4 line-clamp-4 text-sm">{n.excerpt}</p>
        <Link href={n.href} className="mt-auto ml-auto inline-flex items-center gap-1 font-semibold uppercase text-primary">
          Xem chi tiết <ChevronRight size={16} />
        </Link>
      </div>
    </article>
  );
}
