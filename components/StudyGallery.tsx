"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { StudyGenerationMeta } from "@/components/StudyGenerationMeta";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { StudyImage } from "@/lib/studies";

export function StudyGallery({ images, label, thumbnails = false, seeAllHref, showGeneration = false }: {
  images: readonly StudyImage[];
  label: string;
  thumbnails?: boolean;
  seeAllHref?: string;
  showGeneration?: boolean;
}) {
  const trackId = useId();
  const track = useRef<HTMLDivElement>(null);
  const activeIndex = useRef(0);
  const trackWidth = useRef(0);
  const [active, setActive] = useState(0);
  const generation = images[active]?.generation;

  function goTo(index: number) {
    const element = track.current;
    if (!element) return;

    const target = Math.max(0, Math.min(index, images.length - 1));
    // A pending resize must not restore the slide from before this navigation.
    activeIndex.current = target;
    trackWidth.current = element.clientWidth;
    setActive(target);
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
      End: images.length - 1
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
    <figure className="garden-gallery" aria-label={`${label} studies`} aria-roledescription="carousel">
      <div
        className="garden-track"
        id={trackId}
        ref={track}
        tabIndex={0}
        role="group"
        aria-label={`${label} images`}
        onKeyDown={onKeyDown}
        onScroll={(event) => {
          const element = event.currentTarget;
          if (element.clientWidth !== trackWidth.current) return;
          const index = Math.round(element.scrollLeft / element.clientWidth);
          activeIndex.current = Math.max(0, Math.min(index, images.length - 1));
          setActive(activeIndex.current);
        }}
      >
        {images.map((image, index) => (
          <div
            className="garden-slide"
            key={image.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${images.length}`}
            aria-hidden={index !== active}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={1600}
              height={800}
              sizes="(max-width: 720px) calc(100vw - 40px), 680px"
              priority={index === 0}
              draggable={false}
            />
          </div>
        ))}
      </div>

      <figcaption>
        <div className="garden-caption">
          {seeAllHref ? (
            <Link className="studies-link" href={seeAllHref} aria-label="See all studies">See all</Link>
          ) : (
            <span className="study-caption-label">{label}</span>
          )}
          <div className="garden-controls">
            <span
              className="garden-count"
              aria-label={`Image ${active + 1} of ${images.length}`}
              aria-live="polite"
              aria-atomic="true"
            >
              {String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              aria-label="Previous image"
              aria-controls={trackId}
              title="Previous image"
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
            >
              <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              aria-controls={trackId}
              title="Next image"
              onClick={() => goTo(active + 1)}
              disabled={active === images.length - 1}
            >
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
        {showGeneration && generation && <StudyGenerationMeta generation={generation} live />}
      </figcaption>

      {thumbnails && images.length > 1 && (
        <div className="study-thumbnails" role="group" aria-label="Choose an image">
          {images.map((image, index) => (
            <button
              type="button"
              key={image.id}
              aria-label={`View image ${index + 1}: ${image.theme}`}
              aria-pressed={active === index}
              aria-controls={trackId}
              onClick={() => goTo(index)}
            >
              <Image src={image.src} alt={image.alt} width={320} height={160}
                sizes="(max-width: 620px) calc((100vw - 48px) / 2), 164px" draggable={false} />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
