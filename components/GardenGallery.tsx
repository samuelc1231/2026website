"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { gardens } from "@/lib/gardens";

export function GardenGallery() {
  const track = useRef<HTMLDivElement>(null);
  const activeIndex = useRef(0);
  const trackWidth = useRef(0);
  const [active, setActive] = useState(0);

  function goTo(index: number) {
    const element = track.current;
    if (!element) return;

    const target = Math.max(0, Math.min(index, gardens.length - 1));
    element.scrollTo({
      left: target * element.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const target = {
      ArrowLeft: active - 1,
      ArrowRight: active + 1,
      Home: 0,
      End: gardens.length - 1
    }[event.key];

    if (target === undefined) return;
    event.preventDefault();
    goTo(target);
  }

  useEffect(() => {
    const element = track.current;
    if (!element) return;

    // Keep the current image aligned when the reading column changes width.
    const observer = new ResizeObserver(() => {
      const width = element.clientWidth;
      if (width === trackWidth.current) return;
      trackWidth.current = width;
      element.scrollTo({ left: activeIndex.current * width, behavior: "instant" });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="garden-gallery" aria-label="Imagined gardens" aria-roledescription="carousel">
      <div
        className="garden-track"
        id="garden-images"
        ref={track}
        tabIndex={0}
        role="group"
        aria-label="Garden images"
        onKeyDown={onKeyDown}
        onScroll={(event) => {
          const element = event.currentTarget;
          if (element.clientWidth !== trackWidth.current) return;
          const index = Math.round(element.scrollLeft / element.clientWidth);
          activeIndex.current = Math.max(0, Math.min(index, gardens.length - 1));
          setActive(activeIndex.current);
        }}
      >
        {gardens.map((garden, index) => (
          <div
            className="garden-slide"
            key={garden.slug}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${gardens.length}`}
            aria-hidden={index !== active}
          >
            <Image
              src={`/gardens/${garden.slug}.webp`}
              alt={garden.alt}
              width={1600}
              height={800}
              sizes="(max-width: 720px) calc(100vw - 40px), 680px"
              priority={index === 0}
              draggable={false}
            />
          </div>
        ))}
      </div>

      <figcaption className="garden-caption">
        <div className="garden-controls">
          <span
            className="garden-count"
            aria-label={`Image ${active + 1} of ${gardens.length}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {String(active + 1).padStart(2, "0")} / {String(gardens.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Previous garden"
            aria-controls="garden-images"
            title="Previous garden"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
          >
            <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next garden"
            aria-controls="garden-images"
            title="Next garden"
            onClick={() => goTo(active + 1)}
            disabled={active === gardens.length - 1}
          >
            <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
