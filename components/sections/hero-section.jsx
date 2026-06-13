"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

function scrollToSection(index) {
  const isMobile = window.innerWidth < 1024;
  const sections = document.querySelectorAll("section");

  if (isMobile && sections[index]) {
    sections[index].scrollIntoView({ behavior: "smooth" });
    return;
  }

  const scrollHeight = document.body.scrollHeight - window.innerHeight;
  window.scrollTo({ top: (scrollHeight / 5) * index, behavior: "smooth" });
}

export default function HeroSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative flex h-screen min-w-screen shrink-0 items-center overflow-hidden bg-background px-6 pt-20 lg:px-14 lg:pt-16">
      {/* soft background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-primary/8 blur-[100px]" />
        <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-accent/6 blur-[100px]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        {/* text */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 text-center lg:max-w-xl lg:text-left"
        >
          <p className="mb-3 font-mono text-sm tracking-widest text-primary uppercase">
            Portfolio 2025
          </p>

          <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
            Waseque
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Arafat
            </span>
          </h1>

          <p className="mt-5 text-lg font-medium text-foreground/80 sm:text-xl">
            Frontend &amp; Shopify Developer
          </p>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            I design and build fast, polished web experiences — from animated React apps to
            conversion-focused Shopify stores.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <button
              type="button"
              onClick={() => scrollToSection(2)}
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              See my work
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection(4)}
              className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/5"
            >
              Get in touch
            </button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 text-sm text-muted-foreground lg:justify-start">
            <span>
              <strong className="text-foreground">50+</strong> projects
            </span>
            <span className="h-4 w-px bg-border" />
            <span>
              <strong className="text-foreground">15+</strong> clients
            </span>
            <span className="h-4 w-px bg-border" />
            <span>
              <strong className="text-foreground">1+</strong> year
            </span>
          </div>
        </motion.div>

        {/* photo */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative shrink-0"
        >
          <div className="relative h-72 w-72 sm:h-80 sm:w-80 lg:h-[420px] lg:w-[420px]">
            {/* ring decoration */}
            <div className="absolute -inset-3 rounded-full border border-primary/20" />
            <div className="absolute -inset-6 rounded-full border border-dashed border-primary/10" />

            <div className="relative h-full w-full overflow-hidden rounded-full shadow-2xl shadow-primary/10 ring-4 ring-background">
              <Image
                src="/okk.png"
                alt="Waseque Arafat"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 320px, 420px"
              />
            </div>

            {/* status badge */}
            <div className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-foreground/10 bg-background px-4 py-2 text-xs font-medium shadow-lg">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Open to opportunities
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
