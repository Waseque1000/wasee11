"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

/**
 * Add more projects — copy any object below and update the fields.
 *
 * Required: title, description, tags, image, link, year, category
 * Place images in /public
 */
const projects = [
  {
    title: "Rentify Tech",
    description:
      "Rental management platform for gadget rentals, tenant management, and Stripe-powered payments.",
    tags: ["Next.js", "DaisyUI", "Stripe", "Tailwind"],
    image: "/rent.png",
    link: "https://rentechify.web.app/",
    year: "2024",
    category: "SaaS",
  },
  {
    title: "Lingo Bingo",
    description:
      "Interactive vocabulary platform to expand Spanish communication skills through gamified lessons.",
    tags: ["Next.js", "DaisyUI", "Stripe", "Tailwind"],
    image: "/lingo.gif",
    link: "https://assignment-009-cfd88.web.app/",
    year: "2024",
    category: "EdTech",
  },
  {
    title: "Visa Navigator",
    description:
      "Visa journey portal — check requirements, apply online, and track application progress.",
    tags: ["React", "Storybook", "CSS", "Figma"],
    image: "/visa.png",
    link: "https://assignment-010-512d2.web.app/",
    year: "2023",
    category: "Portal",
  },
  // {
  //   title: "Your Project Name",
  //   description: "Short description of what the project does.",
  //   tags: ["React", "Node.js"],
  //   image: "/your-screenshot.png",
  //   link: "https://your-project-url.com",
  //   year: "2025",
  //   category: "Web App",
  // },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] },
  }),
};

function ProjectCard({ project, index, reducedMotion }) {
  const Card = reducedMotion ? "article" : motion.article;

  return (
    <Card
      {...(!reducedMotion && {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-40px" },
        transition: { duration: 0.5, delay: (index % 4) * 0.06 },
        whileHover: { y: -6, transition: { duration: 0.25 } },
      })}
      className="group relative flex h-full w-[min(320px,82vw)] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-background/75 backdrop-blur-md transition-shadow hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5 sm:w-[340px] lg:w-[360px]"
    >
      {/* large index watermark */}
      <span className="pointer-events-none absolute -right-2 top-2 z-0 select-none font-mono text-[5rem] font-bold leading-none text-foreground/[0.04]">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* image */}
      <div className="relative h-[52%] min-h-[160px] overflow-hidden bg-muted">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
          sizes="360px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

        <span className="absolute left-4 top-4 rounded-full border border-foreground/15 bg-background/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground backdrop-blur">
          {project.category}
        </span>

        <Link
          href={project.link}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.title}`}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 bg-background/85 text-muted-foreground opacity-0 backdrop-blur transition-all group-hover:opacity-100 hover:bg-primary hover:text-primary-foreground"
        >
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* content */}
      <div className="relative flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold leading-tight">{project.title}</h3>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {project.year}
            </p>
          </div>
        </div>

        <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-foreground/10 bg-secondary/40 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-primary/80"
        >
          View live demo
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </Card>
  );
}

export default function ProjectsSection() {
  const scrollRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const reducedMotion = useReducedMotion();
  const Wrapper = reducedMotion ? "div" : motion.div;

  const categories = useMemo(
    () => ["All", ...new Set(projects.map((p) => p.category))],
    [],
  );

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const scroll = useCallback((direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === "left" ? -380 : 380;
    el.scrollBy({ left: amount, behavior: "smooth" });
  }, []);

  return (
    <section
      id="projects"
      className="relative flex h-auto min-h-screen min-w-screen shrink-0 flex-col bg-secondary/20 px-5 py-24 md:px-10 lg:h-screen lg:py-0 lg:pt-24 lg:pb-5 lg:px-14"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-8%] top-[8%] h-[300px] w-[300px] rounded-full bg-primary/12 blur-3xl" />
        <div className="absolute right-[-6%] bottom-[12%] h-[280px] w-[280px] rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="mx-auto flex h-full w-full max-w-7xl flex-col">
        {/* header */}
        <Wrapper
          {...(!reducedMotion && {
            initial: "hidden",
            whileInView: "visible",
            viewport: { once: true },
            variants: fadeUp,
          })}
          className="mb-4 flex shrink-0 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-5"
        >
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Portfolio
            </p>
            <h2 className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent md:text-4xl lg:text-5xl">
              Featured Projects
            </h2>
            <p className="text-sm text-muted-foreground">
              {projects.length} projects · scroll or use arrows to explore
            </p>
          </div>

          <Link
            href="https://github.com/Waseque1000"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-foreground/15 bg-background/70 px-4 py-2.5 text-xs font-medium backdrop-blur transition-colors hover:border-primary/30 hover:text-primary md:text-sm"
          >
            <Github className="h-4 w-4" />
            All on GitHub
          </Link>
        </Wrapper>

        {/* category filters */}
        <Wrapper
          {...(!reducedMotion && {
            initial: "hidden",
            whileInView: "visible",
            viewport: { once: true },
            custom: 1,
            variants: fadeUp,
          })}
          className="mb-4 flex shrink-0 flex-wrap gap-2"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all md:text-sm ${
                activeFilter === cat
                  ? "border-primary/40 bg-primary text-primary-foreground shadow-md shadow-primary/15"
                  : "border-foreground/12 bg-background/60 text-muted-foreground hover:border-foreground/25 hover:text-foreground"
              }`}
            >
              {cat}
              {cat !== "All" && (
                <span className="ml-1.5 opacity-70">
                  ({projects.filter((p) => p.category === cat).length})
                </span>
              )}
            </button>
          ))}
        </Wrapper>

        {/* carousel */}
        <div className="relative min-h-0 flex-1">
          {/* edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-secondary/20 to-transparent lg:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-secondary/20 to-transparent lg:w-16" />

          {/* nav buttons */}
          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Scroll projects left"
                className="absolute left-1 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-foreground/15 bg-background/90 p-2 text-muted-foreground shadow-lg backdrop-blur transition-colors hover:border-primary/30 hover:text-primary lg:flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Scroll projects right"
                className="absolute right-1 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-foreground/15 bg-background/90 p-2 text-muted-foreground shadow-lg backdrop-blur transition-colors hover:border-primary/30 hover:text-primary lg:flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            ref={scrollRef}
            key={activeFilter}
            className="projects-scroll flex h-full snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden pb-2 pt-1 lg:gap-5 lg:px-2"
          >
            {filtered.length > 0 ? (
              filtered.map((project) => {
                const globalIndex = projects.indexOf(project);
                return (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    index={globalIndex}
                    reducedMotion={reducedMotion}
                  />
                );
              })
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-3xl border border-dashed border-foreground/15 bg-background/40 p-12 text-center text-sm text-muted-foreground">
                No projects in this category yet.
              </div>
            )}
          </div>
        </div>

        {/* bottom hint */}
        <Wrapper
          {...(!reducedMotion && {
            initial: { opacity: 0 },
            whileInView: { opacity: 1 },
            viewport: { once: true },
            transition: { delay: 0.2 },
          })}
          className="mt-3 flex shrink-0 items-center justify-center gap-2 text-[11px] text-muted-foreground md:text-xs"
        >
          <span className="hidden h-px w-8 bg-foreground/15 lg:inline-block" />
          Swipe or scroll to browse · add more projects in{" "}
          <code className="rounded bg-foreground/5 px-1.5 py-0.5 font-mono text-[10px] text-primary">
            projects-section.jsx
          </code>
          <span className="hidden h-px w-8 bg-foreground/15 lg:inline-block" />
        </Wrapper>
      </div>
    </section>
  );
}
