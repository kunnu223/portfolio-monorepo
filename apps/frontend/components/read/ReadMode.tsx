import Image from "next/image";
import { Newsreader } from "next/font/google";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { about, experience, featured, hero, projects, site, stack, work } from "@/lib/content";
import { ModeLink, ModeToggle } from "@/components/mode/ModeToggle";
import { NIGHT_SCRIPT } from "@/components/mode/night";
import { CopyEmail, LocalTime, ReadReady, SectionNav, SmoothScroll, ThemeToggle, type NavItem } from "./ReadClient";

/**
 * Read mode: the whole portfolio on one page. Big sans headings, monospace for the
 * small facts (dates, tools, labels), thin rules instead of cards, and one serif
 * italic phrase in the headline. Wide on desktop, one column on phones.
 */

// only the italic, only for the accent phrase in the headline; loaded here so Drive mode skips it
const serif = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["italic"],
  axes: ["opsz"],
});

const SECTIONS: NavItem[] = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

const WRAP = "mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12";
const LABEL = "font-mono text-[12.5px] uppercase tracking-[0.08em] text-r-mute";

/** "https://github.com/kunnu223" -> "github.com/kunnu223" */
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function Section({ id, title, note, children }: { id: string; title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-14 border-t border-r-line py-16 lg:py-28">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8 lg:mb-16">
        <h2
          id={`${id}-title`}
          className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1] tracking-[-0.04em] text-r-ink"
        >
          {title}
        </h2>
        {note && <div className="text-[15.5px] leading-snug text-r-mute sm:max-w-[36ch] sm:pb-1.5 sm:text-right">{note}</div>}
      </div>
      {children}
    </section>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((b) => (
        <li key={b} className="relative pl-6 text-[17px] leading-[1.6]">
          <span aria-hidden className="absolute left-0.5 top-[0.62em] size-[5px] bg-r-accent" />
          {b}
        </li>
      ))}
    </ul>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tools">
      {items.map((s) => (
        <li key={s} className="r-tag">
          {s}
        </li>
      ))}
    </ul>
  );
}

function DriveFigure() {
  return (
    <ModeLink to="drive" className="group block">
      <span className="relative block aspect-[16/10] overflow-hidden rounded-xl border border-[color:var(--r-line)] bg-[#9fd3db]">
        <Image
          src="/island-day.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 460px, 100vw"
          className="day-only object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <Image
          src="/island-night.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 460px, 100vw"
          className="night-only object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-md bg-[#0d0d12]/85 px-2 py-1 font-mono text-[11.5px] uppercase tracking-[0.08em] text-white">
          three.js
        </span>
      </span>
      <span className="mt-3.5 flex items-start justify-between gap-4 text-[15.5px] leading-snug text-r-mute">
        <span>
          <span className="font-semibold text-r-ink">Try Drive mode.</span> The same work as a small 3D island you can
          drive around.
        </span>
        <ArrowRight
          aria-hidden
          className="mt-0.5 size-5 shrink-0 text-r-ink transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={1.8}
        />
      </span>
    </ModeLink>
  );
}

export default function ReadMode() {
  const now = experience[0];
  const specs: { k: string; v: ReactNode }[] = [
    { k: "Now", v: `${now.title}, ${now.company}` },
    { k: "Focus", v: site.focus },
    {
      k: "Based",
      v: (
        <>
          {site.location}{" "}
          <span className="whitespace-nowrap text-r-mute">
            · <LocalTime zone={site.timeZone} /> IST
          </span>
        </>
      ),
    },
    {
      k: "Status",
      v: (
        <span className="inline-flex items-baseline gap-2">
          <span aria-hidden className="size-2 shrink-0 translate-y-[-1px] rounded-full bg-[#22a35a]" />
          {site.available}
        </span>
      ),
    },
  ];
  const links = [
    { label: "LinkedIn", href: site.linkedin, hint: bare(site.linkedin) },
    { label: "GitHub", href: site.github, hint: bare(site.github) },
    ...(site.resumeUrl ? [{ label: "Résumé", href: site.resumeUrl, hint: "PDF" }] : []),
  ];

  return (
    <div className={`read ${serif.variable} min-h-svh bg-r-bg text-r-text`}>
      <script dangerouslySetInnerHTML={{ __html: NIGHT_SCRIPT }} />
      <ReadReady />
      <SmoothScroll />
      <a
        href="#about"
        className="sr-only z-50 rounded-md bg-r-ink px-4 py-2 text-r-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-2"
      >
        Skip to content
      </a>

      <header className="r-bar sticky top-0 z-40 border-b border-r-line">
        <div className={`${WRAP} flex h-14 items-center justify-between gap-4`}>
          <a href="#top" className="truncate text-[16.5px] font-semibold tracking-[-0.02em] text-r-ink">
            {site.name}
          </a>
          <div className="flex shrink-0 items-center gap-2 md:gap-7">
            <div className="hidden md:block">
              <SectionNav items={SECTIONS} />
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <ModeToggle current="read" variant="paper" />
            </div>
          </div>
        </div>
      </header>

      <main id="top">
        <div className="r-grid relative isolate">
          <div className={`${WRAP} pb-14 pt-12 sm:pt-16 lg:pb-20 lg:pt-24`}>
            <p className={LABEL}>{hero.kicker}</p>
            <h1 className="mt-6 text-balance text-[clamp(2.75rem,8.4vw,7rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-r-ink">
              {/* the name is already on screen in the bar; here it names the page for search and screen readers */}
              <span className="sr-only">
                {site.name}, {site.role.toLowerCase()}.{" "}
              </span>
              {hero.lines.map((line, i) => (
                <span key={i}>
                  {line.map((seg) =>
                    "em" in seg && seg.em ? (
                      <em key={seg.t} className="r-em">
                        {seg.t}
                      </em>
                    ) : (
                      seg.t
                    ),
                  )}{" "}
                </span>
              ))}
            </h1>

            <div className="mt-10 lg:mt-14 lg:grid lg:grid-cols-[minmax(0,1fr)_28rem] lg:items-start lg:gap-x-20">
              <div>
                <p className="max-w-[52ch] text-[19px] leading-[1.6] sm:text-[21px]">{hero.intro}</p>
                <div className="mt-8 flex flex-wrap items-center gap-2.5">
                  <a href={`mailto:${site.email}`} className="r-btn r-btn-primary w-full justify-center sm:w-auto">
                    Email me
                  </a>
                  {links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="r-btn flex-1 justify-center max-sm:px-2 sm:flex-none"
                    >
                      {l.label}
                      <ArrowUpRight aria-hidden className="size-4 text-r-mute max-[380px]:hidden" strokeWidth={1.8} />
                    </a>
                  ))}
                </div>
                <dl className="mt-10 grid grid-cols-1 border-t border-r-line sm:grid-cols-2 lg:mt-12">
                  {specs.map((s) => (
                    <div key={s.k} className="border-b border-r-line py-4 sm:pr-6 sm:even:border-l sm:even:pl-6 sm:even:pr-0">
                      <dt className={LABEL}>{s.k}</dt>
                      <dd className="mt-1.5 text-[16.5px] leading-snug text-r-ink">{s.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mt-12 lg:mt-1">
                <DriveFigure />
              </div>
            </div>
          </div>
        </div>

        <div className={WRAP}>
          <Section id="about" title="About">
            <div className="lg:grid lg:grid-cols-12 lg:gap-x-16">
              <p className="text-pretty text-[clamp(1.5rem,2.7vw,2.25rem)] font-medium leading-[1.28] tracking-[-0.025em] text-r-ink lg:col-span-7">
                {about.statement}
              </p>
              <div className="mt-10 lg:col-span-5 lg:mt-0">
                <dl className="border-t border-r-line">
                  {about.facts.map((f) => (
                    <div key={f.label} className="flex items-baseline gap-5 border-b border-r-line py-4">
                      <dt className="order-2 text-[16px] leading-snug text-r-text">{f.label}</dt>
                      <dd className="order-1 w-[5.5rem] shrink-0 text-[52px] font-semibold leading-none tracking-[-0.05em] text-r-ink tabular-nums">
                        {f.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <h3 className={`${LABEL} mt-7`}>Education</h3>
                <p className="mt-2 text-[16px] leading-[1.55]">{about.education}</p>
              </div>
            </div>
          </Section>

          <Section id="work" title="Selected work" note="My own projects first, then four things I built at work.">
            <div>
              <h3 className={LABEL}>Built on my own</h3>

              <div className="mt-6 rounded-xl border border-[color:var(--r-line)] bg-r-card p-6 sm:p-8 lg:grid lg:grid-cols-12 lg:gap-x-16 lg:p-10">
                <div className="lg:col-span-5">
                  <p className="r-tag inline-flex items-center gap-1.5">
                    <span aria-hidden className="size-1.5 rounded-full bg-[#22a35a]" />
                    {featured.tag}
                  </p>
                  <h4 className="mt-4 text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1] tracking-[-0.045em] text-r-ink">
                    {featured.title}
                  </h4>
                </div>
                <div className="mt-5 lg:col-span-7 lg:mt-1">
                  <p className="max-w-[60ch] text-[17.5px] leading-[1.6] text-r-ink">{featured.note}</p>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {featured.links.map((l, i) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`r-btn flex-1 justify-center sm:flex-none ${i === 0 ? "r-btn-primary" : ""}`}
                      >
                        {l.label}
                        <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.8} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3 lg:mt-14">
                {projects.map((p) => (
                  <li key={p.title} className="flex flex-col">
                    <p className="font-mono text-[13px] text-r-mute">{p.tag}</p>
                    <h4 className="mt-2 text-[23px] font-semibold leading-[1.2] tracking-[-0.025em] text-r-ink">{p.title}</h4>
                    <p className="mt-3 text-[16.5px] leading-[1.6]">{p.note}</p>
                    {(p.links.length > 0 || p.status) && (
                      <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15.5px] font-medium text-r-ink">
                        {p.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="r-underline">
                            {l.label}
                            <ArrowUpRight aria-hidden className="ml-0.5 inline size-4 align-[-2px] text-r-mute" strokeWidth={1.8} />
                          </a>
                        ))}
                        {p.status && <span className="font-mono text-[13px] font-normal text-r-mute">{p.status}</span>}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-14 border-t border-r-line pt-10 lg:mt-20 lg:pt-14">
              <p className={`${LABEL} mb-8 lg:mb-10`}>Built at work</p>
              <ol>
                {work.map((w) => (
                  <li
                    key={w.index}
                    className="border-t border-r-line py-10 first:border-t-0 first:pt-0 lg:grid lg:grid-cols-12 lg:gap-x-16 lg:py-16"
                  >
                    <div className="lg:col-span-5">
                      <p className="flex items-baseline gap-3 font-mono text-[13px] text-r-mute">
                        <span className="text-r-accent">{w.index}</span>
                        <span>
                          {w.kind} · {w.year}
                        </span>
                      </p>
                      <h3 className="mt-3 text-balance text-[clamp(1.75rem,3.2vw,2.6rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-r-ink">
                        {w.title}
                      </h3>
                      <p className="mt-4 max-w-[46ch] text-[17.5px] leading-[1.6]">{w.problem}</p>
                    </div>
                    <div className="mt-7 lg:col-span-7 lg:mt-1">
                      <h4 className={`${LABEL} mb-4`}>What it solved</h4>
                      <Points items={w.solved} />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Section>

          <Section id="experience" title="Experience" note={about.experienceNote}>
            <ol>
              {experience.map((r, i) => (
                <li
                  key={r.company}
                  className="border-t border-r-line py-10 first:border-t-0 first:pt-0 last:pb-0 lg:grid lg:grid-cols-12 lg:gap-x-16 lg:py-14"
                >
                  <div className="flex items-center gap-3 lg:col-span-3 lg:block lg:pt-2">
                    <p className="font-mono text-[13.5px] text-r-mute">{r.period}</p>
                    {i === 0 && (
                      <p className="r-tag inline-flex items-center gap-1.5 lg:mt-3">
                        <span aria-hidden className="size-1.5 rounded-full bg-[#22a35a]" />
                        Current
                      </p>
                    )}
                  </div>
                  <div className="mt-3 lg:col-span-9 lg:mt-0">
                    <h3 className="text-[clamp(1.6rem,2.4vw,2rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-r-ink">
                      {r.title}
                    </h3>
                    <p className="mt-1.5 text-[17px] text-r-mute">
                      {r.company} · {r.where}
                    </p>
                    <p className="mt-5 max-w-[68ch] text-[17.5px] leading-[1.6] text-r-ink">{r.summary}</p>
                    {r.points.length > 0 && (
                      <div className="mt-5 max-w-[72ch]">
                        <Points items={r.points} />
                      </div>
                    )}
                    <div className="mt-6">
                      <Tags items={r.stack} />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section
            id="stack"
            title="Stack"
            note={
              <span className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[13px] sm:justify-end">
                <span className="flex items-center gap-2">
                  <span aria-hidden className="size-2 rounded-[2px] bg-r-ink" /> use daily
                </span>
                <span className="flex items-center gap-2">
                  <span aria-hidden className="size-2 rounded-[2px] border border-r-mute" /> working knowledge
                </span>
              </span>
            }
          >
            <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
              {stack.map((g) => (
                <div key={g.name}>
                  <h3 className={LABEL}>{g.name}</h3>
                  <ul className="mt-4 border-t border-r-line">
                    {g.items.map((it) => {
                      const daily = it.level === "daily";
                      return (
                        <li key={it.label} className="flex items-baseline gap-3 border-b border-r-line py-3 text-[16px] leading-snug">
                          <span
                            aria-hidden
                            className={`size-2 shrink-0 translate-y-[-1px] rounded-[2px] ${daily ? "bg-r-ink" : "border border-r-mute"}`}
                          />
                          <span className={daily ? "font-medium text-r-ink" : "text-r-text"}>
                            {it.label}
                            <span className="sr-only">{daily ? " (daily)" : " (working knowledge)"}</span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <Section
            id="contact"
            title="Contact"
            note={
              <>
                {site.available}. Based in {site.location}
                <span className="whitespace-nowrap">
                  {" "}
                  (<LocalTime zone={site.timeZone} /> IST)
                </span>
                , {site.relocate}.
              </>
            }
          >
            <a
              href={`mailto:${site.email}`}
              className="r-underline block text-[clamp(1.4rem,5.9vw,5rem)] font-semibold leading-[1.1] tracking-[-0.045em] text-r-ink [overflow-wrap:anywhere]"
            >
              {site.email}
            </a>
            <div className="mt-10 lg:mt-14 lg:grid lg:grid-cols-12 lg:gap-x-16">
              <div className="lg:col-span-5">
                <CopyEmail email={site.email} />
              </div>
              <ul className="mt-8 border-t border-r-line lg:col-span-7 lg:mt-0">
                {links.map((l) => (
                  <li key={l.label} className="border-b border-r-line">
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-baseline justify-between gap-4 py-4 text-[18px] font-medium text-r-ink"
                    >
                      {l.label}
                      <span className="flex min-w-0 items-baseline gap-2 font-mono text-[13px] font-normal text-r-mute transition-colors group-hover:text-r-ink">
                        <span className="truncate">{l.hint}</span>
                        <ArrowUpRight aria-hidden className="size-4 shrink-0 translate-y-[3px]" strokeWidth={1.8} />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <footer className="flex flex-col gap-2 border-t border-r-line py-8 font-mono text-[13px] text-r-mute sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} {site.name}
            </span>
            <span>
              Next.js · three.js ·{" "}
              <ModeLink to="drive" className="r-underline text-r-ink">
                Drive mode
              </ModeLink>
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}
