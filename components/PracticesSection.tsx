"use client";

import { useState } from "react";
import { practices, type Practice } from "./practices";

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
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full bg-ink/[0.05] px-4 py-1.5 text-[13px] text-ink/80"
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
        <span className="grid h-9 w-9 place-items-center rounded-full bg-ember text-ink transition-transform group-hover:translate-x-1">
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
}: {
  practice: Practice;
  open: boolean;
  onOpen: () => void;
}) {
  return (
    <div
      onMouseEnter={onOpen}
      className={`relative h-[620px] overflow-hidden rounded-[28px] transition-[flex-grow,background-color,box-shadow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${
        open
          ? "grow-[4.2] bg-white shadow-[0_30px_80px_-40px_rgba(60,30,20,0.35)]"
          : "grow bg-paper-deep hover:bg-[#e6dbcf]"
      } basis-0`}
    >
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
        <span className="font-mono text-sm tracking-[0.2em] text-ink-soft">{practice.number}</span>
        <span className="text-[68px] font-semibold leading-none tracking-tight text-ink/55 [writing-mode:vertical-rl] rotate-180">
          {practice.name}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
      </div>

      {/* Open card */}
      <div
        id={`panel-${practice.id}`}
        aria-hidden={!open}
        className={`absolute inset-0 flex min-w-[640px] flex-col p-11 transition-opacity duration-500 ${
          open ? "opacity-100 delay-200" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="pointer-events-none absolute -right-24 -top-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(232,120,120,0.35),rgba(255,255,255,0)_70%)]" />
        <p className="relative flex items-center gap-5 font-mono text-[13px] uppercase tracking-[0.3em] text-ink-soft">
          <span className="text-ember">{practice.number}</span>
          <span className="h-px w-9 bg-ink/25" />
          {practice.kicker}
        </p>
        <h3 className="relative mt-auto bg-gradient-to-r from-ember-dark via-ember to-ember-light bg-clip-text pb-2 text-[clamp(72px,8vw,124px)] font-semibold leading-[0.95] tracking-[-0.04em] text-transparent">
          {practice.name}
        </h3>
        <p className="relative mt-8 text-[34px] font-medium leading-tight tracking-tight">
          {practice.tagline}
        </p>
        <p className="relative mt-5 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
          {practice.description}
        </p>
        <div className="relative mt-auto flex items-end justify-between gap-6 pt-10">
          <Tags tags={practice.tags} />
          <Actions />
        </div>
      </div>
    </div>
  );
}

/** Phone and tablet: a plain accordion with a + that turns into a ×. */
function MobileItem({
  practice,
  open,
  onToggle,
}: {
  practice: Practice;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <li
      className={`overflow-hidden rounded-3xl transition-colors duration-500 ${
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
          <div className="space-y-4 px-6 pb-7">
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

  return (
    <section
      aria-labelledby="practices-heading"
      className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-9 lg:py-28"
    >
      <p className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.3em] text-ink-soft">
        <span className="h-px w-12 bg-ink/40" />
        What we build
      </p>
      <h2
        id="practices-heading"
        className="mt-6 text-[clamp(56px,11vw,150px)] font-semibold leading-[0.9] tracking-[-0.045em]"
      >
        Four practices.
        <span className="block bg-gradient-to-r from-ember-dark via-ember to-ember-light bg-clip-text pb-4 font-serif text-[1.08em] font-normal italic leading-[1] tracking-[-0.02em] text-transparent">
          One studio.
        </span>
      </h2>

      {/* Desktop */}
      <div className="mt-14 hidden gap-3 lg:flex">
        {practices.map((p) => (
          <DesktopCard key={p.id} practice={p} open={active === p.id} onOpen={() => setActive(p.id)} />
        ))}
      </div>

      {/* Phone and tablet */}
      <ul className="mt-10 space-y-3 lg:hidden">
        {practices.map((p) => (
          <MobileItem
            key={p.id}
            practice={p}
            open={mobileOpen === p.id}
            onToggle={() => setMobileOpen(mobileOpen === p.id ? null : p.id)}
          />
        ))}
      </ul>
    </section>
  );
}
