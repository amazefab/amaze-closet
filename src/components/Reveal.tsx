"use client";

import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  as?: string;
  from: CSSProperties;
  children?: ReactNode;
  className?: string;
  [key: string]: unknown;
};

const TARGET: Record<string, string> = { opacity: "1", transform: "none", clipPath: "inset(0% 0% 0% 0%)" };

/** Fades/slides an element in the first time it scrolls into view. */
export default function Reveal({ as = "div", from, children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => {
      el.style.transition =
        "opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), clip-path 1.1s cubic-bezier(0.16, 1, 0.3, 1)";
      for (const key of Object.keys(from)) {
        (el.style as unknown as Record<string, string>)[key] = TARGET[key] ?? "";
      }
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          show();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [from]);

  return createElement(as, { ref, style: from, ...rest }, children);
}
