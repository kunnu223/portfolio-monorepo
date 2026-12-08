"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Check, Copy, Moon, Sun } from "lucide-react";
import { signalReady } from "@/components/mode/mode";
import { applyNight, isNight, readNight, subscribeNight, writeNight } from "@/components/mode/night";

/** Sets the saved day/night look and tells the switch curtain this page is ready. */
export function ReadReady() {
  useEffect(() => {
    applyNight(readNight());
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => signalReady("read"));
    });
    return () => cancelAnimationFrame(raf);
  }, []);
  return null;
}

/**
 * Eased scrolling for mouse wheels and for the section links. Phones keep their own
 * touch scrolling, and it stays off when the visitor asked for less motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let stop = () => {};
    let alive = true;
    void import("lenis").then(({ default: Lenis }) => {
      if (!alive) return;
      const lenis = new Lenis({ autoRaf: true, lerp: 0.09, anchors: { duration: 1.1 } });
      stop = () => lenis.destroy();
    });
    return () => {
      alive = false;
      stop();
    };
  }, []);
  return null;
}

export function ThemeToggle() {
  const night = useSyncExternalStore(subscribeNight, isNight, () => false);
  return (
    <button
      type="button"
      onClick={() => writeNight(!night)}
      aria-label={night ? "Switch to day" : "Switch to night"}
      aria-pressed={night}
      className="grid size-10 shrink-0 place-items-center rounded-lg text-r-ink transition-colors hover:bg-r-chip"
    >
      {night ? <Sun className="size-[18px]" strokeWidth={1.8} /> : <Moon className="size-[18px]" strokeWidth={1.8} />}
    </button>
  );
}

export type NavItem = { id: string; label: string };

/** Section links in the header (desktop), with the section on screen marked. */
export function SectionNav({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        const first = items.find((it) => seen.get(it.id));
        // above the first section (the intro) nothing is marked
        setActive((prev) => (first ? first.id : window.scrollY < 300 ? null : prev));
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Sections">
      <ul className="flex items-center gap-6">
        {items.map((it) => {
          const on = it.id === active;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={on ? "true" : undefined}
                className={`relative block py-2 text-[15px] font-medium transition-colors ${on ? "text-r-ink" : "text-r-mute hover:text-r-ink"}`}
              >
                {it.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 bottom-0.5 h-[1.5px] origin-left bg-r-accent transition-transform duration-300 ${on ? "scale-x-100" : "scale-x-0"}`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard
          ?.writeText(email)
          .then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          })
          .catch(() => {
            window.location.href = `mailto:${email}`;
          });
      }}
      className="r-btn w-full justify-center sm:w-auto"
      aria-live="polite"
    >
      {copied ? <Check className="size-4" strokeWidth={2} /> : <Copy className="size-4" strokeWidth={1.8} />}
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}

const timeFmt = (zone: string) =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone });
function subscribeMinute(cb: () => void) {
  const id = setInterval(cb, 20000);
  return () => clearInterval(id);
}

/** Kunal's local time, e.g. "14:05" */
export function LocalTime({ zone }: { zone: string }) {
  const t = useSyncExternalStore(subscribeMinute, () => timeFmt(zone).format(new Date()), () => "");
  return <span suppressHydrationWarning>{t}</span>;
}
