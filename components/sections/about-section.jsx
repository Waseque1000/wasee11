"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ArrowUpRight, Sparkles } from "lucide-react";

const highlights = [
  {
    title: "Clean code",
    text: "Pixel-perfect UI with robust semantics and accessibility built in.",
  },
  {
    title: "Motion & polish",
    text: "Smooth micro-interactions and performant animations that feel natural.",
  },
  {
    title: "Modern stack",
    text: "React, Next.js, Tailwind CSS, Framer Motion, and Shopify.",
  },
  {
    title: "Reliable delivery",
    text: "Detail-oriented from kickoff to QA — error-free builds every time.",
  },
];

const stack = [
  "React",
  "Next.js",
  "Tailwind CSS",
  "Framer Motion",
  "Shopify",
  "GSAP",
  "MongoDB",
  "Firebase",
  "Vercel",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function AboutSection() {
  const reducedMotion = useReducedMotion();
  const Item = reducedMotion ? "div" : motion.div;

  return (
    <section className="relative flex h-auto min-h-screen min-w-screen shrink-0 flex-col justify-center bg-secondary/20 px-6 py-28 md:px-10 lg:h-screen lg:py-0 lg:px-14">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-[20%] h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-[-8%] bottom-[15%] h-72 w-72 rounded-full bg-accent/8 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center">
          {/* left */}
          <div>
            <Item
              {...(!reducedMotion && {
                initial: "hidden",
                whileInView: "visible",
                viewport: { once: true },
                variants: fadeUp,
              })}
            >
              <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                About
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl lg:text-5xl">
                Building interfaces
                <br />
                <span className="text-muted-foreground">people love to use.</span>
              </h2>
            </Item>

            <Item
              {...(!reducedMotion && {
                initial: "hidden",
                whileInView: "visible",
                viewport: { once: true },
                custom: 1,
                variants: fadeUp,
              })}
              className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              <p>
                I&apos;m a frontend developer based in Bangladesh, focused on crafting clean,
                accessible, and high-performance interfaces that feel effortless.
              </p>
              <p>
                My goal is{" "}
                <span className="font-medium text-foreground">error-free builds</span> and{" "}
                <span className="font-medium text-foreground">100% client satisfaction</span> —
                turning real-world constraints into products that ship with confidence.
              </p>
            </Item>

            <Item
              {...(!reducedMotion && {
                initial: "hidden",
                whileInView: "visible",
                viewport: { once: true },
                custom: 2,
                variants: fadeUp,
              })}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="mailto:waseque.ndc@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Contact me
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="cv.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-6 py-3 text-sm font-semibold transition-colors hover:bg-foreground/5"
              >
                Download CV
              </a>
              <a
                href="https://github.com/Waseque1000"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 transition-colors hover:bg-foreground/5"
              >
                <FaGithub className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/waseque-arafat-5b479a268/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 transition-colors hover:bg-foreground/5"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
            </Item>
          </div>

          {/* right — highlights + stack */}
          <div className="space-y-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {highlights.map((item, i) => (
                <Item
                  key={item.title}
                  {...(!reducedMotion && {
                    initial: "hidden",
                    whileInView: "visible",
                    viewport: { once: true },
                    custom: i + 2,
                    variants: fadeUp,
                  })}
                  className="rounded-2xl border border-foreground/10 bg-background/70 p-4 backdrop-blur transition-colors hover:border-foreground/20 md:p-5"
                >
                  <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </Item>
              ))}
            </div>

            <Item
              {...(!reducedMotion && {
                initial: "hidden",
                whileInView: "visible",
                viewport: { once: true },
                custom: 6,
                variants: fadeUp,
              })}
              className="rounded-2xl border border-foreground/10 bg-background/70 p-5 backdrop-blur"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Stack &amp; tooling
              </p>
              <div className="flex flex-wrap gap-2">
                {stack.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-foreground/12 px-3 py-1 text-xs text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Item>
          </div>
        </div>
      </div>
    </section>
  );
}
