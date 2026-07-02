"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** stagger delay in ms; kept modest so groups feel choreographed, not slow */
  delay?: number;
  as?: ElementType;
  className?: string;
};

/**
 * Scroll-triggered entrance. Respects prefers-reduced-motion (the CSS `.reveal`
 * animation collapses to instant), and reveals once on intersection.
 * Uses transform/opacity only — no layout animation, no CLS.
 */
export function Reveal({ children, delay = 0, as, className = "" }: RevealProps) {
  const Tag: ElementType = as ?? "div";
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${className} ${shown ? "reveal" : ""}`.trim()}
      style={shown ? { animationDelay: `${delay}ms` } : { opacity: 0 }}
    >
      {children}
    </Tag>
  );
}
