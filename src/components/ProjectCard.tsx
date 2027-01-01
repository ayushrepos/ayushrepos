import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Project } from "../data";
import { Icon } from "./Icons";

export function ProjectCard({ p }: { p: Project }) {
  const images = p.images ?? [];
  const hasImages = images.length > 0;
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightbox, images.length]);

  const openImage = lightbox !== null ? images[lightbox] : null;

  const body = (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-[22px] font-medium leading-7 transition-colors duration-150 group-hover:text-primary">{p.title}</h3>
        <span className="font-mono text-xs text-muted">{p.year}</span>
      </div>
      <p className="mt-1 text-sm text-muted">{p.kind}</p>
      <p className="mt-4 text-[15px] leading-6 text-muted">{p.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span key={t} className="chip !h-7 !text-[13px] !font-normal text-muted">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-1 pt-6">
        <a
          href={p.href}
          target="_blank"
          rel="noreferrer"
          aria-label={p.cta ? `${p.cta}: ${p.title}` : `View ${p.title} code on GitHub`}
          className="btn btn-tonal !px-5"
        >
          {p.cta ?? "View code"}
          <Icon name="arrow_outward" className="!text-[18px] transition-transform duration-150 t-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
        {!hasImages && <span className="ml-auto text-xs text-muted">Placeholder</span>}
      </div>
    </>
  );

  return (
    <article
      id={`project-${p.id}`}
      className="hover-lift group flex h-full flex-col overflow-hidden rounded-[36px] bg-bg"
    >
      {hasImages ? (
        <div className="flex flex-1 flex-col md:flex-row">
          <div className="grid grid-cols-2 gap-2 p-3 pb-0 md:w-[54%] md:shrink-0 md:p-4 md:pr-0">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`Enlarge screenshot ${i + 1}: ${img.alt}`}
                className="group/tile relative overflow-hidden rounded-[18px] bg-surface2 outline-offset-2"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 t-emph group-hover/tile:scale-105"
                />
                <span
                  aria-hidden
                  className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100"
                >
                  <Icon name="zoom_in" className="!text-[16px]" />
                </span>
              </button>
            ))}
          </div>
          <div className="flex min-w-0 flex-1 flex-col p-5 md:p-6 md:pl-4">{body}</div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col p-5 sm:p-6">{body}</div>
      )}

      {openImage &&
        lightbox !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${p.title} screenshots`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close screenshot viewer"
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
            >
              <Icon name="close" />
            </button>

            <figure
              className="flex max-h-full w-full max-w-6xl flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative inline-flex max-w-full items-center justify-center">
                {images.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setLightbox((i) => (i === null ? i : (i - 1 + images.length) % images.length))}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
                  >
                    <Icon name="chevron_left" />
                  </button>
                )}
                <img
                  src={openImage.src}
                  alt={openImage.alt}
                  className="max-h-[74vh] w-auto max-w-full rounded-[20px] object-contain"
                />
                {images.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setLightbox((i) => (i === null ? i : (i + 1) % images.length))}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
                  >
                    <Icon name="chevron_right" />
                  </button>
                )}
              </div>
              <figcaption className="flex w-full flex-wrap items-center justify-between gap-2 px-1 text-sm text-white/75">
                <span>{openImage.alt}</span>
                <span className="font-mono text-xs">
                  {lightbox + 1} / {images.length}
                </span>
              </figcaption>
            </figure>
          </div>,
          document.body
        )}
    </article>
  );
}
