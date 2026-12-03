"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Put these image files in:  public/assets/team/
 * The caption is the file name without the extension (edit freely).
 */
const FOLDER = "/assets/team";
const slides = [
  "A little sneak peak into our EMG Box..jpeg",
  "A little sneak peak into our EMG Box_1.jpeg",
  "Early prototype of tiles before we shifted to Electromagnetism.jpeg",
  "First time testing our generator.jpeg",
  "Getting our paper published in this book.jpeg",
  "Hard work and late night got us here.jpeg",
  "Our first showcase event.jpeg",
  "Presenting Energy Generating Tiles research paper in IIT Guwahati.jpeg",
  "Presenting our paper at IIT Roorkee.jpeg",
  "Received Research Fellowship award for the tiles..jpeg",
  "Successfully generating electricity from the box.jpeg",
  "Team at work.jpeg",
].map((file) => ({
  src: `${FOLDER}/${encodeURIComponent(file)}`,
  caption: file.replace(/\.jpe?g$/i, ""),
}));

const AUTOPLAY_MS = 4000;

export default function TeamSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = slides.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  // Auto-advance, but stop while the pointer / keyboard focus is on the slideshow
  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, next]);

  const arrowBtn =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-ink-900/80 text-xl text-paper backdrop-blur transition hover:scale-110 hover:bg-electric hover:text-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric sm:h-12 sm:w-12 sm:text-2xl";

  return (
    <div
      className="relative mx-auto w-full max-w-4xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Our journey photo slideshow"
    >
      {/* Frame: pops out slightly on hover */}
      <figure className="overflow-hidden rounded-2xl border border-hairline bg-ink-900 shadow-lg transition-all duration-300 ease-out hover:z-[5] hover:scale-[1.04] hover:shadow-2xl">
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
          {slides.map((s, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={s.src}
              src={s.src}
              alt={s.caption}
              loading={i === 0 ? "eager" : "lazy"}
              draggable={false}
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={i !== index}
            />
          ))}
        </div>
        <figcaption
          className="border-t border-hairline px-4 py-3 text-center text-sm text-paper-dim sm:text-lg"
          aria-live="polite"
        >
          {slides[index].caption}
        </figcaption>
      </figure>

      <button type="button" onClick={prev} aria-label="Previous photo" className={`${arrowBtn} left-2 sm:-left-6`}>
        ‹
      </button>
      <button type="button" onClick={next} aria-label="Next photo" className={`${arrowBtn} right-2 sm:-right-6`}>
        ›
      </button>

      {/* Dots */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to photo ${i + 1}`}
            aria-current={i === index}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-6 bg-electric" : "w-2 bg-hairline hover:bg-paper-dim"
            }`}
          />
        ))}
      </div>
    </div>
  );
}