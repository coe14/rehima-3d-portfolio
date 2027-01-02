"use client";

import { useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import CountUp from "react-countup";
import Circles from "@/components/Circles";
import { projects } from "@/lib/projects";
import styles from "./about.module.css";

const stats = [
  { value: 4, label: "YEAR OF STUDY" },
  { value: 3, suffix: "+", label: "PROJECTS BUILT" },
  { value: "MERN", label: "PRIMARY STACK" },
  { value: "\u221e", label: "PASSION FOR LEARNING" },
];

const twoDigits = (value: number) => String(value).padStart(2, "0");

function Statistics() {
  const row = useRef<HTMLDListElement>(null);
  const visible = useInView(row, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();

  return (
    <dl ref={row} className="mt-9 grid grid-cols-2 gap-y-6 sm:grid-cols-4">
      {stats.map(({ value, suffix = "", label }) => (
        <div key={label} className={styles.stat}>
          <dt className="text-xs leading-5 text-white/75">{label}</dt>
          <dd className="order-first text-3xl sm:text-4xl lg:text-[clamp(1.5rem,2.4vw,2.25rem)] font-bold tabular-nums text-accent">
            {typeof value === "string" ? value : (
              <>
                <span className="motion-safe:sr-only">{twoDigits(value)}{suffix}</span>
                <span aria-hidden className="motion-reduce:hidden">
                  {visible && reduced === false ? (
                    <CountUp
                      end={value}
                      duration={0.6}
                      formattingFn={twoDigits}
                      easingFn={(time, start, change, duration) =>
                        start + change * (1 - (1 - time / duration) ** 2)
                      }
                    />
                  ) : "00"}
                  {suffix}
                </span>
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

const skills = [
  ["Frontend Development", "React", "TypeScript", "Tailwind CSS"],
  ["Backend Development", "Node.js", "Express.js", "MongoDB"],
  ["Tools & Technologies", "Git", "GitHub", "Postman"],
];

function Skills() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={styles.ticker} data-paused={paused}>
      <div className={styles.track}>
        {[false, true].map((duplicate) => (
          <div key={String(duplicate)} aria-hidden={duplicate} className={styles.groups}>
            {skills.map(([title, ...items]) => (
              <div key={title}>
                <h2 className="mb-3 font-medium">{title}</h2>
                <ul className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li key={item} className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
      <button
        className="mt-6 cursor-pointer text-sm text-white/70 hover:text-white motion-reduce:hidden"
        onClick={() => setPaused(!paused)}
      >
        {paused ? "Resume scrolling" : "Pause scrolling"}
      </button>
    </div>
  );
}

const tabs = ["Skills", "Projects", "Experience", "Education"];

function Details() {
  const [active, setActive] = useState(0);
  return (
    <section className="min-w-0 self-center">
      <div role="tablist" aria-label="About Rehima" className="flex justify-between border-b border-white/15 text-xs sm:text-base">
        {tabs.map((name, index) => (
          <button
            key={name}
            role="tab"
            id={name}
            aria-selected={active === index}
            aria-controls="about-panel"
            tabIndex={active === index ? 0 : -1}
            className="cursor-pointer border-b-2 border-transparent py-3 text-white/75 transition-colors hover:text-white aria-selected:border-accent aria-selected:text-accent"
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              const next = new Map([
                ["ArrowRight", (index + 1) % tabs.length],
                ["ArrowLeft", (index + tabs.length - 1) % tabs.length],
                ["Home", 0],
                ["End", tabs.length - 1],
              ]).get(event.key);
              if (next === undefined) return;
              event.preventDefault();
              setActive(next);
              document.getElementById(tabs[next])?.focus();
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div id="about-panel" role="tabpanel" aria-labelledby={tabs[active]} tabIndex={0} className="min-h-60 pt-8">
        {active === 0 && <Skills />}
        {active === 1 && (
          <ul className="space-y-3">
            {projects.map(({ name, url }) => (
              <li key={name}>
                {url ? <a className="underline decoration-accent underline-offset-4" href={url}>{name}</a> : name}
              </li>
            ))}
          </ul>
        )}
        {active === 2 && (
          <>
            <h2 className="mb-3 text-xl">Software Engineer</h2>
            <p>My web development projects span home care, hospitality and commerce, including AfyaHome Care, HUDHUD Restaurant and Merchant Pulse.</p>
          </>
        )}
        {active === 3 && (
          <>
            <h2 className="mb-3 text-xl">Full-stack development</h2>
            <p>My current learning focus is connecting React and TypeScript interfaces to Node.js APIs and MongoDB databases.</p>
          </>
        )}
      </div>
    </section>
  );
}

export default function About() {
  return (
    <main className="flex h-full flex-col bg-primary/30 pt-32 pb-24 lg:pt-24 xl:pb-12">
      <Circles />
      <div className="relative z-10 flex flex-1 flex-col overflow-y-auto px-5 sm:px-10 xl:px-[9%]">
        <div className="mx-auto my-auto grid w-full max-w-2xl gap-10 py-5 lg:max-w-7xl lg:grid-cols-[1.12fr_1fr] lg:gap-14">
          <section>
            <h1 className="h2 text-balance md:text-[clamp(2.5rem,3.6vw,3.5rem)]">
              Beyond code, building <span className="text-accent">with purpose.</span>
            </h1>
            <p>I&apos;m Rehima Yesuf, a Software Engineer and aspiring Full-Stack Developer passionate about turning ideas into meaningful digital solutions.</p>
            <p className="mt-4 text-white/85">Learning continuously. Building intentionally. Creating with purpose.</p>
            <Statistics />
          </section>
          <Details />
        </div>
      </div>
    </main>
  );
}
