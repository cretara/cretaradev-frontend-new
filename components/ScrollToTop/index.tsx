"use client";
import { useCallback, useEffect, useState } from "react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = useCallback(() => {
    if (typeof document !== "undefined") {
      document.documentElement.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, []);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const toggleVisibility = () => {
      if (globalThis.window !== undefined) {
        const scrolled =
          document.documentElement.scrollTop || document.body.scrollTop;
        setIsVisible(scrolled > 300);
      }
    };

    const handleScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(toggleVisibility, 10);
    };

    if (globalThis.window !== undefined) {
      toggleVisibility();

      window.addEventListener("scroll", handleScroll, { passive: true });

      return () => {
        window.removeEventListener("scroll", handleScroll);
        clearTimeout(timeoutId);
      };
    }
  }, []);

  return (
    <div className="fixed right-6 bottom-6 z-40">
      {isVisible && (
        <button
          type="button"
          onClick={scrollToTop}
          data-testid="scroll-to-top"
          aria-label="scroll to top"
          className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-ink text-on-ink shadow-float"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </button>
      )}
    </div>
  );
}
