"use client";

import Image from "next/image";
import { type KeyboardEvent, useState } from "react";
import { type HomeImage, ROOM_TYPE_LABELS } from "@/lib/homes/types";

function ChevronLeftIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function HomeGallery({
  images,
  title,
}: {
  images: HomeImage[];
  title: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) return null;

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const activeImage = images[safeIndex];
  const hasMultiple = images.length > 1;

  const showPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  };

  return (
    <section aria-label={`${title} photo gallery`} onKeyDown={handleKeyDown}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-forest/10">
        <Image
          src={activeImage.src}
          alt={activeImage.alt || title}
          fill
          preload
          sizes="(min-width: 1024px) 58vw, 100vw"
          placeholder={typeof activeImage.src === "string" ? undefined : "blur"}
          className="object-cover"
        />

        <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3.5 py-1.5 text-xs font-medium text-forest shadow-sm">
          {ROOM_TYPE_LABELS[activeImage.roomType]}
        </span>

        {hasMultiple ? (
          <>
            <span className="absolute right-4 top-4 rounded-full bg-forest/75 px-3 py-1 text-xs font-medium text-cream backdrop-blur-sm">
              {safeIndex + 1} / {images.length}
            </span>

            <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 items-center justify-between pointer-events-none">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous photo"
                className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 bg-forest/60 text-cream backdrop-blur-md transition-colors hover:bg-forest"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 bg-forest/60 text-cream backdrop-blur-md transition-colors hover:bg-forest"
              >
                <ChevronRightIcon />
              </button>
            </div>
          </>
        ) : null}
      </div>

      {hasMultiple ? (
        <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-6">
          {images.map((image, index) => {
            const isSelected = index === safeIndex;
            const roomLabel = ROOM_TYPE_LABELS[image.roomType];

            return (
              <button
                key={`${image.alt}-${index}`}
                type="button"
                aria-label={`View photo ${index + 1}: ${roomLabel}`}
                aria-pressed={isSelected}
                onClick={() => setActiveIndex(index)}
                className={`group relative aspect-[4/3] overflow-hidden rounded-2xl bg-forest/10 transition-opacity ${
                  isSelected
                    ? "ring-2 ring-clay ring-offset-2 ring-offset-paper"
                    : "opacity-65 hover:opacity-100"
                }`}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="140px"
                  placeholder={
                    typeof image.src === "string" ? undefined : "blur"
                  }
                  className="object-cover"
                />
                <span className="absolute inset-x-1 bottom-1 truncate rounded-full bg-forest/75 px-2 py-0.5 text-[10px] font-medium text-cream backdrop-blur-sm">
                  {roomLabel}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}
