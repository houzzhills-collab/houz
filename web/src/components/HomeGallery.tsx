"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, Images, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { galleryCategories, galleryPhotos, type GalleryCategory } from "@/components/gallery-photos";

/** 2 feature tiles (2×2) + 12 single tiles = 20 cells: fills 4- and 2-column grids exactly. */
const INITIAL = 14;
type Filter = "All" | GalleryCategory;

/** Homepage photo gallery: category filters, a masonry grid and a full-screen viewer. */
export default function HomeGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const photos = useMemo(() => (filter === "All" ? galleryPhotos : galleryPhotos.filter((p) => p.category === filter)), [filter]);
  const visible = expanded ? photos : photos.slice(0, INITIAL);
  const count = photos.length;
  const current = open === null ? null : photos[open];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open !== null && !dialog.open) dialog.showModal();
    if (open === null && dialog.open) dialog.close();
  }, [open]);

  const step = (by: number) => setOpen((index) => (index === null ? null : (index + by + count) % count));
  const choose = (next: Filter) => {
    setFilter(next);
    setExpanded(false);
  };

  const filters: Filter[] = ["All", ...galleryCategories];

  return (
    <>
      <div role="group" aria-label="Filter photos" className="-mx-6 mb-8 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map((name) => {
          const active = filter === name;
          const total = name === "All" ? galleryPhotos.length : galleryPhotos.filter((p) => p.category === name).length;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={active}
              onClick={() => choose(name)}
              className={`shrink-0 rounded-full border px-4 py-2 text-[14px] font-medium ${
                active ? "border-[#263b34] bg-[#263b34] text-white" : "border-[#ddd5c6] bg-white/60 text-[#3d4a46] hover:border-[#b28247] hover:text-[#263b34]"
              }`}
            >
              {name} <span className={active ? "text-[#dfb56f]" : "text-stone-400"}>{total}</span>
            </button>
          );
        })}
      </div>

      <div key={filter} className="grid grid-flow-row-dense auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[210px] sm:gap-4 lg:grid-cols-4">
        {visible.map((photo, index) => {
          const feature = index % 9 === 0;
          const span = feature ? "col-span-2 row-span-2" : "";
          return (
          <button
            key={photo.src}
            type="button"
            aria-label={`View larger image: ${photo.alt}`}
            onClick={() => setOpen(index)}
            style={{ animationDelay: `${Math.min(index, 13) * 45}ms` }}
            className={`gallery-tile group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-[22px] ${span} bg-[#e4dccd] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfb56f]`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={feature ? "(max-width: 1024px) 100vw, 640px" : "(max-width: 1024px) 50vw, 320px"}
              className="object-cover transition duration-700 ease-out group-hover:scale-[1.05] group-hover:brightness-105 motion-reduce:transform-none"
            />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172d27]/70 via-[#172d27]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
            <span aria-hidden="true" className="pointer-events-none absolute right-4 top-4 inline-flex translate-y-1 items-center gap-2 rounded-full border border-white/25 bg-[#172d27]/65 px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              <Expand size={13} /> View
            </span>
            <span className="pointer-events-none absolute inset-x-5 bottom-4 translate-y-2 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              <span className="block text-[11px] font-semibold uppercase tracking-[.22em] text-[#e0b876]">{photo.category}</span>
              <span className="mt-1 line-clamp-2 block text-[14px] font-medium leading-snug text-white">{photo.alt}</span>
            </span>
          </button>
          );
        })}
      </div>

      {count > INITIAL && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="inline-flex items-center gap-2 rounded-full border border-[#263b34]/20 px-6 py-3 text-[15px] font-semibold text-[#263b34] hover:border-[#263b34] hover:bg-[#263b34] hover:text-white"
          >
            <Images size={16} /> {expanded ? "Show fewer photos" : `Show all ${count} photos`}
          </button>
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-label="Houzzhills photo gallery"
        onClose={() => setOpen(null)}
        onClick={(event) => event.target === event.currentTarget && setOpen(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="fixed inset-0 m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 text-white backdrop:bg-[#101d18]/92"
      >
        {current && open !== null && (
          <div className="relative mx-auto h-[78dvh] w-[94vw] max-w-6xl">
            <button
              type="button"
              aria-label="Close photos"
              autoFocus
              onClick={() => setOpen(null)}
              className="absolute -top-12 right-0 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20 sm:-right-12 sm:top-0"
            >
              <X size={19} />
            </button>
            <Image key={current.src} src={current.src} alt={current.alt} fill sizes="94vw" className="object-contain" />
            {count > 1 && (
              <>
                <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#172d27]/60 backdrop-blur-md hover:bg-[#172d27]/80 sm:-left-14">
                  <ChevronLeft size={20} />
                </button>
                <button type="button" aria-label="Next photo" onClick={() => step(1)} className="absolute right-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#172d27]/60 backdrop-blur-md hover:bg-[#172d27]/80 sm:-right-14">
                  <ChevronRight size={20} />
                </button>
              </>
            )}
            <p className="absolute inset-x-0 -bottom-8 truncate text-center text-[13px] text-white/70 sm:-bottom-7">
              {open + 1} / {count} · <span className="text-[#e0b876]">{current.category}</span> · {current.alt}
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
