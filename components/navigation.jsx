"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const sections = ["Home", "About", "Projects", "Skills", "Contact"];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const handleScroll = () => {
      const maxScroll = document.body.scrollHeight - window.innerHeight;

      if (isMobile) {
        const sectionElements = document.querySelectorAll("section");
        let current = 0;
        sectionElements.forEach((section, index) => {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) current = index;
        });
        setActiveSection(current);
      } else {
        const pct = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        setActiveSection(Math.min(Math.floor(pct * sections.length), sections.length - 1));
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkMobile);
    };
  }, [isMobile]);

  const scrollToSection = (index) => {
    if (isMobile) {
      document.querySelectorAll("section")[index]?.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    } else {
      const h = document.body.scrollHeight - window.innerHeight;
      window.scrollTo({ top: (h / sections.length) * index, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* desktop — single bar */}
      <header className="fixed inset-x-0 top-0 z-50 hidden lg:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-5">
          <button
            type="button"
            onClick={() => scrollToSection(0)}
            className="text-lg font-black tracking-tight text-foreground"
          >
            Waseque<span className="text-primary">.</span>
          </button>

          <nav>
            <ul className="flex items-center gap-8">
              {sections.map((section, index) => (
                <li key={section}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(index)}
                    className={`relative py-1 text-sm font-medium transition-colors ${
                      activeSection === index
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {section}
                    {activeSection === index && (
                      <motion.span
                        layoutId="navUnderline"
                        className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-primary"
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection(4)}
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Hire me
          </button>
        </div>
      </header>

      {/* mobile */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-border/60 bg-background/95 px-5 py-4 backdrop-blur-sm lg:hidden">
        <button
          type="button"
          onClick={() => scrollToSection(0)}
          className="text-base font-black tracking-tight"
        >
          Waseque<span className="text-primary">.</span>
        </button>
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Menu"
          className="p-1 text-foreground"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-background lg:hidden"
          >
            {sections.map((section, index) => (
              <button
                key={section}
                type="button"
                onClick={() => scrollToSection(index)}
                className={`text-2xl font-semibold ${
                  activeSection === index ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {section}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
