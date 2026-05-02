import { useEffect, useRef, useState, useMemo } from "react";

/** Returns whether an element has scrolled into view (with configurable threshold) */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options?: IntersectionObserverInit
) {
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);

  const observer = useMemo(
    () =>
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          // Disconnect after first reveal for performance
          observer.disconnect();
        }
      }, { threshold: 0.15, ...options }),
    [options],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Reconnect with fresh observer on each effect run
    const currentObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        currentObserver.disconnect();
      }
    }, { threshold: 0.15, ...options });

    currentObserver.observe(el);
    return () => currentObserver.disconnect();
  }, [options]);

  return { ref, isInView };
}
