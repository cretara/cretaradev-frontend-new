"use client";
import { scrollToTop, useScrolledPastThreshold } from "@/components/ScrollToTop/ScrollToTop.utils";

const ScrollToTop = () => {
  const isVisible = useScrolledPastThreshold();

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
};

export default ScrollToTop;
