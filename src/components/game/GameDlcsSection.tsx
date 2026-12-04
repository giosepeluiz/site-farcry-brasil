"use client";

import React, { useEffect, useState } from "react";
import {
  CalendarBlank,
  MapPin,
  User,
  PuzzlePiece,
  Sparkle,
  Crosshair,
  Tag,
} from "@phosphor-icons/react";
import { dlcKindMeta, type DlcItem } from "@/data/dlcs";
import SmartPicture from "@/components/SmartPicture";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { cn } from "@/lib/utils";

interface GameDlcsSectionProps {
  dlcs: DlcItem[];
  gameTitle: string;
}

export default function GameDlcsSection({ dlcs, gameTitle }: GameDlcsSectionProps) {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && dlcs.some((d) => d.id === hash)) {
        setHighlightedId(hash);
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [dlcs]);

  if (dlcs.length === 0) return null;

  return (
    <section
      id="dlcs"
      aria-labelledby="dlcs-heading"
      className="scroll-mt-24 space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#e8e3ce]/15 pb-4">
        <div>
          <span
            style={{ backgroundColor: "var(--game-accent-secondary)" }}
            className="inline-flex -rotate-1 items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white"
          >
            <PuzzlePiece weight="fill" className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Conteúdo Adicional</span>
          </span>
          <h2
            id="dlcs-heading"
            className="fc-title-hover font-display-fc mt-2 flex items-center gap-3 text-4xl leading-none text-[#e8e3ce] sm:text-5xl cursor-default"
          >
            <span
              className="h-8 w-2 -skew-x-12"
              style={{ backgroundColor: "var(--game-accent)" }}
              aria-hidden="true"
            />
            <span>
              DLCs &amp; <span className="fc-highlight-red">Expansões</span>
            </span>
          </h2>
        </div>

        <span className="text-xs font-extrabold uppercase tracking-wider text-[#e8e3ce]/60">
          {dlcs.length} {dlcs.length === 1 ? "conteúdo com missões" : "conteúdos com missões"} em{" "}
          {gameTitle}
        </span>
      </div>

      {/* DLC Cards List */}
      <div className="space-y-6">
        {dlcs.map((dlc) => {
          const kind = dlcKindMeta[dlc.kind];
          const isTarget = highlightedId === dlc.id;

          return (
            <ScrollReveal key={dlc.id} direction="up" once>
              <article
                id={dlc.id}
                className={cn(
                  "fc-cut scroll-mt-28 overflow-hidden border bg-[#1c1c1c] p-5 shadow-xl transition-all duration-500 sm:p-6",
                  isTarget
                    ? "border-[#f9a62a] ring-2 ring-[#f9a62a]/70 shadow-[0_0_35px_rgba(249,166,42,0.28)]"
                    : "border-[#e8e3ce]/12 hover:border-[#f9a62a]/45",
                )}
                style={{ borderLeftWidth: "4px", borderLeftColor: kind.borderColor }}
              >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                {/* Cover 3:4 */}
                <div className="relative mx-auto aspect-[3/4] w-44 shrink-0 overflow-hidden border-2 border-[#e8e3ce]/20 bg-black shadow-lg sm:mx-0 sm:w-40 md:w-44">
                  <SmartPicture
                    src={dlc.cover}
                    alt={`Capa oficial de ${dlc.title}`}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                  <img
                    src="/images/assets/cover-overlay.png"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-multiply"
                  />
                  <span
                    style={{ backgroundColor: kind.badgeBg, color: kind.badgeText }}
                    className="absolute -left-1 top-2.5 -rotate-2 px-2.5 py-0.5 font-display-fc text-base tracking-wider shadow"
                  >
                    {dlc.year}
                  </span>
                </div>

                {/* Dossier Details */}
                <div className="min-w-0 flex-1 space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{ backgroundColor: kind.badgeBg, color: kind.badgeText }}
                        className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest"
                      >
                        {kind.label}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#e8e3ce]/65">
                        <CalendarBlank weight="fill" className="h-3.5 w-3.5 text-[#f9a62a]" aria-hidden="true" />
                        {dlc.release}
                      </span>
                    </div>

                    <h3 className="font-display-fc mt-2 text-3xl leading-none text-[#e8e3ce] sm:text-4xl">
                      {dlc.shortTitle}
                    </h3>
                  </div>

                  {/* Synopsis */}
                  <p className="text-sm leading-relaxed text-[#e8e3ce]/85 sm:text-[15px]">
                    {dlc.synopsis}
                  </p>

                  {/* Compact Meta Pills */}
                  <div className="grid grid-cols-1 gap-2 border-y border-[#e8e3ce]/10 py-3 text-xs sm:grid-cols-2">
                    <div className="flex items-start gap-2">
                      <MapPin
                        weight="fill"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#f9a62a]"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#e8e3ce]/50">
                          Ambientação
                        </span>
                        <span className="font-semibold text-[#e8e3ce]/90">{dlc.setting}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <User
                        weight="fill"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#f9a62a]"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#e8e3ce]/50">
                          Protagonista
                        </span>
                        <span className="font-semibold text-[#e8e3ce]/90">{dlc.protagonist}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 sm:col-span-2">
                      <Tag
                        weight="fill"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#ed0000]"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#e8e3ce]/50">
                          Disponibilidade / Edição
                        </span>
                        <span className="font-semibold text-[#e8e3ce]/90">{dlc.includedIn}</span>
                      </div>
                    </div>
                  </div>

                  {/* Missions & Highlights */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <h4 className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#f9a62a]">
                        <Crosshair weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Missões &amp; Conteúdo</span>
                      </h4>
                      <ul className="space-y-1.5 text-xs leading-relaxed text-[#e8e3ce]/80">
                        {dlc.missions.map((mission, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#ed0000]"
                              aria-hidden="true"
                            />
                            <span>{mission}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#f9a62a]">
                        <Sparkle weight="fill" className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Curiosidades &amp; Destaques</span>
                      </h4>
                      <ul className="space-y-1.5 text-xs leading-relaxed text-[#e8e3ce]/80">
                        {dlc.highlights.map((hl, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#f9a62a]"
                              aria-hidden="true"
                            />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
