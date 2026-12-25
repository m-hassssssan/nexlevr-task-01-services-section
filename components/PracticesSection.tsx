"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { practices, type Practice } from "./practices";

/** Adds "in-view" to the section the first time it scrolls into view. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  // "armed" is only set once JavaScript runs, so the section never stays hidden without it.
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setArmed(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView, armed };
}

const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

/** Splits a word into letters that flip up one after another. */
// Each letter gets its own colour along the red gradient. A text-clipped gradient on the
// parent breaks in Chrome once the letters are transformed, so the colour lives on each letter.
const FROM = [169, 36, 29];
const TO = [232, 97, 58];
function mix(t: number) {
  return `rgb(${FROM.map((f, k) => Math.round(f + (TO[k] - f) * t)).join(",")})`;
}

function Letters({ text, start = 0 }: { text: string; start?: number }) {
  const n = Math.max(text.length - 1, 1);
  return (
    <span className="letters" aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} aria-hidden="true" style={{ ...delay(start + i * 0.045), color: mix(i / n) }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="pop flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full bg-ink/[0.05] px-4 py-1.5 text-[13px] text-ink/80 transition-colors duration-300 hover:bg-ember/10 hover:text-ember-dark"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function Actions() {
  return (
    <div className="flex items-center gap-6">
      <a
        href="#"
        className="text-[15px] font-medium text-ink-soft underline decoration-ink-soft/50 underline-offset-[6px] transition-colors hover:text-ink"
      >
        Learn more
      </a>
      <a href="#" className="group flex items-center gap-3 text-[15px] font-semibold text-ink">
        Start a project
        <span className="pulse-ring grid h-9 w-9 place-items-center rounded-full bg-ember text-ink transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-110">
          <Arrow />
        </span>
      </a>
    </div>
  );
}

/** Desktop: the open card is wide, the others are slim columns with sideways titles. */
function DesktopCard({
  practice,
  open,
  onOpen,
  index,
}: {
  practice: Practice;
  open: boolean;
  onOpen: () => void;
  index: number;
}) {
  // A soft red light that follows the pointer across the open card.
  const [glow, setGlow] = useState({ x: 70, y: 20 });
  const track = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setGlow({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  return (
    <div
      data-anim="card"
      style={delay(0.35 + index * 0.12)}
      onMouseEnter={onOpen}
      onMouseMove={open ? track : undefined}
      className={`group/card relative h-[620px] overflow-hidden rounded-[28px] transition-[flex-grow,background-color,box-shadow,translate] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${
        open
          ? "grow-[4.2] bg-white shadow-[0_30px_80px_-40px_rgba(60,30,20,0.35)]"
          : "grow bg-paper-deep hover:-translate-y-2 hover:bg-[#e6dbcf] hover:shadow-[0_24px_50px_-30px_rgba(60,30,20,0.45)]"
      } basis-0`}
    >
      {/* Light sweep across a closed column on hover */}
      {!open && (
        <span className="pointer-events-none absolute inset-y-0 -left-full w-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 ease-out group-hover/card:translate-x-[200%]" />
      )}
      <button
        type="button"
        onClick={onOpen}
        onFocus={onOpen}
        aria-expanded={open}
        aria-controls={`panel-${practice.id}`}
        className="absolute inset-0 z-10 cursor-pointer rounded-[28px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
        aria-label={`${practice.name}: ${practice.kicker}`}
        hidden={open}
      />

      {/* Closed column */}
      <div
        aria-hidden={open}
        className={`absolute inset-0 flex flex-col items-center justify-between py-10 transition-opacity duration-300 ${
          open ? "pointer-events-none opacity-0" : "opacity-100 delay-300"
        }`}
      >
        <span className="font-mono text-sm tracking-[0.2em] text-ink-soft transition-colors duration-300 group-hover/card:text-ember">
          {practice.number}
        </span>
        <span className="text-[68px] font-semibold leading-none tracking-tight text-ink/55 transition-[color,letter-spacing] duration-500 [writing-mode:vertical-rl] rotate-180 group-hover/card:tracking-normal group-hover/card:text-ink/80">
          {practice.name}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-ink/25 transition-all duration-500 group-hover/card:h-8 group-hover/card:bg-ember" />
      </div>

      {/* Open card */}
      <div
        id={`panel-${practice.id}`}
        aria-hidden={!open}
        className={`absolute inset-0 flex min-w-[640px] flex-col p-11 transition-opacity duration-500 ${
          open ? "opacity-100 delay-200" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="drift pointer-events-none absolute -right-24 -top-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(232,120,120,0.35),rgba(255,255,255,0)_70%)]" />
        <div
          className="pointer-events-none absolute inset-0 transition-[background] duration-300"
          style={{
            background: `radial-gradient(520px circle at ${glow.x}% ${glow.y}%, rgba(217,65,43,0.10), transparent 60%)`,
          }}
        />
        {open && (
          <div key={practice.id} className="enter relative flex h-full flex-col">
            <p className="flex items-center gap-5 font-mono text-[13px] uppercase tracking-[0.3em] text-ink-soft">
              <span className="text-ember">{practice.number}</span>
              <span className="h-px w-9 origin-left bg-ink/25 [animation:grow-line_.8s_.3s_both]" />
              {practice.kicker}
            </p>
            <h3 className="mt-auto pb-2 text-[clamp(72px,8vw,124px)] font-semibold leading-[0.95] tracking-[-0.04em]">
              <Letters text={practice.name} start={0.2} />
            </h3>
            <p className="mt-8 text-[34px] font-medium leading-tight tracking-tight">{practice.tagline}</p>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-ink-soft">{practice.description}</p>
            <div className="mt-auto flex items-end justify-between gap-6 pt-10">
              <Tags tags={practice.tags} />
              <Actions />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** Phone and tablet: a plain accordion with a + that turns into a ×. */
function MobileItem({
  practice,
  open,
  onToggle,
  index,
}: {
  practice: Practice;
  open: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <li
      data-anim="card"
      style={delay(0.3 + index * 0.1)}
      className={`overflow-hidden rounded-3xl active:scale-[0.99] transition-colors duration-500 ${
        open ? "bg-white shadow-[0_20px_50px_-30px_rgba(60,30,20,0.35)]" : "bg-paper-deep"
      }`}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`m-panel-${practice.id}`}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-ember"
        >
          <span className="flex items-baseline gap-4">
            <span className={`font-mono text-sm ${open ? "text-ember" : "text-ink-soft"}`}>
              {practice.number}
            </span>
            <span
              className={`text-3xl font-semibold tracking-tight ${
                open
                  ? "bg-gradient-to-r from-ember-dark to-ember-light bg-clip-text text-transparent"
                  : "text-ink/70"
              }`}
            >
              {practice.name}
            </span>
          </span>
          <span
            aria-hidden="true"
            className={`text-2xl font-light text-ink-soft transition-transform duration-300 ${
              open ? "rotate-45" : ""
            }`}
          >
            +
          </span>
        </button>
      </h3>
      <div
        id={`m-panel-${practice.id}`}
        role="region"
        className={`grid transition-[grid-template-rows] duration-500 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div key={open ? "open" : "closed"} className={`space-y-4 px-6 pb-7 ${open ? "enter" : ""}`}>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-soft">
              {practice.kicker}
            </p>
            <p className="text-2xl font-medium leading-snug tracking-tight">{practice.tagline}</p>
            <p className="leading-relaxed text-ink-soft">{practice.description}</p>
            <Tags tags={practice.tags} />
            <div className="pt-2">
              <Actions />
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function PracticesSection() {
  const [active, setActive] = useState(practices[0].id);
  const [mobileOpen, setMobileOpen] = useState<string | null>(practices[0].id);
  const { ref, inView, armed } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      aria-labelledby="practices-heading"
      className={`motion mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-9 lg:py-28 ${armed ? "armed" : ""} ${inView ? "in-view" : ""}`}
    >
      <p className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.3em] text-ink-soft">
        <span data-anim="line" className="h-px w-12 bg-ink/40" />
        <span data-anim="fade-up" style={delay(0.2)}>What we build</span>
      </p>
      <h2
        id="practices-heading"
        className="mt-6 text-[clamp(56px,11vw,150px)] font-semibold leading-[0.9] tracking-[-0.045em]"
      >
        {["Four", "practices."].map((word, i) => (
          <span key={word} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-top">
            <span data-anim="rise" className="inline-block" style={delay(0.1 + i * 0.12)}>
              {word}
            </span>
          </span>
        ))}
        <span className="block overflow-hidden pb-4">
          <span
            data-anim="rise"
            style={delay(0.4)}
            className="shimmer-text inline-block font-serif text-[1.08em] font-normal italic leading-[1] tracking-[-0.02em]"
          >
            One studio.
          </span>
        </span>
      </h2>

      {/* Desktop */}
      <div className="mt-14 hidden gap-3 lg:flex">
        {practices.map((p, i) => (
          <DesktopCard key={p.id} index={i} practice={p} open={active === p.id} onOpen={() => setActive(p.id)} />
        ))}
      </div>

      {/* Phone and tablet */}
      <ul className="mt-10 space-y-3 lg:hidden">
        {practices.map((p, i) => (
          <MobileItem
            key={p.id}
            index={i}
            practice={p}
            open={mobileOpen === p.id}
            onToggle={() => setMobileOpen(mobileOpen === p.id ? null : p.id)}
          />
        ))}
      </ul>
    </section>
  );
}
