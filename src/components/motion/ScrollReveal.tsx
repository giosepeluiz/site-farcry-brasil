"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Direction = "up" | "left" | "right" | "zoom" | "skew";

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
  /** Default false: animates on both scroll entrance and scroll exit */
  once?: boolean;
}

const hiddenTransforms: Record<Direction, string> = {
  up: "opacity-0 translate-y-12 scale-[0.97]",
  left: "opacity-0 -translate-x-14 -rotate-1",
  right: "opacity-0 translate-x-14 rotate-1",
  zoom: "opacity-0 scale-90",
  skew: "opacity-0 translate-y-10 -skew-y-2 scale-95",
};

export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  className,
  once = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -20px 0px",
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      className={cn(
        "transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] will-change-transform",
        visible
          ? "opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0 skew-y-0"
          : hiddenTransforms[direction],
        className,
      )}
    >
      {children}
    </div>
  );
}
