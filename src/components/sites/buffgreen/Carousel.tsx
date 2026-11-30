"use client";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Scroll-snap carousel. `slide` is the Tailwind width class for one slide (e.g. "w-1/2 lg:w-1/4"). */
export default function Carousel({
  children,
  slide,
  gap = 20,
  autoplay,
  dots = true,
}: {
  children: ReactNode;
  slide: string;
  gap?: number;
  autoplay?: number;
  dots?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const n = Children.count(children);

  useEffect(() => {
    const el = ref.current!;
    const update = () => {
      const width = el.clientWidth;
      if (width === 0) return;
      setPages(Math.max(1, Math.ceil((el.scrollWidth - 2) / width)));
      setPage(Math.round(el.scrollLeft / width));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [n]);

  const to = (p: number) => {
    const el = ref.current!;
    const target = (p + pages) % pages;
    el.scrollTo({ left: target * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    if (!autoplay || pages < 2) return;
    const t = setInterval(() => to(page + 1), autoplay);
    return () => clearInterval(t);
  });

  return (
    <div className="relative">
      <div ref={ref} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto" style={{ gap }}>
        {Children.map(children, (c) => (
          <div className={`shrink-0 snap-start ${slide}`}>
            {c}
          </div>
        ))}
      </div>
      {pages > 1 && (
        <>
          <button aria-label="Trước" onClick={() => to(page - 1)} className="absolute left-0 top-1/2 z-10 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/20 text-white hover:bg-primary max-md:size-8">
            <ChevronLeft size={20} />
          </button>
          <button aria-label="Sau" onClick={() => to(page + 1)} className="absolute right-0 top-1/2 z-10 grid size-10 -translate-y-1/2 translate-x-1/2 place-items-center rounded-full bg-black/20 text-white hover:bg-primary max-md:size-8">
            <ChevronRight size={20} />
          </button>
          {dots && (
            <div className="mt-5 flex justify-center gap-2">
              {Array.from({ length: pages }, (_, i) => (
                <button key={i} aria-label={`Trang ${i + 1}`} onClick={() => to(i)} className={`size-2 rounded-full ${i === page ? "bg-black" : "bg-black/25"}`} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
