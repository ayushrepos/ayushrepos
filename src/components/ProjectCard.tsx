import { useEffect, useRef, useState, type TouchEvent } from "react";
import type { Project } from "../data";
import { Icon } from "./Icons";

export function ProjectCard({ p }: { p: Project }) {
  const images = p.images ?? [];
  const hasImages = images.length > 0;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (images.length <= 1 || paused) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % images.length), 4000);
    return () => window.clearTimeout(id);
  }, [images.length, index, paused]);

  const showPrev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const showNext = () => setIndex((i) => (i + 1) % images.length);

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
    setPaused(true);
  };

  const onTouchEnd = (e: TouchEvent) => {
    setPaused(false);
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) showNext();
      else showPrev();
    }
  };

  return (
    <article
      id={`project-${p.id}`}
      className="hover-lift group flex h-full flex-col overflow-hidden rounded-[36px] bg-bg"
    >
      {hasImages && (
        <div
          className="relative overflow-hidden bg-surface2"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onTouchCancel={() => setPaused(false)}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex transition-transform duration-500 ease-out will-change-transform"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {images.map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="aspect-[16/10] w-full shrink-0 select-none object-cover object-top"
              />
            ))}
          </div>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={showPrev}
                aria-label={`Previous ${p.title} screenshot`}
                className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
              >
                <Icon name="chevron_left" className="!text-[20px]" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label={`Next ${p.title} screenshot`}
                className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
              >
                <Icon name="chevron_right" className="!text-[20px]" />
              </button>
              <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                {images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show ${p.title} screenshot ${i + 1}: ${img.alt}`}
                    aria-current={i === index}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      i === index ? "w-5 bg-white" : "w-2 bg-white/50 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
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
      </div>
    </article>
  );
}
