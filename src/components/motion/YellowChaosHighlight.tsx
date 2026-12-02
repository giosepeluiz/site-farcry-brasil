"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface YellowChaosHighlightProps {
  children: React.ReactNode;
  className?: string;
  /** Controlled hover state when triggered by the parent heading */
  active?: boolean;
  origin?: "left center" | "right center";
}

/**
 * Estado normal: texto amarelo (#f9a62a) sem fundo.
 * No hover: fundo amarelo (#f9a62a) varre aleatoriamente da esquerda→direita
 * ou direita→esquerda, mudando o texto para a cor escura do fundo (#141414).
 */
export default function YellowChaosHighlight({
  children,
  className,
  active,
  origin: controlledOrigin,
}: YellowChaosHighlightProps) {
  const [internalHovered, setInternalHovered] = useState(false);
  const [internalOrigin, setInternalOrigin] = useState<"left center" | "right center">("left center");

  const isControlled = active !== undefined;
  const isHovered = isControlled ? active : internalHovered;
  const sweepOrigin = isControlled ? (controlledOrigin ?? "left center") : internalOrigin;

  const handleEnter = () => {
    if (isControlled) return;
    setInternalOrigin(Math.random() < 0.5 ? "left center" : "right center");
    setInternalHovered(true);
  };

  const handleLeave = () => {
    if (isControlled) return;
    setInternalHovered(false);
  };

  return (
    <span
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={cn(
        "relative inline-block overflow-hidden px-[0.14em] py-[0.02em] leading-[0.94] cursor-default transition-colors duration-300",
        isHovered ? "text-[#141414]" : "text-[#f9a62a]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        style={{
          transformOrigin: sweepOrigin,
          transform: isHovered ? "scaleX(1)" : "scaleX(0)",
        }}
        className="pointer-events-none absolute inset-0 z-0 bg-[#f9a62a] transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]"
      />
      <span className="relative z-10">{children}</span>
    </span>
  );
}
