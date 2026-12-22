import { useEffect, useState } from "react";
import { SCROLL_DEBOUNCE_MS, SHOW_AFTER_PX } from "@/components/ScrollToTop/ScrollToTop.constants";

export const scrollToTop = () => {
  document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
};

const getScrollOffset = () => document.documentElement.scrollTop || document.body.scrollTop;

/** True while the page is scrolled further than SHOW_AFTER_PX */
export const useScrolledPastThreshold = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const update = () => setIsVisible(getScrollOffset() > SHOW_AFTER_PX);
    const onScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(update, SCROLL_DEBOUNCE_MS);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  return isVisible;
};
