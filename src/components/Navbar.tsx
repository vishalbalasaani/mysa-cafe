"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SmoothScrollLink } from "@/components/SmoothScrollLink";
import { NAV_ITEMS, SITE_BRAND, type SectionId } from "@/data/site";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (viewportBottom >= docHeight - 24) {
        setActiveSection("contact");
        return;
      }

      const triggerY = scrollY + 140;
      let current: SectionId = "home";

      for (const item of NAV_ITEMS) {
        if (item.id === "home") {
          current = "home";
          continue;
        }
        const el = document.getElementById(item.id);
        if (el) {
          const docTop = el.getBoundingClientRect().top + scrollY;
          if (docTop <= triggerY) {
            current = item.id;
          }
        }
      }

      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobileOpen]);

  const handleLinkSelect = (id: SectionId) => {
    document.body.style.overflow = "";
    setActiveSection(id);
    setIsMobileOpen(false);
  };

  const showSolidBar = isScrolled || isMobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full transition-[background-color,border-color,backdrop-filter] duration-300 ${
          showSolidBar
            ? "border-b border-[rgba(232,213,195,0.18)] bg-[#160B07]/95 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 sm:px-8 lg:px-12 md:grid md:grid-cols-[1fr_auto_1fr] transition-[padding] duration-300 ${
            showSolidBar ? "py-4" : "py-4 md:py-6"
          }`}
        >
          <SmoothScrollLink
            href="#home"
            onClick={() => handleLinkSelect("home")}
            className="justify-self-start text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.22em] text-[#F8F3ED] [text-shadow:0_1px_8px_rgba(22,11,7,0.7)] transition-colors duration-200 hover:text-[#D6A17A]"
          >
            {SITE_BRAND}
          </SmoothScrollLink>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center justify-center gap-7 lg:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <SmoothScrollLink
                  key={item.id}
                  href={item.href}
                  onClick={() => handleLinkSelect(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative whitespace-nowrap py-1 text-[13px] font-medium tracking-[0.06em] [text-shadow:0_1px_8px_rgba(22,11,7,0.7)] transition-colors duration-200 ${
                    isActive
                      ? "text-[#F8F3ED]"
                      : "text-[#E8D5C3] hover:text-[#D6A17A]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C58B62]"
                    />
                  )}
                </SmoothScrollLink>
              );
            })}
          </nav>

          <SmoothScrollLink
            href="#contact"
            onClick={() => handleLinkSelect("contact")}
            className="hidden md:inline-flex justify-self-end items-center rounded-full border border-[rgba(232,213,195,0.28)] bg-[#21110B]/65 px-4 py-1.5 text-[12px] font-medium tracking-[0.04em] text-[#F8F3ED] backdrop-blur-sm transition-colors duration-200 hover:border-[#D6A17A] hover:text-[#D6A17A]"
          >
            Contact Us
          </SmoothScrollLink>

          <div className="flex items-center gap-3 md:hidden">
            <SmoothScrollLink
              href="#contact"
              onClick={() => handleLinkSelect("contact")}
              className="inline-flex items-center rounded-full border border-[rgba(232,213,195,0.28)] bg-[#21110B]/65 px-3 py-1.5 text-[11px] font-medium tracking-[0.04em] text-[#F8F3ED] transition-colors duration-200 hover:border-[#D6A17A] hover:text-[#D6A17A]"
            >
              Contact Us
            </SmoothScrollLink>

            <button
              type="button"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation"
              aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-end text-[#F8F3ED] transition-colors duration-200 hover:text-[#D6A17A]"
            >
              {isMobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Rendered outside <header> so backdrop-filter never traps position: fixed */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-[rgba(232,213,195,0.18)] bg-[#160B07] px-6 pt-6 pb-10 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <SmoothScrollLink
                    key={item.id}
                    href={item.href}
                    onClick={() => handleLinkSelect(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between border-b border-[rgba(232,213,195,0.18)] py-5 text-[20px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                      isActive
                        ? "text-[#C58B62]"
                        : "text-[#E8D5C3] hover:text-[#D6A17A]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#C58B62]"
                        aria-hidden="true"
                      />
                    )}
                  </SmoothScrollLink>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
