"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Layout,
  Server,
  Palette,
  Wrench,
  Sparkles,
  Code2,
} from "lucide-react";

const skillCategories = [
  {
    category: "Frontend",
    icon: Layout,
    description: "Fast, polished interfaces.",
    skills: [
      { name: "React", level: 92 },
      { name: "Next.js", level: 88 },
      { name: "Shopify", level: 85 },
      { name: "Tailwind CSS", level: 95 },
    ],
    glow: "bg-primary/20",
  },
  {
    category: "Backend",
    icon: Server,
    description: "APIs built to scale.",
    skills: [
      { name: "Node.js", level: 82 },
      { name: "PostgreSQL", level: 78 },
      { name: "GraphQL", level: 75 },
      { name: "REST APIs", level: 90 },
    ],
    glow: "bg-foreground/10",
  },
  {
    category: "Design",
    icon: Palette,
    description: "Wireframe to pixel-perfect.",
    skills: [
      { name: "Figma", level: 88 },
      { name: "Framer", level: 80 },
      { name: "UI/UX", level: 85 },
      { name: "Animation", level: 90 },
    ],
    glow: "bg-accent/20",
  },
  {
    category: "Tools",
    icon: Wrench,
    description: "Ship with confidence.",
    skills: [
      { name: "Git", level: 92 },
      { name: "Docker", level: 70 },
      { name: "Vercel", level: 88 },
      { name: "VS Code", level: 95 },
    ],
    glow: "bg-primary/15",
  },
];

const highlights = [
  { label: "Core stacks", value: "12+" },
  { label: "Projects", value: "50+" },
  { label: "Satisfaction", value: "100%" },
];

const marqueeSkills = [
  "React",
  "Next.js",
  "Tailwind CSS",
  "Framer Motion",
  "Shopify",
  "Node.js",
  "PostgreSQL",
  "Figma",
  "Vercel",
  "GraphQL",
  "Git",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

function SkillBar({ name, level, index, reducedMotion }) {
  const Bar = reducedMotion ? "div" : motion.div;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-foreground">{name}</span>
        <span className="font-mono text-[10px] text-muted-foreground">{level}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-foreground/8">
        <Bar
          {...(!reducedMotion && {
            initial: { width: 0 },
            whileInView: { width: `${level}%` },
            viewport: { once: true },
            transition: { duration: 0.8, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] },
          })}
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
          style={reducedMotion ? { width: `${level}%` } : undefined}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const reducedMotion = useReducedMotion();
  const Wrapper = reducedMotion ? "div" : motion.div;
  const Card = reducedMotion ? "article" : motion.article;

  return (
    <section className="relative flex h-auto min-h-screen min-w-screen shrink-0 flex-col bg-secondary/20 px-5 py-24 md:px-10 lg:h-screen lg:py-0 lg:pt-24 lg:pb-5 lg:px-14">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-[10%] h-[300px] w-[300px] rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute right-[-8%] bottom-[5%] h-[320px] w-[320px] rounded-full bg-accent/10 blur-3xl" />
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
              Capabilities
            </p>
            <h2 className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent md:text-4xl lg:text-5xl">
              Skills &amp; Expertise
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:min-w-[260px]">
            {highlights.map(({ label, value }, i) => (
              <Wrapper
                key={label}
                {...(!reducedMotion && {
                  custom: i + 1,
                  initial: "hidden",
                  whileInView: "visible",
                  viewport: { once: true },
                  variants: fadeUp,
                })}
                className="rounded-xl border border-foreground/10 bg-background/60 px-2 py-2.5 text-center backdrop-blur"
              >
                <div className="text-lg font-bold leading-none md:text-xl">{value}</div>
                <div className="mt-0.5 text-[9px] uppercase tracking-wide text-muted-foreground md:text-[10px]">
                  {label}
                </div>
              </Wrapper>
            ))}
          </div>
        </Wrapper>

        {/* 2×2 skill cards — fills remaining height */}
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-rows-2 lg:gap-4">
          {skillCategories.map((group, groupIndex) => {
            const Icon = group.icon;

            return (
              <Card
                key={group.category}
                {...(!reducedMotion && {
                  custom: groupIndex + 2,
                  initial: "hidden",
                  whileInView: "visible",
                  viewport: { once: true },
                  variants: fadeUp,
                  whileHover: { y: -2, transition: { duration: 0.2 } },
                })}
                className="group relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-background/70 p-4 backdrop-blur transition-colors hover:border-foreground/20 md:p-5"
              >
                <div
                  className={`pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full blur-2xl ${group.glow}`}
                />

                <div className="relative flex shrink-0 items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-background/80 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold md:text-lg">{group.category}</h3>
                      <p className="text-xs text-muted-foreground">{group.description}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-foreground/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {group.skills.length} skills
                  </span>
                </div>

                <div className="relative mt-3 grid flex-1 grid-cols-2 content-center gap-x-4 gap-y-2.5">
                  {group.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      index={skillIndex + groupIndex}
                      reducedMotion={reducedMotion}
                    />
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        {/* marquee strip */}
        <Wrapper
          {...(!reducedMotion && {
            initial: { opacity: 0 },
            whileInView: { opacity: 1 },
            viewport: { once: true },
            transition: { duration: 0.5, delay: 0.2 },
          })}
          className="relative mt-3 shrink-0 overflow-hidden rounded-xl border border-foreground/10 bg-background/50 py-2.5 backdrop-blur"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background/80 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background/80 to-transparent" />

          <div className="skills-marquee flex w-max gap-2 px-2">
            {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-foreground/12 bg-background/70 px-3 py-1 text-xs text-muted-foreground"
              >
                <Code2 className="h-3 w-3 text-primary" />
                {skill}
              </span>
            ))}
          </div>
        </Wrapper>
      </div>
    </section>
  );
}
