import type { Project } from "../data";
import { Icon } from "./Icons";

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article
      id={`project-${p.id}`}
      className="hover-lift group flex h-full flex-col overflow-hidden rounded-[36px] bg-bg"
    >
      {p.image && (
        <img
          src={p.image}
          alt={`${p.title} screenshot`}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top"
        />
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
            aria-label={`View ${p.title} code on GitHub`}
            className="btn btn-tonal !px-5"
          >
            View code
            <Icon name="arrow_outward" className="!text-[18px] transition-transform duration-150 t-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          {!p.image && <span className="ml-auto text-xs text-muted">Placeholder</span>}
        </div>
      </div>
    </article>
  );
}
