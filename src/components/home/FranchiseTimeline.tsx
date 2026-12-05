"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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
  PuzzlePiece,
} from "@phosphor-icons/react";
import { games } from "@/data/games";
import { dlcs, dlcKindMeta, type DlcItem } from "@/data/dlcs";
import type { GameCategory, GameItem } from "@/types/game";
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

/** Datas ISO para intercalar jogos e DLCs na ordem cronológica exata */
const GAME_SORT_DATES: Record<string, string> = {
  farcry: "2004-03-23",
  "fc-instincts": "2005-09-27",
  "fc-evolution": "2006-03-27.1",
  "fc-predator": "2006-03-27.2",
  "fc-vengeance": "2006-12-12",
  "fc-paradise-lost": "2007-10-10",
  "farcry-2": "2008-10-21",
  "farcry-3": "2012-11-29.0",
  "fc-blood-dragon": "2013-04-30",
  "fc-classic": "2014-02-12",
  "farcry-4": "2014-11-18",
  "fc-primal": "2016-02-23.0",
  "farcry-5": "2018-03-27",
  "fc3-classic": "2018-05-29",
  "fc-new-dawn": "2019-02-15",
  "fc-vr": "2021-06-10",
  "farcry-6": "2021-10-07",
};

type TimelineEntry =
  | { entryType: "game"; sortDate: string; game: GameItem }
  | { entryType: "dlc"; sortDate: string; dlc: DlcItem };

const parentCategoryMap: Record<string, GameCategory> = Object.fromEntries(
  games.map((g) => [g.uid, g.category]),
);

export default function FranchiseTimeline() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);
  const [showDlcs, setShowDlcs] = useState(false);
  const [query, setQuery] = useState("");
  const filterPopoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!filterMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (filterPopoverRef.current && !filterPopoverRef.current.contains(e.target as Node)) {
        setFilterMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFilterMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [filterMenuOpen]);

  const hasActiveFilter = filter !== "all" || query.trim().length > 0;

  const timelineEntries = useMemo<TimelineEntry[]>(() => {
    const q = query.trim().toLowerCase();

    const gameEntries: TimelineEntry[] = games
      .filter((g) => {
        if (filter !== "all" && g.category !== filter) return false;
        if (!q) return true;
        return (
          g.title.toLowerCase().includes(q) ||
          String(g.year).includes(q) ||
          g.specs.setting.toLowerCase().includes(q) ||
          g.specs.antagonist.toLowerCase().includes(q) ||
          g.platforms.some((p) => p.toLowerCase().includes(q))
        );
      })
      .map((game) => ({
        entryType: "game" as const,
        sortDate: GAME_SORT_DATES[game.uid] ?? `${game.year}-01-01`,
        game,
      }));

    if (!showDlcs) {
      return gameEntries;
    }

    const dlcEntries: TimelineEntry[] = dlcs
      .filter((d) => {
        if (filter !== "all") {
          const parentCat = parentCategoryMap[d.parentGameUid];
          if (parentCat !== filter) return false;
        }
        if (!q) return true;
        return (
          d.title.toLowerCase().includes(q) ||
          d.shortTitle.toLowerCase().includes(q) ||
          d.parentGameTitle.toLowerCase().includes(q) ||
          String(d.year).includes(q) ||
          d.setting.toLowerCase().includes(q) ||
          d.protagonist.toLowerCase().includes(q) ||
          d.synopsis.toLowerCase().includes(q) ||
          "dlc".includes(q) ||
          "expansão".includes(q) ||
          "expansao".includes(q)
        );
      })
      .map((dlc) => ({
        entryType: "dlc" as const,
        sortDate: dlc.sortDate,
        dlc,
      }));

    return [...gameEntries, ...dlcEntries].sort((a, b) =>
      a.sortDate.localeCompare(b.sortDate),
    );
  }, [filter, query, showDlcs]);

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
        {showDlcs ? "2004—2022" : "2004—2021"}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <ScrollReveal
          direction="up"
          className="relative z-30 mb-8 flex flex-col gap-4 border-b-2 border-[#f9a62a]/30 pb-6 sm:mb-14 sm:gap-6 sm:pb-8 md:flex-row md:items-end md:justify-between"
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

          {/* Unified Compact Controls: Filtrar Popover (icon-only on mobile) + Switch Expansões side-by-side */}
          <div className="flex flex-nowrap items-center gap-2.5 sm:gap-3">
            {/* Filtrar Dropdown Button (Categorias + Busca) */}
            <div ref={filterPopoverRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setFilterMenuOpen((prev) => !prev)}
                aria-expanded={filterMenuOpen}
                aria-haspopup="true"
                aria-label="Filtrar e buscar na linha do tempo"
                className={cn(
                  "fc-cut-sm relative inline-flex h-[42px] w-[42px] items-center justify-center gap-2 border text-xs font-extrabold uppercase tracking-wider transition-all sm:w-auto sm:px-4 sm:py-2",
                  filterMenuOpen || hasActiveFilter
                    ? "border-[#f9a62a] bg-[#f9a62a] text-[#141414] shadow-[3px_3px_0_0_#ed0000]"
                    : "border-[#f9a62a]/60 bg-[#1c1c1c] text-[#f9a62a] shadow-[3px_3px_0_0_#ed0000] hover:bg-[#f9a62a] hover:text-[#141414]",
                )}
              >
                <FunnelSimple weight="bold" className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {filter === "all"
                    ? "Filtrar"
                    : FILTER_OPTIONS.find((f) => f.value === filter)?.label ?? "Filtrar"}
                </span>
                {hasActiveFilter && (
                  <span
                    className="absolute right-1.5 top-1.5 inline-block h-2 w-2 rounded-full bg-[#ed0000] sm:static sm:ml-0.5"
                    aria-label="Filtro ativo"
                  />
                )}
                <CaretDown
                  weight="bold"
                  className={cn(
                    "hidden h-3.5 w-3.5 transition-transform sm:inline-block",
                    filterMenuOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              {filterMenuOpen && (
                <div className="fc-cut absolute left-0 top-full z-50 mt-2.5 w-[min(19rem,calc(100vw-2rem))] border border-[#f9a62a]/60 bg-[#181818] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.85)] sm:w-80 md:left-auto md:right-0">
                  {/* Search Input inside Filter Popover */}
                  <div className="mb-3.5">
                    <label
                      htmlFor="timeline-search"
                      className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#e8e3ce]/55"
                    >
                      Buscar jogo, vilão ou local
                    </label>
                    <div className="relative">
                      <MagnifyingGlass
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#f9a62a]"
                        aria-hidden="true"
                      />
                      <input
                        id="timeline-search"
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Ex.: Vaas, Kyrat, 2018..."
                        className="h-10 w-full border border-[#e8e3ce]/20 bg-[#111111] pl-9 pr-8 text-sm text-[#e8e3ce] placeholder:text-[#e8e3ce]/40 focus:border-[#f9a62a] focus:outline-none"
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

                  {/* Category Options */}
                  <div>
                    <span className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#e8e3ce]/55">
                      Categoria
                    </span>
                    <div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Filtrar por categoria">
                      {FILTER_OPTIONS.map((btn) => {
                        const active = filter === btn.value;
                        return (
                          <button
                            key={btn.value}
                            type="button"
                            onClick={() => setFilter(btn.value)}
                            aria-pressed={active}
                            className={cn(
                              "fc-cut-sm px-3 py-2 text-left text-xs font-extrabold uppercase tracking-wider transition-colors",
                              active
                                ? "bg-[#f9a62a] text-[#141414]"
                                : "border border-[#e8e3ce]/15 bg-[#111111] text-[#e8e3ce]/85 hover:border-[#ed0000] hover:text-[#f9a62a]",
                            )}
                          >
                            {btn.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Clear & Close Footer */}
                  {hasActiveFilter && (
                    <div className="mt-3.5 flex items-center justify-between border-t border-[#e8e3ce]/12 pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          setFilter("all");
                          setQuery("");
                        }}
                        className="text-[11px] font-extrabold uppercase tracking-wider text-[#ed0000] hover:text-[#f9a62a]"
                      >
                        Limpar filtros
                      </button>
                      <button
                        type="button"
                        onClick={() => setFilterMenuOpen(false)}
                        className="text-[11px] font-extrabold uppercase tracking-wider text-[#e8e3ce]/70 hover:text-[#e8e3ce]"
                      >
                        Aplicar
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Switch Expansões (OFF by default) */}
            <button
              type="button"
              role="switch"
              aria-checked={showDlcs}
              onClick={() => setShowDlcs((prev) => !prev)}
              className={cn(
                "fc-cut-sm group inline-flex min-h-[42px] items-center gap-2.5 border px-3.5 py-2 text-left transition-all duration-200",
                showDlcs
                  ? "border-[#ed0000] bg-[#ed0000]/15 text-[#e8e3ce] shadow-[3px_3px_0_0_#ed0000]"
                  : "border-[#e8e3ce]/25 bg-[#1c1c1c] text-[#e8e3ce]/80 hover:border-[#f9a62a]/60 hover:text-[#e8e3ce]",
              )}
            >
              {/* Switch Track & Thumb */}
              <span
                aria-hidden="true"
                className={cn(
                  "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors duration-200",
                  showDlcs
                    ? "border-[#f9a62a] bg-[#ed0000]"
                    : "border-[#e8e3ce]/25 bg-[#111111]",
                )}
              >
                <span
                  className={cn(
                    "inline-block h-3.5 w-3.5 rounded-full transition-transform duration-200",
                    showDlcs
                      ? "translate-x-[17px] bg-[#f9a62a] shadow-[0_0_8px_rgba(249,166,42,0.8)]"
                      : "translate-x-[2px] bg-[#e8e3ce]/55",
                  )}
                />
              </span>

              <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider">
                <PuzzlePiece
                  weight="fill"
                  className={cn(
                    "h-3.5 w-3.5 transition-colors",
                    showDlcs ? "text-[#f9a62a]" : "text-[#e8e3ce]/50",
                  )}
                  aria-hidden="true"
                />
                <span>Expansões</span>
                <span
                  className={cn(
                    "px-1.5 py-0.5 text-[10px] leading-none font-black",
                    showDlcs
                      ? "bg-[#f9a62a] text-[#141414]"
                      : "bg-[#e8e3ce]/10 text-[#e8e3ce]/60",
                  )}
                >
                  +{dlcs.length}
                </span>
              </span>
            </button>
          </div>
        </ScrollReveal>

        {/* Empty State */}
        {timelineEntries.length === 0 ? (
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
              className="pointer-events-none absolute bottom-0 left-2.5 top-0 w-0.5 bg-gradient-to-b from-[#f9a62a] via-[#ed0000] to-[#f9a62a]/20 sm:left-5 sm:w-1 lg:left-1/2 lg:-translate-x-1/2"
              aria-hidden="true"
            />

            <ol className="space-y-4 sm:space-y-10 lg:space-y-14">
              {timelineEntries.map((entry, index) => {
                const isLeft = index % 2 === 0;

                if (entry.entryType === "dlc") {
                  const { dlc } = entry;
                  const kindMeta = dlcKindMeta[dlc.kind];

                  return (
                    <li
                      key={`dlc-${dlc.id}`}
                      className="relative pl-7 sm:pl-12 lg:grid lg:grid-cols-2 lg:gap-14 lg:pl-0"
                    >
                      {/* Smaller Crimson/Accent Diamond Node for DLCs */}
                      <div
                        className="absolute left-2.5 top-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-[#141414] sm:left-5 sm:top-10 sm:h-3.5 sm:w-3.5 sm:translate-y-0 lg:left-1/2"
                        style={{
                          backgroundColor: kindMeta.borderColor,
                          boxShadow: `0 0 14px ${kindMeta.borderColor}aa`,
                        }}
                        aria-hidden="true"
                      />

                      {/* Horizontal Dashed Connector on Desktop */}
                      <div
                        className={cn(
                          "pointer-events-none absolute top-[46px] hidden h-0.5 w-8 border-t-2 border-dashed lg:block",
                          isLeft ? "right-1/2 mr-2" : "left-1/2 ml-2",
                        )}
                        style={{ borderColor: kindMeta.borderColor }}
                        aria-hidden="true"
                      />

                      <div
                        className={cn(
                          isLeft ? "lg:col-start-1 lg:pr-2" : "lg:col-start-2 lg:pl-2",
                        )}
                      >
                        <ScrollReveal direction={isLeft ? "left" : "right"}>
                          <Link
                            href={`/game/${dlc.parentGameUid}#${dlc.id}`}
                            style={{ borderLeftColor: kindMeta.borderColor }}
                            className={cn(
                              "group relative flex flex-row items-center gap-3.5 overflow-hidden border border-[#e8e3ce]/12 border-l-4 bg-[#18181b] p-3 shadow-[0_10px_25px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-1 hover:rotate-0 hover:border-[#f9a62a] hover:shadow-[0_18px_40px_rgba(249,166,42,0.18)] sm:items-stretch sm:gap-5 sm:p-5 fc-cut",
                              isLeft ? "sm:-rotate-[0.45deg]" : "sm:rotate-[0.45deg]",
                            )}
                          >
                            {/* Subtle Parent Game Landscape Backdrop (desktop only for lighter mobile) */}
                            <SmartPicture
                              src={`/images/assets/landscapes/bg-${dlc.parentGameCover}.jpg`}
                              alt=""
                              className="pointer-events-none absolute inset-0 hidden opacity-10 transition-opacity duration-500 group-hover:opacity-25 sm:block"
                            />
                            <div
                              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#18181b] via-[#18181b]/92 to-[#18181b]/80 sm:block"
                              aria-hidden="true"
                            />

                            {/* Giant Faded Year Watermark (desktop only) */}
                            <span
                              className="pointer-events-none absolute -bottom-4 right-3 hidden select-none font-display-fc text-8xl leading-none text-[#e8e3ce]/[0.04] transition-colors group-hover:text-[#f9a62a]/12 sm:block"
                              aria-hidden="true"
                            >
                              {dlc.year}
                            </span>

                            {/* DLC Cover Framed 3:4 */}
                            <div className="relative z-10 aspect-[3/4] w-[72px] shrink-0 self-start overflow-hidden border border-[#e8e3ce]/20 bg-black shadow-lg sm:w-32 sm:border-2">
                              <SmartPicture
                                src={dlc.cover}
                                alt={`Capa de ${dlc.title}`}
                                className="h-full w-full"
                                imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                              <img
                                src="/images/assets/cover-overlay.png"
                                alt=""
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover opacity-45 mix-blend-multiply sm:block"
                              />
                              <span
                                style={{
                                  backgroundColor: kindMeta.badgeBg,
                                  color: kindMeta.badgeText,
                                }}
                                className="absolute -left-1 top-1.5 -rotate-3 px-1.5 py-0.5 font-display-fc text-xs tracking-wider shadow sm:top-2 sm:px-2 sm:text-sm"
                              >
                                {dlc.year}
                              </span>
                            </div>

                            {/* DLC Content */}
                            <div className="relative z-10 flex min-w-0 flex-1 flex-col justify-between gap-1.5 sm:gap-3">
                              <div>
                                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                                  <span
                                    style={{
                                      backgroundColor: kindMeta.badgeBg,
                                      color: kindMeta.badgeText,
                                    }}
                                    className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider sm:px-2 sm:text-[10px] sm:tracking-widest"
                                  >
                                    <PuzzlePiece weight="fill" className="hidden h-3 w-3 sm:inline-block" aria-hidden="true" />
                                    <span className="sm:hidden">{kindMeta.shortLabel}</span>
                                    <span className="hidden sm:inline">{kindMeta.label}</span>
                                  </span>
                                  <span className="hidden text-xs font-medium text-[#e8e3ce]/60 sm:inline">
                                    {dlc.release}
                                  </span>
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#e8e3ce]/55 sm:hidden">
                                    {dlc.parentGameTitle}
                                  </span>
                                </div>

                                <h3 className="font-display-fc mt-1 truncate text-2xl leading-none text-[#e8e3ce] transition-colors group-hover:text-[#f9a62a] sm:mt-2 sm:whitespace-normal sm:text-4xl">
                                  {dlc.shortTitle}
                                </h3>

                                <p className="mt-0.5 text-[11px] font-medium text-[#e8e3ce]/55 sm:hidden">
                                  {dlc.release}
                                </p>

                                <p className="mt-2 hidden text-sm leading-relaxed text-[#e8e3ce]/75 sm:line-clamp-2">
                                  {dlc.synopsis}
                                </p>
                              </div>

                              {/* Anchor Footer linking to Parent Game Page (desktop) */}
                              <div className="hidden flex-wrap items-center justify-between gap-2 border-t border-[#e8e3ce]/12 pt-3 sm:flex">
                                <span className="border border-[#e8e3ce]/20 bg-[#141414]/80 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#e8e3ce]/80">
                                  {dlc.parentGameTitle}
                                </span>

                                <span className="inline-flex items-center gap-1 font-display-fc text-lg tracking-wider text-[#f9a62a] transition-transform group-hover:translate-x-1 group-hover:text-[#ed0000]">
                                  <span>Ver DLC no Dossiê</span>
                                  <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
                                </span>
                              </div>
                            </div>

                            {/* Compact Mobile Chevron */}
                            <ArrowRight
                              weight="bold"
                              className="relative z-10 h-4 w-4 shrink-0 text-[#f9a62a]/70 transition-transform group-hover:translate-x-0.5 group-hover:text-[#f9a62a] sm:hidden"
                              aria-hidden="true"
                            />
                          </Link>
                        </ScrollReveal>
                      </div>
                    </li>
                  );
                }

                const { game } = entry;
                const canBuy = game.availability.stores.length > 0;

                return (
                  <li
                    key={game.uid}
                    className="relative pl-7 sm:pl-12 lg:grid lg:grid-cols-2 lg:gap-14 lg:pl-0"
                  >
                    {/* Angled Diamond Tactical Node */}
                    <div
                      className="absolute left-2.5 top-1/2 z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-[#141414] bg-[#f9a62a] shadow-[0_0_14px_rgba(249,166,42,0.75)] sm:left-5 sm:top-10 sm:h-4 sm:w-4 sm:translate-y-0 lg:left-1/2"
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
                            "group relative flex flex-row items-center gap-3.5 overflow-hidden border-l-4 border-[#f9a62a] bg-[#1c1c1c] p-3 shadow-[0_10px_25px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-1 hover:rotate-0 hover:border-[#ed0000] hover:shadow-[0_20px_45px_rgba(237,0,0,0.22)] sm:items-stretch sm:gap-5 sm:p-5 fc-cut",
                            isLeft ? "sm:-rotate-[0.7deg]" : "sm:rotate-[0.7deg]",
                          )}
                        >
                          {/* Subtle Landscape Backdrop inside Card (desktop only for cleaner mobile) */}
                          <SmartPicture
                            src={`/images/assets/landscapes/bg-${game.cover}.jpg`}
                            alt=""
                            className="pointer-events-none absolute inset-0 hidden opacity-15 transition-opacity duration-500 group-hover:opacity-30 sm:block"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#1c1c1c] via-[#1c1c1c]/90 to-[#1c1c1c]/75 sm:block"
                            aria-hidden="true"
                          />

                          {/* Giant Faded Year Watermark (desktop only) */}
                          <span
                            className="pointer-events-none absolute -bottom-4 right-3 hidden select-none font-display-fc text-8xl leading-none text-[#e8e3ce]/[0.05] transition-colors group-hover:text-[#f9a62a]/15 sm:block"
                            aria-hidden="true"
                          >
                            {game.year}
                          </span>

                          {/* Cover Framed with Grunge Overlay */}
                          <div className="relative z-10 aspect-[3/4] w-[72px] shrink-0 self-start overflow-hidden border border-[#e8e3ce]/20 bg-black shadow-lg sm:w-32 sm:border-2">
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
                              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover opacity-55 mix-blend-multiply sm:block"
                            />
                            <span className="absolute -left-1 top-1.5 -rotate-3 bg-[#ed0000] px-1.5 py-0.5 font-display-fc text-xs tracking-wider text-[#e8e3ce] shadow sm:top-2 sm:px-2.5 sm:text-base">
                              {game.year}
                            </span>
                          </div>

                          {/* Dossier Text Content */}
                          <div className="relative z-10 flex min-w-0 flex-1 flex-col justify-between gap-1.5 sm:gap-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={cn(
                                    "px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider sm:px-2 sm:text-[10px] sm:tracking-widest",
                                    game.category === "main"
                                      ? "bg-[#f9a62a] text-[#1c1c1c]"
                                      : "bg-[#e8e3ce]/15 text-[#e8e3ce]",
                                  )}
                                >
                                  {categoryLabels[game.category]}
                                </span>
                                <span className="hidden text-xs font-medium text-[#e8e3ce]/60 sm:inline">
                                  {game.release}
                                </span>
                              </div>

                              <h3 className="font-display-fc mt-1 truncate text-2xl leading-none text-[#e8e3ce] transition-colors group-hover:text-[#f9a62a] sm:mt-2 sm:whitespace-normal sm:text-4xl">
                                {game.title}
                              </h3>

                              <p className="mt-0.5 text-[11px] font-medium text-[#e8e3ce]/55 sm:hidden">
                                {game.release}
                              </p>

                              <p className="mt-2 hidden text-sm leading-relaxed text-[#e8e3ce]/80 sm:line-clamp-2">
                                {game.description}
                              </p>
                            </div>

                            {/* Action Footer (desktop) */}
                            <div className="hidden flex-wrap items-center justify-between gap-2 border-t border-[#e8e3ce]/12 pt-3 sm:flex">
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

                          {/* Compact Mobile Chevron */}
                          <ArrowRight
                            weight="bold"
                            className="relative z-10 h-4 w-4 shrink-0 text-[#f9a62a]/70 transition-transform group-hover:translate-x-0.5 group-hover:text-[#f9a62a] sm:hidden"
                            aria-hidden="true"
                          />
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
