import { useEffect, useState, type CSSProperties } from "react";

type Quote = { q: string; a: string };

const FALLBACK_QUOTES: Quote[] = [
  { q: "First, solve the problem. Then, write the code.", a: "John Johnson" },
  { q: "Simplicity is the soul of efficiency.", a: "Austin Freeman" },
  { q: "Make it work, make it right, make it fast.", a: "Kent Beck" },
  { q: "Talk is cheap. Show me the code.", a: "Linus Torvalds" },
  { q: "Premature optimization is the root of all evil.", a: "Donald Knuth" },
  { q: "The best way to predict the future is to invent it.", a: "Alan Kay" },
  { q: "Code is like humor. When you have to explain it, it's bad.", a: "Cory House" },
  { q: "Before software can be reusable it first has to be usable.", a: "Ralph Johnson" },
  { q: "Programs must be written for people to read.", a: "Harold Abelson" },
  { q: "Any fool can write code that a computer can understand.", a: "Martin Fowler" },
  { q: "Experience is the name everyone gives to their mistakes.", a: "Oscar Wilde" },
];

const MAX_QUOTES = 12;

// One shared request, so both quote sections show the same fresh set
// and we do not hit the API twice per page load.
let quotesPromise: Promise<Quote[]> | null = null;

function loadQuotes(): Promise<Quote[]> {
  if (!quotesPromise) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    quotesPromise = fetch("https://zenquotes.io/api/quotes", { signal: ctrl.signal, cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("quote fetch failed");
        return res.json();
      })
      .then((data: unknown) => {
        const arr = Array.isArray(data) ? (data as Quote[]) : [];
        const seen = new Set<string>();
        const list: Quote[] = [];
        for (const item of arr) {
          if (!item?.q || !item?.a) continue;
          const q = item.q.trim();
          if (q.length < 12 || q.length > 140) continue;
          const key = q.toLowerCase();
          if (seen.has(key)) continue;
          seen.add(key);
          list.push({ q, a: item.a.trim() });
          if (list.length >= MAX_QUOTES) break;
        }
        if (!list.length) throw new Error("no quotes");
        return list;
      })
      .catch(() => {
        quotesPromise = null;
        return FALLBACK_QUOTES;
      })
      .finally(() => clearTimeout(timer));
  }
  return quotesPromise;
}

function Marquee({ quotes }: { quotes: Quote[] }) {
  // Repeat the list so each half is wide enough to fill very wide screens,
  // which keeps the -50% loop seamless.
  const reps = Math.max(1, Math.ceil(12 / quotes.length));
  const seq = Array.from({ length: reps }, () => quotes).flat();
  const duration = seq.length * 5;

  return (
    <div className="marquee w-full py-3" role="group" aria-label="Quotes">
      <div
        className="marquee-track"
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {[0, 1].map((half) => (
          <div key={half} aria-hidden={half === 1 ? true : undefined} className="marquee-half">
            {seq.map((quote, i) => (
              <div
                key={`${half}-${i}`}
                className="marquee-item flex shrink-0 items-center gap-4 px-8 text-lg font-medium leading-7 text-fg/90 sm:text-xl sm:leading-9"
              >
                <span className="text-muted">“{quote.q}”</span>
                <span aria-hidden className="marquee-dot" />
                <cite className="not-italic align-sub text-xs font-medium uppercase tracking-tight text-muted">
                  {quote.a}
                </cite>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function QuoteOfTheDay() {
  const [quotes, setQuotes] = useState<Quote[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadQuotes().then((list) => {
      if (!cancelled) setQuotes(list);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!quotes) {
    return (
      <p className="py-3 text-sm text-muted/60 animate-pulse">fetching today's quotes…</p>
    );
  }

  return <Marquee quotes={quotes} />;
}
