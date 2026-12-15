"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { CloseButton } from "@/components/ui/CloseButton";
import { useDialog } from "@/components/ui/useDialog";
import type { Picture } from "@/data/details";

// On a phone you swipe through the pictures, on bigger screens they stand together. A click opens them full screen
export function Gallery({ pictures }: { pictures: Picture[] }) {
  const viewer = useDialog();
  const [place, setPlace] = useState(0);
  const go = (step: number) => setPlace((place + step + pictures.length) % pictures.length);

  return (
    <>
      <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0">
        {pictures.map((picture, index) => (
          <li
            key={index}
            className={`relative aspect-square w-[88%] shrink-0 snap-start md:w-auto ${picture.wide ? "md:col-span-2 md:aspect-4/3" : ""}`}
          >
            <button
              type="button"
              aria-label={`Open picture ${index + 1} of ${pictures.length} full screen`}
              onClick={() => {
                setPlace(index);
                viewer.current?.showModal();
              }}
              className="group absolute inset-0 cursor-zoom-in overflow-hidden"
            >
              <Frame picture={picture} first={index === 0} />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={viewer}
        aria-label="Pictures"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") go(1);
          if (event.key === "ArrowLeft") go(-1);
        }}
        className="viewer m-0 h-dvh max-h-none w-full max-w-none bg-[#efefef] text-background"
      >
        <div className="relative h-full overflow-hidden">
          <Frame key={place} picture={pictures[place]} first={false} full />
        </div>
        <CloseButton className="absolute top-3 right-3 bg-white" />
        <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-3">
          <Arrow label="Previous picture" path="m14 6-6 6 6 6" onClick={() => go(-1)} />
          <p aria-live="polite" className="rounded-full bg-white px-4 py-2 text-sm tabular-nums">
            {place + 1} / {pictures.length}
          </p>
          <Arrow label="Next picture" path="m10 6 6 6-6 6" onClick={() => go(1)} />
        </div>
      </dialog>
    </>
  );
}

type FrameProps = {
  picture: Picture;
  first: boolean; // the first picture on the page loads before everything else
  full?: boolean; // full screen: show the whole picture instead of filling the tile
};

function Frame({ picture: { src, alt, wide, cutout, glow, closeUp }, first, full }: FrameProps) {
  return (
    <span
      style={glow ? ({ "--aura": glow } as CSSProperties) : undefined}
      className={`absolute inset-0 block transition-opacity duration-700 starting:opacity-0 ${glow ? "aura bg-background" : "bg-[#efefef]"}`}
    >
      {glow && <span className="aura-light absolute inset-0" />}
      <span className={`absolute inset-0 ${glow ? "float" : ""}`}>
        <Image
          src={src}
          alt={alt}
          fill
          loading={first ? "eager" : "lazy"}
          fetchPriority={first ? "high" : "auto"}
          // A close view is scaled up, so it needs a bigger file
          sizes={wide || closeUp || full ? "(min-width: 768px) 70vw, 180vw" : "(min-width: 768px) 35vw, 88vw"}
          style={closeUp && { transformOrigin: `${closeUp.x}% ${closeUp.y}%` }}
          className={`transition-transform duration-1000 ease-out motion-reduce:transition-none ${
            closeUp ? "scale-[2.3] group-hover:scale-[2.5]" : "group-hover:scale-[1.03]"
          } ${cutout ? "p-[7%]" : ""} ${cutout || full ? "object-contain" : "object-cover"}`}
        />
      </span>
    </span>
  );
}

function Arrow({ label, path, onClick }: { label: string; path: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-12 cursor-pointer place-items-center rounded-full bg-white transition-opacity hover:opacity-70"
    >
      <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
        <path d={path} />
      </svg>
    </button>
  );
}
