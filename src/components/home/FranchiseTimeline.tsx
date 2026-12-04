"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  MagnifyingGlass,
  MusicNotes,
  ShoppingBag,
  ArrowRight,
  X,
  Crosshair,
  FunnelSimple,
  CaretDown,
} from "@phosphor-icons/react";
import { games } from "@/data/games";
import type { GameCategory } from "@/types/game";
import SmartPicture from "@/components/SmartPicture";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { cn } from "@/lib/utils";

type FilterValue = "all" | GameCategory;

const categoryLabels: Record<GameCategory, string> = {
  main: "Série Principal",
  spinoff: "Spin-off",
  remaster: "Remaster",
};

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "main", label: "Série Principal" },
  { value: "spinoff", label: "Spin-offs" },
  { value: "remaster", label: "Remasters" },
];

export default function FranchiseTimeline() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return games.filter((g) => {
      if (filter !== "all" && g.category !== filter) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        String(g.year).includes(q) ||
        g.specs.setting.toLowerCase().includes(q) ||
        g.specs.antagonist.toLowerCase().includes(q) ||
        g.platforms.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="relative scroll-mt-20 overflow-hidden bg-[#141414] pb-24 pt-16 fc-slash-bg"
    >
      {/* Massive Background Watermark */}
      <div
        className="pointer-events-none absolute right-0 top-10 select-none font-display-fc text-[12rem] leading-none text-[#f9a62a]/[0.04] sm:text-[18rem]"
        aria-hidden="true"
      >
        2004—2021
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <ScrollReveal
          direction="up"
          className="relative z-30 mb-14 flex flex-col gap-6 border-b-2 border-[#f9a62a]/30 pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <div className="inline-flex -rotate-1 items-center gap-2 bg-[#f9a62a] px-3 py-0.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#1c1c1c]">
              <Crosshair weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Arquivo da Franquia</span>
            </div>
            <h2
              id="timeline-heading"
              className="fc-title-hover font-display-fc mt-2 text-5xl leading-none text-[#e8e3ce] sm:text-6xl lg:text-7xl cursor-default"
            >
              Linha do <span className="fc-highlight-red">Tempo</span>
            </h2>
          </div>

          {/* Filter Buttons & Search */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Desktop single-line buttons (never wraps onto 2 lines) */}
            <div
              className="hidden xl:flex flex-nowrap gap-2"
              role="group"
              aria-label="Filtrar por categoria"
            >
              {FILTER_OPTIONS.map((btn) => {
                const active = filter === btn.value;
                return (
                  <button
                    key={btn.value}
                    type="button"
                    onClick={() => setFilter(btn.value)}
                    aria-pressed={active}
                    className={cn(
                      "fc-cut-sm min-h-[42px] shrink-0 whitespace-nowrap px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-all",
                      active
                        ? "bg-[#f9a62a] text-[#1c1c1c]"
                        : "border border-[#e8e3ce]/20 bg-[#1c1c1c] text-[#e8e3ce]/85 hover:border-[#ed0000] hover:bg-[#ed0000] hover:text-white",
                    )}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>

            {/* Compact Dropdown Menu below xl so filters never wrap */}
            <div className="relative xl:hidden">
              <button
                type="button"
                onClick={() => setFilterMenuOpen((prev) => !prev)}
                aria-expanded={filterMenuOpen}
                className="fc-cut-sm inline-flex min-h-[42px] items-center gap-2 border border-[#f9a62a]/60 bg-[#1c1c1c] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#f9a62a] shadow-[3px_3px_0_0_#ed0000] transition-colors hover:bg-[#f9a62a] hover:text-[#141414]"
              >
                <FunnelSimple weight="bold" className="h-4 w-4" aria-hidden="true" />
                <span>
                  {FILTER_OPTIONS.find((f) => f.value === filter)?.label ?? "Todos"}
                </span>
                <CaretDown
                  weight="bold"
                  className={cn("h-3.5 w-3.5 transition-transform", filterMenuOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>

              {filterMenuOpen && (
                <div className="fc-cut absolute left-0 top-full z-50 mt-2 w-52 border border-[#f9a62a]/50 bg-[#1c1c1c] p-1.5 shadow-2xl">
                  {FILTER_OPTIONS.map((btn) => {
                    const active = filter === btn.value;
                    return (
                      <button
                        key={btn.value}
                        type="button"
                        onClick={() => {
                          setFilter(btn.value);
                          setFilterMenuOpen(false);
                        }}
                        className={cn(
                          "block w-full px-3 py-2 text-left text-xs font-extrabold uppercase tracking-wider transition-colors",
                          active
                            ? "bg-[#f9a62a] text-[#141414]"
                            : "text-[#e8e3ce]/85 hover:bg-white/5 hover:text-[#f9a62a]",
                        )}
                      >
                        {btn.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="relative">
              <MagnifyingGlass
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#f9a62a]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar jogo, vilão, local..."
                aria-label="Buscar jogos na linha do tempo"
                className="h-10 w-full border border-[#e8e3ce]/20 bg-[#1c1c1c] pl-9 pr-8 text-sm text-[#e8e3ce] placeholder:text-[#e8e3ce]/45 focus:border-[#f9a62a] focus:outline-none sm:w-56"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#e8e3ce]/60 hover:text-[#f9a62a]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Empty State */}
        {filteredGames.length === 0 ? (
          <div className="fc-cut border border-[#ed0000]/40 bg-[#1c1c1c] p-12 text-center">
            <p className="font-display-fc text-3xl text-[#e8e3ce]">
              Nenhum capítulo encontrado para &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter("all");
                setQuery("");
              }}
              className="fc-cut-sm mt-5 bg-[#f9a62a] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1c1c1c] hover:bg-[#ffba4d]"
            >
              Resetar filtros
            </button>
          </div>
        ) : (
          /* Chaotic Tactical Dossier Timeline */
          <div className="relative">
            {/* Rugged Fiery Center Spine */}
            <div
              className="pointer-events-none absolute bottom-0 left-3 top-0 w-1 bg-gradient-to-b from-[#f9a62a] via-[#ed0000] to-[#f9a62a]/20 sm:left-5 lg:left-1/2 lg:-translate-x-1/2"
              aria-hidden="true"
            />

            <ol className="space-y-8 sm:space-y-10 lg:space-y-14">
              {filteredGames.map((game, index) => {
                const isLeft = index % 2 === 0;
                const canBuy = game.availability.stores.length > 0;

                return (
                  <li
                    key={game.uid}
                    className="relative pl-9 sm:pl-12 lg:grid lg:grid-cols-2 lg:gap-14 lg:pl-0"
                  >
                    {/* Angled Diamond Tactical Node */}
                    <div
                      className="absolute left-3 top-8 z-10 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-2 border-[#141414] bg-[#f9a62a] shadow-[0_0_16px_rgba(249,166,42,0.75)] sm:left-5 sm:top-10 sm:h-4 sm:w-4 lg:left-1/2"
                      aria-hidden="true"
                    />

                    {/* Horizontal Connector Slash on Desktop */}
                    <div
                      className={cn(
                        "pointer-events-none absolute top-[47px] hidden h-0.5 w-8 bg-[#ed0000] lg:block",
                        isLeft ? "right-1/2 mr-2" : "left-1/2 ml-2",
                      )}
                      aria-hidden="true"
                    />

                    <div
                      className={cn(
                        isLeft ? "lg:col-start-1 lg:pr-2" : "lg:col-start-2 lg:pl-2",
                      )}
                    >
                      <ScrollReveal direction={isLeft ? "left" : "right"}>
                        <Link
                          href={`/game/${game.uid}`}
                          className={cn(
                            "group relative flex flex-col gap-4 overflow-hidden border-l-4 border-[#f9a62a] bg-[#1c1c1c] p-4 shadow-[0_14px_35px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-1 hover:rotate-0 hover:border-[#ed0000] hover:shadow-[0_20px_45px_rgba(237,0,0,0.22)] sm:flex-row sm:items-stretch sm:gap-5 sm:p-5 fc-cut",
                            isLeft ? "sm:-rotate-[0.7deg]" : "sm:rotate-[0.7deg]",
                          )}
                        >
                          {/* Subtle Landscape Backdrop inside Card */}
                          <SmartPicture
                            src={`/images/assets/landscapes/bg-${game.cover}.jpg`}
                            alt=""
                            className="pointer-events-none absolute inset-0 opacity-15 transition-opacity duration-500 group-hover:opacity-30"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1c1c1c] via-[#1c1c1c]/90 to-[#1c1c1c]/75"
                            aria-hidden="true"
                          />

                          {/* Giant Faded Year Watermark */}
                          <span
                            className="pointer-events-none absolute -bottom-4 right-3 select-none font-display-fc text-8xl leading-none text-[#e8e3ce]/[0.05] transition-colors group-hover:text-[#f9a62a]/15"
                            aria-hidden="true"
                          >
                            {game.year}
                          </span>

                          {/* Cover Framed with Grunge Overlay */}
                          <div className="relative z-10 aspect-[3/4] w-28 shrink-0 overflow-hidden border-2 border-[#e8e3ce]/20 bg-black shadow-lg sm:w-32">
                            <SmartPicture
                              src={`/images/covers/cover-${game.cover}.jpg`}
                              alt={`Capa de ${game.title}`}
                              className="h-full w-full"
                              imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <img
                              src="/images/assets/cover-overlay.png"
                              alt=""
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-multiply"
                            />
                            <span className="absolute -left-1 top-2 -rotate-3 bg-[#ed0000] px-2.5 py-0.5 font-display-fc text-base tracking-wider text-[#e8e3ce] shadow">
                              {game.year}
                            </span>
                          </div>

                          {/* Dossier Text Content */}
                          <div className="relative z-10 flex flex-1 flex-col justify-between gap-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={cn(
                                    "px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest",
                                    game.category === "main"
                                      ? "bg-[#f9a62a] text-[#1c1c1c]"
                                      : "bg-[#e8e3ce]/15 text-[#e8e3ce]",
                                  )}
                                >
                                  {categoryLabels[game.category]}
                                </span>
                                <span className="text-xs font-medium text-[#e8e3ce]/60">
                                  {game.release}
                                </span>
                              </div>

                              <h3 className="font-display-fc mt-2 text-3xl leading-none text-[#e8e3ce] transition-colors group-hover:text-[#f9a62a] sm:text-4xl">
                                {game.title}
                              </h3>

                              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#e8e3ce]/80">
                                {game.description}
                              </p>
                            </div>

                            {/* Action Footer */}
                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e8e3ce]/12 pt-3">
                              <div className="flex flex-wrap items-center gap-2">
                                {canBuy && (
                                  <span className="inline-flex items-center gap-1 border border-[#f9a62a]/40 bg-[#f9a62a]/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#f9a62a]">
                                    <ShoppingBag weight="fill" className="h-3 w-3" aria-hidden="true" />
                                    Comprar
                                  </span>
                                )}
                                {game.hasSongs && (
                                  <span className="inline-flex items-center gap-1 border border-[#ed0000]/50 bg-[#ed0000]/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#e8e3ce]">
                                    <MusicNotes weight="fill" className="h-3 w-3 text-[#f9a62a]" aria-hidden="true" />
                                    OST
                                  </span>
                                )}
                              </div>

                              <span className="inline-flex items-center gap-1 font-display-fc text-lg tracking-wider text-[#f9a62a] transition-transform group-hover:translate-x-1 group-hover:text-[#ed0000]">
                                <span>Abrir Dossiê</span>
                                <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
                              </span>
                            </div>
                          </div>
                        </Link>
                      </ScrollReveal>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
