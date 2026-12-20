import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { cn } from "../utils/cn";
import { Icon } from "./Icons";

export type Suggestion = { label: string; keywords?: string; icon?: string; run: () => void };

export function SearchBar({ items, defaults }: { items: Suggestion[]; defaults: Suggestion[] }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(-1);
  const wrap = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const recRef = useRef<any>(null);
  const [listening, setListening] = useState(false);
  const [shake, setShake] = useState(false);
  const [notice, setNotice] = useState("");
  const noticeTimer = useRef<number | undefined>(undefined);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return defaults;
    return items
      .filter((i) => (i.label + " " + (i.keywords ?? "")).toLowerCase().includes(s))
      .sort((a, b) => Number(b.label.toLowerCase().startsWith(s)) - Number(a.label.toLowerCase().startsWith(s)))
      .slice(0, 7);
  }, [q, items, defaults]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const choose = (s: Suggestion) => {
    try {
      recRef.current?.abort?.();
    } catch {
      /* ignore */
    }
    setListening(false);
    setOpen(false);
    setQ("");
    setIdx(-1);
    input.current?.blur();
    s.run();
  };

  /* Voice search via the Web Speech API */
  useEffect(() => {
    return () => {
      try {
        recRef.current?.abort?.();
      } catch {
        /* ignore */
      }
    };
  }, []);

  const showNotice = (msg: string) => {
    setNotice(msg);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(""), 2800);
  };

  const toggleVoice = () => {
    if (listening) {
      try {
        recRef.current?.abort?.();
      } catch {
        /* ignore */
      }
      setListening(false);
      return;
    }
    const SR =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setShake(true);
      showNotice("Voice search isn't supported in this browser");
      window.setTimeout(() => setShake(false), 500);
      return;
    }
    let rec: any;
    try {
      rec = new SR();
      rec.lang = "en-IN";
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.onstart = () => setListening(true);
    rec.onresult = (e: any) => {
      let interim = "";
      let final = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) final += r[0].transcript;
        else interim += r[0].transcript;
      }
      const text = (final || interim).trim();
      if (!text) return;
      setQ(text);
      setOpen(true);
      setIdx(-1);
      if (final) {
        const needle = text.toLowerCase();
        const pick = items
          .filter((i) => (i.label + " " + (i.keywords ?? "")).toLowerCase().includes(needle))
          .sort(
            (a, b) =>
              Number(b.label.toLowerCase().startsWith(needle)) -
              Number(a.label.toLowerCase().startsWith(needle))
          )[0];
        window.setTimeout(() => {
          if (pick) choose(pick);
        }, 450);
      }
    };
    rec.onerror = (e: any) => {
      setListening(false);
      const code = e?.error as string | undefined;
      const msg =
        code === "not-allowed" || code === "service-not-allowed"
          ? "Microphone access was blocked"
          : code === "network"
            ? "Voice search needs a network connection"
            : code === "no-speech"
              ? "Didn't hear anything — please try again"
              : code === "aborted"
                ? ""
                : "Voice search isn't available right now";
      if (msg) showNotice(msg);
    };
    rec.onend = () => setListening(false);
      recRef.current = rec;
      setListening(true);
      rec.start();
    } catch {
      setListening(false);
      showNotice("Voice search isn't available right now");
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setIdx((i) => (i + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => (i <= 0 ? results.length - 1 : i - 1));
    } else if (e.key === "Enter") {
      const pick = results[idx >= 0 ? idx : 0];
      if (pick) choose(pick);
    } else if (e.key === "Escape") {
      setOpen(false);
      input.current?.blur();
    }
  };

  const s = q.trim().toLowerCase();

  return (
    <div ref={wrap} className="relative mx-auto h-16 w-full max-w-[600px] text-left">
      <div
        className={cn(
          "group absolute inset-x-0 top-0 z-30 overflow-hidden rounded-[32px] border-none bg-bg outline-none transition-[background-color] duration-300 t-emph focus-within:outline-none",
          open ? "" : "hover:bg-surface2"
        )}
      >
        <div className="flex h-16 items-center gap-3 px-5">
          <Icon name="search" className="text-muted transition-all duration-300 t-spring group-focus-within:scale-110 group-focus-within:text-primary" />
          <input
            ref={input}
            value={q}
            role="combobox"
            aria-expanded={open}
            aria-label="Search my portfolio"
            placeholder={
              notice
                ? notice
                : listening
                  ? "Listening… try saying “projects”"
                  : "Search my portfolio"
            }
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQ(e.target.value);
              setOpen(true);
              setIdx(-1);
            }}
            onKeyDown={onKey}
            className="h-full min-w-0 flex-1 bg-transparent text-lg text-fg outline-none placeholder:text-muted"
            style={{ outline: "none" }}
          />
          {q && (
            <button
              aria-label="Clear"
              onClick={() => {
                setQ("");
                input.current?.focus();
              }}
              className="grid h-8 w-8 place-items-center rounded-full text-muted transition-all duration-300 t-spring hover:rotate-90 hover:bg-surface2 active:scale-90"
            >
              <Icon name="close" className="!text-[20px]" />
            </button>
          )}
          <button
            type="button"
            onClick={toggleVoice}
            aria-label={listening ? "Stop voice search" : "Search by voice"}
            aria-pressed={listening}
            title={listening ? "Stop listening" : "Search by voice"}
            className={cn(
              "relative grid h-9 w-9 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-300 t-spring hover:scale-110 active:scale-90",
              listening ? "bg-pcont text-primary" : "text-gblue hover:bg-surface2",
              shake && "voice-shake"
            )}
          >
            {listening && (
              <>
                <span className="voice-ring absolute inset-0 rounded-full bg-primary/40" aria-hidden />
                <span className="voice-ring voice-ring-delay absolute inset-0 rounded-full bg-primary/25" aria-hidden />
              </>
            )}
            {listening ? (
              <span className="relative flex h-[18px] items-center gap-[3px]" aria-hidden>
                <span className="voice-bar" />
                <span className="voice-bar" style={{ animationDelay: "0.15s" }} />
                <span className="voice-bar" style={{ animationDelay: "0.3s" }} />
                <span className="voice-bar" style={{ animationDelay: "0.45s" }} />
              </span>
            ) : (
              <Icon name="mic" className="!text-[20px]" />
            )}
          </button>
        </div>

        <div
          aria-hidden={!open}
          className={cn(
            "grid transition-[grid-template-rows,opacity,visibility] duration-500 t-emph",
            open ? "visible" : "invisible"
          )}
          style={{
            gridTemplateRows: open ? "1fr" : "0fr",
            opacity: open ? 1 : 0,
            transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          <div className="overflow-hidden">
            <div className="mt-1 pb-3 pt-2">
            {results.length === 0 ? (
              <p className="px-5 py-3 text-sm text-muted">
                No matches. Try “projects”, “spring”, “skills” or “contact”.
              </p>
            ) : (
              <ul key={open ? "open" : "closed"} role="listbox" className="px-2">
                {results.map((r, i) => {
                  const lower = r.label.toLowerCase();
                  const starts = s && lower.startsWith(s);
                  return (
                    <li key={r.label} role="option" aria-selected={i === idx}>
                      <button
                        onMouseEnter={() => setIdx(i)}
                        onClick={() => choose(r)}
                        style={{ "--sd": `${i * 40}ms` } as CSSProperties}
                        className={cn(
                          "anim-item flex h-11 w-full min-w-0 items-center gap-4 rounded-full px-3 text-left text-base transition-[background-color,transform] duration-150 t-emph active:scale-[0.98]",
                          i === idx ? "bg-surface2" : ""
                        )}
                      >
                        <Icon name={r.icon ?? "search"} className="!text-[20px] text-muted" />
                        {starts ? (
                          <span className="min-w-0 flex-1 truncate">
                            {r.label.slice(0, s.length)}
                            <b className="font-medium">{r.label.slice(s.length)}</b>
                          </span>
                        ) : (
                          <b className="min-w-0 flex-1 truncate font-medium">{r.label}</b>
                        )}
                        <Icon
                          name="north_west"
                          className={cn(
                            "ml-auto !text-[18px] text-muted transition-all duration-300 t-spring",
                            i === idx ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"
                          )}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
