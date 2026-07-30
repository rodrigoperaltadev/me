"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import type { CvLang } from "@/lib/cvContent";

const SHOW_AFTER_PX = 400;

/**
 * Fixed “back to top” control for the CV page. Appears after scrolling past
 * SHOW_AFTER_PX. Lives bottom-left so it doesn’t collide with LanguageToggle
 * / PrintButton on the right. Hidden when printing (`cv-print-hide`).
 */
export function ScrollToTop({ lang }: { lang: CvLang }) {
  const [visible, setVisible] = useState(false);
  const label = lang === "es" ? "Volver arriba" : "Back to top";

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SHOW_AFTER_PX);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={label}
      tabIndex={visible ? 0 : -1}
      className={[
        "cv-print-hide cv-scroll-top fixed bottom-6 left-6 z-50",
        "inline-flex items-center gap-2 border border-accent bg-background",
        "px-4 py-3 font-mono text-sm uppercase tracking-widest text-accent",
        "shadow-[4px_4px_0px_0px_var(--color-accent)]",
        "transition-all duration-200",
        "hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_var(--color-accent)]",
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-2 pointer-events-none",
      ].join(" ")}
    >
      <ArrowUp className="h-4 w-4 shrink-0" aria-hidden />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
