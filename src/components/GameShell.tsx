import { useEffect, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { Icon } from "./Icons";

export const GAME_LIST = [
  { id: "dino", label: "Dino run" },
] as const;

export type GameId = (typeof GAME_LIST)[number]["id"];

export function isGameId(value: string): value is GameId {
  return GAME_LIST.some((g) => g.id === value);
}

/** Picks a random game, but never the same one twice in a row. */
export function pickRandomGame(): GameId {
  let last = "";
  try {
    last = sessionStorage.getItem("last-game") || "";
  } catch {
    /* ignore */
  }
  const pool = GAME_LIST.map((g) => g.id).filter((id) => id !== last);
  const pick = pool[Math.floor(Math.random() * pool.length)] ?? "dino";
  try {
    sessionStorage.setItem("last-game", pick);
  } catch {
    /* ignore */
  }
  return pick;
}

export function GameShell({
  title,
  current,
  children,
}: {
  title: string;
  current: GameId;
  children: ReactNode;
}) {
  useEffect(() => {
    const prev = document.title;
    document.title = `${title} — Ayush Patil`;
    try {
      sessionStorage.setItem("last-game", current);
    } catch {
      /* ignore */
    }
    return () => {
      document.title = prev;
    };
  }, [title, current]);

  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-bg px-3 py-8 sm:px-6">
      <div className="w-full max-w-4xl">
        <div className="mb-4 flex items-center justify-between gap-3 px-1">
          <a href="#top" className="btn btn-gray !h-10 !px-4 !text-sm">
            <Icon name="arrow_back" className="!text-[18px]" />
            Back to portfolio
          </a>
          <h1 className="text-base font-medium tracking-tight sm:text-lg">{title}</h1>
        </div>

        {children}

        <nav aria-label="All games" className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {GAME_LIST.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              aria-current={g.id === current ? "page" : undefined}
              className={cn(
                "chip h-9 !text-sm transition-[background-color,color,transform]",
                g.id === current
                  ? "!bg-pcont !text-onpcont"
                  : "hover:-translate-y-0.5 hover:text-primary"
              )}
            >
              {g.label}
            </a>
          ))}
        </nav>
      </div>
    </main>
  );
}
