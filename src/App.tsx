import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { categories, profile, projects, services, skillGroups, socials, type Tone } from "./data";
import { Icon, socialIcon } from "./components/Icons";
import { Reveal } from "./components/Reveal";
import { ProjectCard } from "./components/ProjectCard";
import { QuoteOfTheDay } from "./components/QuoteOfTheDay";
import { DinoPage } from "./components/DinoPage";
import { isGameId, pickRandomGame } from "./components/GameShell";
import { SearchBar, type Suggestion } from "./components/SearchBar";
import { cn } from "./utils/cn";

const toneVar: Record<Tone, string> = {
  blue: "var(--g-blue)",
  red: "var(--g-red)",
  yellow: "var(--g-yellow)",
  green: "var(--g-green)",
};

const tabs = [
  { id: "work", label: "Projects" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

const rotating = [
  "scalable REST APIs",
  "Spring Boot microservices",
  "reliable backend systems",
  "clean database schemas",
];

function useMumbaiTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(
        new Intl.DateTimeFormat("en-IN", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        })
          .format(new Date())
          .toUpperCase()
      );
    f();
    const id = setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return t;
}

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = ids.map((i) => document.getElementById(i)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((e) => io.observe(e));
    const onScroll = () => {
      if (window.scrollY < 300) setActive("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [ids]);
  return active;
}

function ToneIcon({ name, tone, size = 48 }: { name: string; tone: Tone; size?: number }) {
  return (
    <span
      className="tone-icon grid shrink-0 place-items-center rounded-full"
      style={{
        width: size,
        height: size,
        background: `color-mix(in srgb, ${toneVar[tone]} 16%, var(--bg))`,
        color: `color-mix(in srgb, ${toneVar[tone]} 75%, var(--fg))`,
      }}
    >
      <Icon name={name} />
    </span>
  );
}

function SectionHead({ title, sub }: { title: string; sub: string }) {
  const id = `heading-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
  return (
    <Reveal className="mb-8 max-w-2xl">
      <h2 id={id} className="text-[clamp(2rem,4vw,2.75rem)] font-normal leading-tight tracking-tight">
        {title}
      </h2>
      <p className="mt-3 text-base leading-6 text-muted sm:text-lg sm:leading-7">{sub}</p>
    </Reveal>
  );
}

function Portfolio() {
  const [menu, setMenu] = useState(false);
  const [attached, setAttached] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [filter, setFilter] = useState("All");
  const [snack, setSnack] = useState<string | null>(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [ind, setInd] = useState({ l: 0, w: 0, o: 0 });
  const time = useMumbaiTime();
  const active = useScrollSpy(useMemo(() => tabs.map((t) => t.id), []));

  /* The attached full-width bar is for desktop only; mobile keeps the floating pill */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  /* Navbar bubble: floats at the top, attaches flat to the top edge after scrolling */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setAttached((prev) => (y > 24 ? true : y < 8 ? false : prev));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Sliding pill indicator behind the active nav tab */
  useEffect(() => {
    const measure = () => {
      const i = tabs.findIndex((t) => t.id === active);
      const el = i >= 0 ? linkRefs.current[i] : null;
      if (!el || !el.offsetWidth) {
        setInd((s) => ({ ...s, o: 0 }));
        return;
      }
      setInd({ l: el.offsetLeft, w: el.offsetWidth, o: 1 });
    };
    measure();
    const t = setTimeout(measure, 120);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [active]);

  useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % rotating.length), 2600);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!snack) return;
    const id = setTimeout(() => setSnack(null), 3200);
    return () => clearTimeout(id);
  }, [snack]);

  const goTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
  }, []);

  const goProject = useCallback((pid: string) => {
    setFilter("All");
    setTimeout(() => {
      document.getElementById(`project-${pid}`)?.scrollIntoView({ behavior: "auto", block: "center" });
    }, 60);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      /* ignore */
    }
    setSnack("Email address copied to clipboard");
  };

  const lucky = () => {
    window.location.hash = pickRandomGame();
  };

  const items: Suggestion[] = useMemo(
    () => [
      { label: "projects", keywords: "work portfolio featured", run: () => goTo("work") },
      { label: "about Ayush Patil", keywords: "bio who education college", run: () => goTo("about") },
      { label: "skills", keywords: "tech stack java spring tools", run: () => goTo("skills") },
      { label: "services", keywords: "what i do hire", run: () => goTo("services") },
      { label: "contact", keywords: "email hire reach message", run: () => goTo("contact") },
      { label: "Java backend developer Mumbai", keywords: "ayush", run: () => goTo("about") },
      { label: "PRP College of Engineering and Technology", keywords: "education university mumbai", run: () => goTo("about") },
      { label: "Spring Boot projects", keywords: "java api microservices", run: () => goTo("work") },
      { label: "ayushrepos github", keywords: "code repos", icon: "code", run: () => window.open("https://github.com/ayushrepos", "_blank") },
      { label: "ayushrepos@gmail.com", keywords: "mail email", icon: "mail", run: copyEmail },
      ...projects.map((p) => ({
        label: p.title,
        keywords: `${p.category} ${p.tags.join(" ")} project`,
        icon: "folder_open",
        run: () => goProject(p.id),
      })),
    ],
    [goTo, goProject]
  );

  const defaults: Suggestion[] = useMemo(
    () => [
      { label: "Featured projects", icon: "history", run: () => goTo("work") },
      { label: "About Ayush Patil", icon: "history", run: () => goTo("about") },
      { label: "Java & Spring Boot skills", icon: "history", run: () => goTo("skills") },
      { label: "Contact Ayush", icon: "history", run: () => goTo("contact") },
    ],
    [goTo]
  );

  const visible = projects.filter((p) => filter === "All" || p.category === filter);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    setSnack("Opening your email app…");
    setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    }, 500);
  };

  return (
    <div className="min-h-screen overflow-x-clip">
      <a href="#work" className="skip-link btn btn-filled">
        Skip to content
      </a>
      {/* Site-wide ambient aura */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="site-aura absolute left-1/2 top-[16%] h-[1000px] w-[min(2400px,350%)] rounded-full" />
        <div className="site-aura site-aura-2 absolute left-[68%] top-[72%] h-[850px] w-[min(1900px,300%)] rounded-full" />
      </div>
      {/* TOP APP BAR */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className="mx-auto flex h-16 items-center gap-2 bg-surface2/80 backdrop-blur-2xl backdrop-saturate-150 px-4 sm:px-5"
          style={{
            width: attached && isDesktop && !menu ? "100vw" : "min(72rem, calc(100vw - 1.5rem))",
            marginTop: attached && isDesktop && !menu ? 0 : 12,
            borderRadius: attached && isDesktop && !menu ? "0 0 36px 36px" : "999px",
            transition:
              "width 800ms cubic-bezier(0.2, 0, 0, 1), margin-top 800ms cubic-bezier(0.2, 0, 0, 1), border-radius 800ms cubic-bezier(0.2, 0, 0, 1)",
            willChange: "width, border-radius, margin-top",
          }}
        >
          <button
            className="icon-btn hamburger-btn md:hidden"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => setMenu((m) => !m)}
          >
            <span key={menu ? "close" : "menu"} className="icon-pop">
              <Icon name={menu ? "close" : "menu"} />
            </span>
          </button>
          <a
            href="#top"
            className="group flex items-center gap-3 rounded-full px-2 py-1 transition-transform duration-500 t-spring hover:scale-[1.04] active:scale-95"
          >
            <span className="logo-dots grid grid-cols-2 gap-[3px]" aria-hidden>
              <i className="h-2.5 w-2.5 rounded-full bg-gblue" />
              <i className="h-2.5 w-2.5 rounded-full bg-gred" />
              <i className="h-2.5 w-2.5 rounded-full bg-gyellow" />
              <i className="h-2.5 w-2.5 rounded-full bg-ggreen" />
            </span>
            <span className="text-base font-medium text-fg">Ayush Patil</span>
          </a>

          <nav className="relative ml-4 hidden h-10 items-center md:flex" aria-label="Primary">
            <span
              aria-hidden
              className="absolute top-1/2 h-10 -translate-y-1/2 rounded-full bg-pcont"
              style={{ left: ind.l, width: ind.w, opacity: ind.o }}
            />
            {tabs.map((t, i) => (
              <a
                key={t.id}
                href={`#${t.id}`}
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                className={cn(
                  "relative z-10 flex h-10 items-center rounded-full px-4 text-sm font-medium",
                  active === t.id ? "text-onpcont" : "text-muted hover:bg-surface2 hover:text-fg"
                )}
              >
                {t.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <a href="#contact" className="btn btn-filled ml-1 !px-5 max-[400px]:hidden max-sm:!px-4">
              Hire me
            </a>
          </div>
        </div>

            {menu && (
          <nav
            className="dropdown mx-auto mt-2 w-[calc(100vw-1.5rem)] max-w-6xl rounded-[32px] border border-white/10 bg-surface2/55 p-2 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-3xl backdrop-saturate-150 md:hidden"
            aria-label="Mobile"
          >
            {tabs.map((t, i) => (
              <a
                key={t.id}
                href={`#${t.id}`}
                onClick={() => setMenu(false)}
                style={{ "--sd": `${i * 45}ms` } as CSSProperties}
                className={cn(
                  "anim-item flex h-12 items-center rounded-full px-5 text-[15px] font-medium transition-[background-color,transform] duration-300 t-emph active:scale-[0.98]",
                  active === t.id ? "bg-pcont text-onpcont" : "text-fg hover:bg-surface"
                )}
              >
                {t.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top" className="flex flex-col gap-4 px-3 pt-24 sm:gap-6 sm:px-6 sm:pt-28">
        {/* HERO */}
        <section className="relative isolate flex min-h-[92svh] w-full flex-col items-center justify-center overflow-hidden rounded-[40px] bg-surface px-4 pb-20 pt-24 text-center sm:rounded-[56px] sm:px-6 sm:pb-24 sm:pt-32">
          <div aria-hidden className="hero-spot pointer-events-none absolute inset-0 -z-10" />
          <div className="hero-stage flex w-full flex-col items-center">
            <h1
              aria-label="Ayush Patil"
              className="mb-1 flex flex-wrap items-baseline justify-center gap-x-[0.2em] text-[clamp(2.9rem,9vw,6.25rem)] font-normal leading-[0.95] tracking-[-0.045em]"
            >
              {["Ayush", "Patil"].map((word, wi) => (
                <span key={word} className="inline-flex" aria-hidden>
                  {word.split("").map((ch, ci) => (
                    <span
                      key={`${ch}-${ci}`}
                      className="hero-name-letter"
                      style={{ "--ld": `${(wi * 5 + ci) * 45 + 60}ms` } as CSSProperties}
                    >
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <p className="mt-5 text-lg font-medium text-fg/75 sm:text-2xl sm:leading-9">
              Java Backend Developer <span className="text-muted">from Mumbai</span>
            </p>
            <p className="word-stage mt-1.5 flex h-9 items-center justify-center gap-2 text-base sm:text-[22px]">
              <span className="text-muted">I build</span>
              <span className="inline-grid text-left">
                {rotating.map((w, i) => (
                  <span
                    key={w}
                    aria-hidden={i !== roleIdx}
                    className={cn(
                      "col-start-1 row-start-1 font-medium whitespace-nowrap text-primary",
                      i === roleIdx ? "roll-in" : "invisible"
                    )}
                  >
                    {w}
                  </span>
                ))}
              </span>
            </p>

            <div className="mt-10 w-full">
              <SearchBar items={items} defaults={defaults} />
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button className="btn btn-filled hero-cta" onClick={() => goTo("work")}>
                  Explore projects
                  <Icon name="arrow_downward" className="!text-[18px]" />
                </button>
                <button className="btn btn-gray hero-cta" onClick={lucky}>
                  I'm feeling lucky
                  <Icon name="auto_awesome" className="!text-[18px]" />
                </button>
              </div>
            </div>

          </div>
        </section>

        <QuoteOfTheDay />

        {/* PROJECTS */}
        <section id="work" aria-labelledby="heading-featured-projects" className="rounded-[40px] bg-surface sm:rounded-[56px]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24">
            <SectionHead
              title="Featured projects"
              sub="A selection of backend systems, APIs and full-stack apps. These are placeholders for now — real case studies are on the way."
            />
            <Reveal className="mb-10 flex flex-wrap gap-2">
              {categories.map((c) => (
                <button key={c} className="chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                  {filter === c && <Icon name="check" className="icon-pop !text-[18px]" />}
                  {c}
                </button>
              ))}
            </Reveal>

            <div key={filter} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((p) => (
                <Reveal key={p.id} className="h-full">
                  <ProjectCard p={p} />
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-12 flex justify-center">
              <a href="https://github.com/ayushrepos" target="_blank" rel="noreferrer" className="btn btn-outlined">
                <socialIcon.GitHub className="h-[18px] w-[18px]" />
                More on GitHub
              </a>
            </Reveal>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" aria-labelledby="heading-about-me" className="rounded-[40px] bg-surface sm:rounded-[56px]">
          <div className="mx-auto max-w-4xl px-5 py-16 sm:px-6 sm:py-24">
            <div>
              <SectionHead
                title="About me"
                sub="Backend engineer in the making — I like the part of software you don't see, but always feel."
              />
              <Reveal>
                <div className="space-y-5 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                  <p>
                    I'm <span className="text-fg">Ayush Patil</span>, a Java developer from Mumbai. I enjoy designing
                    the APIs, data models and services that make an application feel fast and dependable.
                  </p>
                  <p>
                    I care about readable code, sensible architecture and shipping things that actually work. Outside
                    of coursework I'm building projects, reading about system design and contributing to repos.
                  </p>
                </div>
              </Reveal>

              <Reveal>
                <h3 className="mb-4 mt-12 text-sm font-medium uppercase tracking-widest text-muted">Education</h3>
                <div className="hover-lift group flex flex-col gap-4 rounded-[36px] bg-bg p-5 sm:flex-row sm:gap-5 sm:p-6">
                  <ToneIcon name="school" tone="blue" size={56} />
                  <div>
                    <p className="text-xl font-medium">{profile.degree}</p>
                    <p className="mt-1 text-muted">{profile.college}</p>
                    <p className="text-muted">Affiliated to {profile.university}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="chip !h-7 !text-[13px]">Data Structures</span>
                      <span className="chip !h-7 !text-[13px]">DBMS</span>
                      <span className="chip !h-7 !text-[13px]">Operating Systems</span>
                      <span className="chip !h-7 !text-[13px]">Computer Networks</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" aria-labelledby="heading-skills-tools" className="rounded-[40px] bg-surface sm:rounded-[56px]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24">
            <SectionHead title="Skills & tools" sub="The technologies I reach for when building and shipping backend software." />
            <div className="grid gap-6 md:grid-cols-3">
              {skillGroups.map((g) => (
                <Reveal key={g.title}>
                  <div className="hover-lift group h-full rounded-[36px] bg-bg p-5 sm:p-6">
                    <ToneIcon name={g.icon} tone={g.tone} />
                    <h3 className="mb-5 mt-5 text-[22px] font-medium">{g.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {g.items.map((s) => (
                        <span key={s} className="chip">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" aria-labelledby="heading-what-i-can-do-for-you" className="rounded-[40px] bg-surface sm:rounded-[56px]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24">
            <SectionHead title="What I can do for you" sub="From a single endpoint to a complete service architecture." />
            <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <Reveal key={s.title}>
                  <div className="group transition-transform duration-200 t-decel hover:-translate-y-1.5">
                    <ToneIcon name={s.icon} tone={s.tone} />
                    <h3 className="mt-5 text-[22px] font-medium leading-7">{s.title}</h3>
                    <p className="mt-2 leading-6 text-muted">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" aria-labelledby="heading-get-in-touch" className="rounded-[40px] bg-surface sm:rounded-[56px]">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHead
                title="Get in touch"
                sub="Have an opportunity, a project idea or just want to say hi? My inbox is always open."
              />
              <Reveal>
                <button
                  onClick={copyEmail}
                  className="hover-lift group flex w-full max-w-md items-center gap-4 rounded-[28px] bg-bg p-4 text-left active:scale-[0.98]"
                >
                  <ToneIcon name="mail" tone="red" size={44} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-muted">Email</span>
                    <span className="block truncate text-base sm:text-lg">{profile.email}</span>
                  </span>
                  <Icon
                    name="content_copy"
                    className="text-muted transition-all duration-150 t-spring group-hover:rotate-6 group-hover:scale-110 group-hover:text-primary"
                  />
                </button>

                <ul className="mt-6 flex max-w-md flex-col gap-1 overflow-hidden rounded-[32px] bg-bg p-2">
                  {socials
                    .filter((s) => s.name !== "Mail")
                    .map((s) => {
                      const I = socialIcon[s.name];
                      return (
                        <li key={s.name}>
                          <a
                            href={s.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center gap-4 rounded-full px-4 py-3 transition-[background-color,transform] duration-150 t-emph hover:bg-surface active:scale-[0.98]"
                          >
                            <span className="grid h-10 w-10 place-items-center rounded-full bg-surface2 transition-transform duration-500 t-spring group-hover:-rotate-6 group-hover:scale-110">
                              <I className="h-5 w-5" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-[15px] font-medium">{s.name}</span>
                              <span className="block truncate text-sm text-muted">{s.handle}</span>
                            </span>
                            <Icon
                              name="arrow_outward"
                              className="!text-[20px] text-muted transition-transform duration-300 t-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </a>
                        </li>
                      );
                    })}
                </ul>
              </Reveal>
            </div>

            <Reveal>
              <form
                onSubmit={submit}
                className="rounded-[36px] bg-bg p-5 sm:p-8"
              >
                <h3 className="mb-6 text-[22px] font-medium">Send a message</h3>
                <div className="space-y-5">
                  <div className="field">
                    <input
                      id="name"
                      required
                      placeholder=" "
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    <label htmlFor="name">Your name</label>
                  </div>
                  <div className="field">
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder=" "
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    <label htmlFor="email">Email address</label>
                  </div>
                  <div className="field">
                    <textarea
                      id="message"
                      required
                      rows={5}
                      placeholder=" "
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                    <label htmlFor="message">Message</label>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-muted">Opens your email app with the message ready to send.</p>
                  <button type="submit" className="btn btn-filled">
                    Send
                    <Icon name="send" className="!text-[18px]" />
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER — Google style */}
      <footer className="mt-4 overflow-hidden rounded-t-[40px] bg-surface2 text-sm text-muted sm:mt-6 sm:rounded-t-[56px]">
        <div className="mx-auto max-w-7xl px-5 pb-7 pt-10 sm:px-6 sm:pt-12">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <a
              href="#top"
              className="group flex items-center gap-3 rounded-full py-1 pr-2 transition-transform duration-500 t-spring hover:scale-[1.03] active:scale-95"
            >
              <span className="logo-dots grid grid-cols-2 gap-[3px]" aria-hidden>
                <i className="h-2.5 w-2.5 rounded-full bg-gblue" />
                <i className="h-2.5 w-2.5 rounded-full bg-gred" />
                <i className="h-2.5 w-2.5 rounded-full bg-gyellow" />
                <i className="h-2.5 w-2.5 rounded-full bg-ggreen" />
              </span>
              <span className="text-base font-medium text-fg">
                Ayush <span className="text-muted">Patil</span>
              </span>
            </a>
            <span className="inline-flex items-center gap-2 rounded-full bg-bg px-4 py-2">
              <Icon name="location_on" className="!text-[18px] text-gred" />
              <span className="font-medium text-fg">Mumbai, India</span>
              <span className="hidden sm:inline">· {time || "—"}</span>
            </span>
          </div>

          <div className="mt-7 h-px bg-muted/30" aria-hidden />

          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <div className="flex flex-wrap gap-x-1 gap-y-1">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target={s.name === "Mail" ? undefined : "_blank"}
                  rel="noreferrer"
                  className="rounded-full px-3 py-1.5 transition-all duration-150 t-emph hover:bg-bg hover:text-fg active:scale-95"
                >
                  {s.name}
                </a>
              ))}
            </div>
            <p>© {new Date().getFullYear()} Ayush Patil</p>
          </div>
        </div>
      </footer>

      {/* SNACKBAR */}
      {snack && (
        <div
          role="status"
          className="snack fixed bottom-24 left-1/2 z-[60] flex min-h-12 max-w-[calc(100vw-2rem)] items-center gap-3 rounded-full bg-[#303134] px-5 py-3 text-sm text-[#e8eaed] sm:bottom-6"
        >
          <Icon name="check_circle" className="!text-[20px] text-[#81c995]" />
          {snack}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------- 404 ---------------------------------- */

function NotFoundPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "404 — Page not found | Ayush Patil";
    const existing = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const meta: HTMLMetaElement = existing ?? document.createElement("meta");
    if (!existing) {
      meta.name = "robots";
      document.head.appendChild(meta);
    }
    const prevRobots = meta.content;
    meta.content = "noindex, follow";
    return () => {
      document.title = prevTitle;
      if (existing) meta.content = prevRobots;
      else meta.remove();
    };
  }, []);

  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-bg px-6 py-20 text-center">
      <p aria-hidden className="text-[clamp(4.5rem,14vw,9rem)] font-normal leading-none tracking-[-0.04em]">
        <span className="hero-letter text-gblue" style={{ "--ld": "0ms" } as CSSProperties}>
          4
        </span>
        <span className="hero-letter text-gred" style={{ "--ld": "90ms" } as CSSProperties}>
          0
        </span>
        <span className="hero-letter text-gyellow" style={{ "--ld": "180ms" } as CSSProperties}>
          4
        </span>
      </p>
      <h1 className="mt-4 text-3xl font-medium sm:text-4xl">Page not found</h1>
      <p className="mt-3 max-w-md text-base leading-7 text-muted sm:text-lg">
        The page you're looking for doesn't exist or has been moved. Head back home — or jump straight to the
        projects.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={import.meta.env.BASE_URL} className="btn btn-filled">
          Back to homepage
        </a>
        <a href={`${import.meta.env.BASE_URL}#work`} className="btn btn-gray">
          Explore projects
        </a>
      </div>
    </main>
  );
}

const validHashes = [
  "top",
  "work",
  "about",
  "skills",
  "services",
  "contact",
  "dino",
  "ball",
];

const BASE = import.meta.env.BASE_URL;

function currentIsNotFound() {
  const pathname = window.location.pathname;
  const root = BASE.replace(/\/$/, "");
  const path = root && pathname.startsWith(root) ? pathname.slice(root.length) : pathname;
  if (path === "" || path === "/" || path === "/index.html") {
    const hash = window.location.hash.slice(1);
    return hash !== "" && !validHashes.includes(hash);
  }
  return true;
}

export default function App() {
  const [notFound, setNotFound] = useState(currentIsNotFound);
  const [hash, setHash] = useState(() => window.location.hash.slice(1));

  useEffect(() => {
    const check = () => {
      setNotFound(currentIsNotFound());
      setHash(window.location.hash.slice(1));
    };
    window.addEventListener("popstate", check);
    window.addEventListener("hashchange", check);
    return () => {
      window.removeEventListener("popstate", check);
      window.removeEventListener("hashchange", check);
    };
  }, []);

  if (notFound) return <NotFoundPage />;
  if (hash === "dino" || hash === "ball") return <DinoPage />;
  if (isGameId(hash)) return <DinoPage />;
  return <Portfolio />;
}
