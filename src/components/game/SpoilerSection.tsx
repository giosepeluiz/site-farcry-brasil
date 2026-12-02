import React from "react";
import { Warning } from "@phosphor-icons/react/dist/ssr";
import type { GameSection } from "@/types/game";

export default function SpoilerSection({ section }: { section: GameSection }) {
  return (
    <div className="space-y-5">
      <h2 className="fc-title-hover font-display-fc flex items-center gap-3 text-4xl leading-none text-[#e8e3ce] cursor-default">
        <span
          className="h-7 w-2 -skew-x-12"
          style={{ backgroundColor: "var(--game-accent-secondary)" }}
          aria-hidden="true"
        />
        <span className="fc-highlight-red">{section.title}</span>
      </h2>

      {/* Aviso de spoiler sem esconder o texto */}
      <div
        role="note"
        className="fc-cut-sm flex items-start gap-3 border-l-4 border-[#ed0000] bg-[#ed0000]/12 px-4 py-3.5"
      >
        <Warning weight="fill" className="mt-0.5 h-5 w-5 shrink-0 text-[#ed0000]" aria-hidden="true" />
        <p className="text-xs font-medium leading-relaxed text-[#e8e3ce]/90 sm:text-sm">
          <strong className="font-extrabold uppercase tracking-wider text-[#f9a62a]">
            Aviso de Spoiler:
          </strong>{" "}
          o texto a seguir revela acontecimentos e reviravoltas importantes da história. Leia por sua
          conta e risco.
        </p>
      </div>

      {/* Texto sempre visível logo abaixo do aviso */}
      <div className="space-y-4 text-base leading-relaxed text-[#e8e3ce]/85">
        {section.paragraphs?.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
