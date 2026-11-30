"use client";
import { useState } from "react";

export default function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  return (
    <div className="rounded-[20px] border border-line bg-white p-5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={images[i]} alt={alt} className="aspect-square w-full rounded-[20px] object-contain" />
      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto">
        {images.map((src, k) => (
          <button key={src} onClick={() => setI(k)} aria-label={`Ảnh ${k + 1}`} className={`size-16 shrink-0 overflow-hidden rounded-lg border-2 ${k === i ? "border-primary" : "border-line"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="size-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
