"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import {
  MagnifyingGlass,
  FunnelSimple,
  CaretDown,
  BookOpenText,
  Sparkle,
  ArrowUpRight,
  GameController,
  MagnifyingGlassPlus,
  X,
  CaretLeft,
  CaretRight,
  Globe,
  Buildings,
  User,
  CalendarBlank,
  Barcode,
} from "@phosphor-icons/react";
import { books, bookCategoryMeta, type BookCategory, type BookItem } from "@/data/books";
import { games } from "@/data/games";
import SmartPicture from "@/components/SmartPicture";
import ScrollReveal from "@/components/motion/ScrollReveal";
import YellowChaosHighlight from "@/components/motion/YellowChaosHighlight";

type FilterValue = "all" | BookCategory;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "romance", label: "Romances" },
  { value: "hq", label: "HQs & Mangá" },
  { value: "colecionador", label: "Colecionador" },
  { value: "guia", label: "Guias Oficiais" },
];

const gameTitleByUid = new Map(games.map((g) => [g.uid, g.title]));

function BookCard({
  book,
  index,
  isHighlighted,
  onOpenLightbox,
}: {
  book: BookItem;
  index: number;
  isHighlighted: boolean;
  onOpenLightbox: (book: BookItem, issueIndex: number) => void;
}) {
  const [activeIssueIdx, setActiveIssueIdx] = useState(0);
  const meta = bookCategoryMeta[book.category];
  const hasIssues = (book.issues?.length ?? 0) > 0;
  const activeIssue = hasIssues ? book.issues![activeIssueIdx] : null;
  const activeCover = activeIssue ? activeIssue.cover : book.cover;
  const activeTitle = activeIssue ? activeIssue.title : book.title;
  const displayYear = activeIssue?.year ?? book.year;
  const displaySynopsis = activeIssue?.synopsis ?? book.synopsis;
  const displayHighlights = activeIssue?.highlights ?? book.highlights;
  const displayCreators = activeIssue?.creators ?? book.creators;
  const displayIsbn = activeIssue?.isbn ?? (activeIssueIdx === 0 ? book.isbn : undefined);

  const tiltClass =
    index % 3 === 0
      ? "hover:rotate-0 -rotate-[0.45deg]"
      : index % 3 === 1
        ? "hover:rotate-0 rotate-[0.45deg]"
        : "hover:rotate-0 -rotate-[0.25deg]";

  return (
    <article
      id={book.id}
      className={`fc-cut group relative scroll-mt-24 border bg-[#1c1c1c] p-5 transition-all duration-300 sm:p-6 ${tiltClass} ${
        isHighlighted
          ? "border-[#f9a62a] ring-2 ring-[#f9a62a] shadow-[0_0_40px_rgba(249,166,42,0.35)]"
          : "border-[#e8e3ce]/12 shadow-[6px_6px_0_0_rgba(0,0,0,0.65)] hover:border-[#f9a62a]/70 hover:shadow-[6px_6px_0_0_rgba(237,0,0,0.45)]"
      }`}
    >
      {/* Top accent bar */}
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: meta.accent }}
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {/* Cover Column */}
        <div className="flex flex-col items-center md:col-span-4 lg:col-span-3">
          <button
            type="button"
            onClick={() => onOpenLightbox(book, activeIssueIdx)}
            aria-label={`Ampliar capa de ${activeTitle}`}
            className={`group/cover relative w-full overflow-hidden border-2 border-[#e8e3ce]/20 bg-[#141414] shadow-[0_18px_40px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f9a62a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a62a] ${
              book.isLandscape ? "aspect-[4/3] max-w-[300px]" : "aspect-[2/3] max-w-[230px]"
            }`}
          >
            <SmartPicture
              src={activeCover}
              alt={activeTitle}
              className="h-full w-full"
              imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover/cover:scale-[1.03]"
            />
            <span className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/80 text-[#e8e3ce] opacity-90 transition-colors group-hover/cover:bg-[#f9a62a] group-hover/cover:text-[#141414]">
              <MagnifyingGlassPlus weight="bold" className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>

          {hasIssues && (
            <p className="mt-2.5 text-center text-[11px] font-medium text-[#e8e3ce]/65">
              {book.issues![activeIssueIdx].title}
            </p>
          )}
        </div>

        {/* Info Column */}
        <div className="flex flex-col justify-between gap-4 md:col-span-8 lg:col-span-9">
          <div className="space-y-3.5">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{ backgroundColor: meta.badgeBg, color: meta.badgeText }}
                className="fc-cut-sm inline-flex items-center px-2.5 py-0.5 font-display-fc text-sm uppercase tracking-wider"
              >
                {meta.shortLabel}
              </span>
              <span className="inline-flex items-center gap-1 border border-[#e8e3ce]/15 bg-[#141414] px-2.5 py-0.5 text-[11px] font-bold text-[#e8e3ce]/85">
                <CalendarBlank className="h-3.5 w-3.5 text-[#f9a62a]" aria-hidden="true" />
                {displayYear}
              </span>
              {book.rarity && (
                <span className="inline-flex items-center gap-1 border border-[#f9a62a]/40 bg-[#f9a62a]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#f9a62a]">
                  <Sparkle weight="fill" className="h-3 w-3" aria-hidden="true" />
                  {book.rarity}
                </span>
              )}
            </div>

            {/* Title */}
            <div>
              <h2 className="font-display-fc text-3xl leading-none text-[#e8e3ce] sm:text-4xl">
                {book.title}
              </h2>
              {book.subtitle && (
                <p className="mt-1 text-sm font-medium text-[#f9a62a]/90">{book.subtitle}</p>
              )}
            </div>

            {/* Multi-issue switcher */}
            {hasIssues && (
              <div className="space-y-2 border-y border-[#e8e3ce]/10 py-3">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#e8e3ce]/60">
                  Capas disponíveis ({book.issues!.length} edições — clique para alternar ou ampliar):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {book.issues!.map((iss, i) => {
                    const active = i === activeIssueIdx;
                    return (
                      <button
                        key={iss.cover}
                        type="button"
                        onClick={() => setActiveIssueIdx(i)}
                        className={`fc-cut-sm border px-2.5 py-1 text-xs font-bold uppercase tracking-wider transition-all ${
                          active
                            ? "border-[#f9a62a] bg-[#f9a62a] text-[#141414]"
                            : "border-[#e8e3ce]/15 bg-[#141414] text-[#e8e3ce]/80 hover:border-[#ed0000] hover:text-white"
                        }`}
                      >
                        {iss.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Synopsis */}
            <p className="text-sm leading-relaxed text-[#e8e3ce]/85 sm:text-base">
              {displaySynopsis}
            </p>

            {/* Highlights */}
            {displayHighlights && displayHighlights.length > 0 && (
              <ul className="space-y-1.5 text-xs text-[#e8e3ce]/75 sm:text-sm">
                {displayHighlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#ed0000]" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Metadata grid */}
            <div className="grid grid-cols-1 gap-2 border-t border-[#e8e3ce]/10 pt-3 text-xs text-[#e8e3ce]/70 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex items-start gap-1.5">
                <User className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f9a62a]" aria-hidden="true" />
                <span>
                  <strong className="text-[#e8e3ce]">Autoria:</strong> {displayCreators}
                </span>
              </div>
              <div className="flex items-start gap-1.5">
                <Buildings className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f9a62a]" aria-hidden="true" />
                <span>
                  <strong className="text-[#e8e3ce]">Editora:</strong> {book.publisher}
                </span>
              </div>
              <div className="flex items-start gap-1.5">
                <Globe className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f9a62a]" aria-hidden="true" />
                <span>
                  <strong className="text-[#e8e3ce]">Idioma:</strong> {book.language}
                </span>
              </div>
              {displayIsbn && (
                <div className="flex items-start gap-1.5">
                  <Barcode className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f9a62a]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#e8e3ce]">ISBN:</strong> {displayIsbn}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Footer actions: Related games + Buy link */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e8e3ce]/10 pt-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#e8e3ce]/55">
                <GameController className="h-3.5 w-3.5 text-[#ed0000]" aria-hidden="true" />
                Jogos:
              </span>
              {book.relatedGameUids.map((uid) => {
                const title = gameTitleByUid.get(uid);
                if (!title) return null;
                return (
                  <Link
                    key={uid}
                    href={`/game/${uid}`}
                    className="fc-cut-sm border border-[#e8e3ce]/15 bg-[#141414] px-2.5 py-1 text-[11px] font-semibold text-[#e8e3ce]/85 transition-colors hover:border-[#f9a62a] hover:text-[#f9a62a]"
                  >
                    {title}
                  </Link>
                );
              })}
            </div>

            {book.buyUrl && (
              <a
                href={book.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fc-cut-sm inline-flex items-center gap-1.5 bg-[#f9a62a] px-3.5 py-1.5 font-display-fc text-base uppercase tracking-wider text-[#141414] shadow-[2px_2px_0_0_#ed0000] transition-all hover:-translate-y-0.5 hover:bg-[#ed0000] hover:text-white"
              >
                <span>Procurar Edição</span>
                <ArrowUpRight weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function LibraryHub() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [search, setSearch] = useState("");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ book: BookItem; issueIdx: number } | null>(null);

  // Handle direct anchor navigation (e.g. /biblioteca#the-book-of-joseph)
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const targetBook = books.find((b) => b.id === hash);
      if (!targetBook) return;
      setFilter("all");
      setSearch("");
      setHighlightedId(hash);
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
      window.setTimeout(() => {
        setHighlightedId((prev) => (prev === hash ? null : prev));
      }, 3600);
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  // Keyboard navigation in Lightbox
  useEffect(() => {
    if (!lightbox) return;
    const total = lightbox.book.issues?.length ?? 1;
    if (total <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setLightbox((prev) => (prev ? { ...prev, issueIdx: (prev.issueIdx + 1) % total } : null));
      } else if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev ? { ...prev, issueIdx: (prev.issueIdx - 1 + total) % total } : null,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const filteredBooks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return books.filter((b) => {
      if (filter !== "all" && b.category !== filter) return false;
      if (!q) return true;
      const haystack = `${b.title} ${b.subtitle ?? ""} ${b.creators} ${b.publisher} ${b.synopsis} ${b.year}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, search]);

  const counts = useMemo(() => {
    const map: Record<FilterValue, number> = {
      all: books.length,
      romance: 0,
      hq: 0,
      colecionador: 0,
      guia: 0,
    };
    for (const b of books) map[b.category]++;
    return map;
  }, []);

  const activeFilterLabel =
    FILTER_OPTIONS.find((o) => o.value === filter)?.label ?? "Todos";

  const lightboxIssues = lightbox?.book.issues;
  const lightboxCover =
    lightbox && lightboxIssues && lightboxIssues.length > 0
      ? lightboxIssues[lightbox.issueIdx].cover
      : lightbox?.book.cover;
  const lightboxCaption =
    lightbox && lightboxIssues && lightboxIssues.length > 0
      ? lightboxIssues[lightbox.issueIdx].title
      : lightbox?.book.title;

  return (
    <main className="min-h-screen bg-[#141414] pb-20">
      {/* Chaotic Editorial Hero */}
      <section className="relative overflow-hidden border-b-2 border-[#f9a62a]/25 bg-[#141414] py-16 sm:py-24">
        <div className="fc-stripes pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none font-display-fc text-[11rem] leading-none text-[#f9a62a]/[0.04] sm:text-[18rem]"
          aria-hidden="true"
        >
          BIBLIOTECA
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" className="max-w-3xl space-y-5">
            <div className="inline-flex -rotate-1 items-center gap-2 bg-[#f9a62a] px-3.5 py-1 font-display-fc text-base uppercase tracking-widest text-[#141414] shadow-[3px_3px_0_0_#ed0000]">
              <BookOpenText weight="fill" className="h-4 w-4" aria-hidden="true" />
              <span>Arquivo Literário • {books.length} Publicações Oficiais</span>
            </div>

            <h1 className="font-display-fc text-5xl leading-[0.92] text-[#e8e3ce] sm:text-7xl">
              BIBLIOTECA{" "}
              <YellowChaosHighlight className="-ml-[0.06em]">FAR CRY</YellowChaosHighlight>
            </h1>

            <p className="text-base leading-relaxed text-[#e8e3ce]/80 sm:text-lg">
              Romances oficiais, minisséries em quadrinhos, mangá, artbooks de luxo, peças raras de
              edições de colecionador e guias estratégicos que expandem o universo caótico da
              franquia desde 2004.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-16 z-30 border-b border-[#e8e3ce]/10 bg-[#141414]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Desktop inline filters (never wraps!) */}
          <div className="hidden xl:flex items-center gap-2">
            {FILTER_OPTIONS.map((opt, idx) => {
              const active = filter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFilter(opt.value)}
                  className={`fc-cut-sm whitespace-nowrap border px-3.5 py-2 font-display-fc text-base uppercase tracking-wider transition-all ${
                    idx % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]"
                  } hover:rotate-0 ${
                    active
                      ? "border-[#f9a62a] bg-[#f9a62a] text-[#141414] shadow-[3px_3px_0_0_#ed0000]"
                      : "border-[#e8e3ce]/15 bg-[#1c1c1c] text-[#e8e3ce]/85 hover:border-[#f9a62a]/60 hover:text-[#f9a62a]"
                  }`}
                >
                  {opt.label}{" "}
                  <span className={active ? "text-[#141414]/75" : "text-[#e8e3ce]/50"}>
                    ({counts[opt.value]})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile / Tablet Dropdown Filter Menu (prevents ugly line wrapping) */}
          <div className="relative xl:hidden">
            <button
              type="button"
              onClick={() => setMobileFilterOpen((o) => !o)}
              aria-expanded={mobileFilterOpen}
              className="fc-cut-sm inline-flex items-center gap-2 border border-[#f9a62a]/70 bg-[#1c1c1c] px-4 py-2 font-display-fc text-base uppercase tracking-wider text-[#f9a62a] shadow-[3px_3px_0_0_#ed0000]"
            >
              <FunnelSimple weight="bold" className="h-4 w-4" aria-hidden="true" />
              <span>
                {activeFilterLabel} ({counts[filter]})
              </span>
              <CaretDown
                weight="bold"
                className={`h-3.5 w-3.5 transition-transform ${mobileFilterOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            {mobileFilterOpen && (
              <div className="fc-cut absolute left-0 top-full z-40 mt-2 w-60 border border-[#f9a62a]/50 bg-[#1c1c1c] p-2 shadow-2xl">
                {FILTER_OPTIONS.map((opt) => {
                  const active = filter === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setFilter(opt.value);
                        setMobileFilterOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-3 py-2 text-left font-display-fc text-base uppercase tracking-wider transition-colors ${
                        active
                          ? "bg-[#f9a62a] text-[#141414]"
                          : "text-[#e8e3ce]/85 hover:bg-white/5 hover:text-[#f9a62a]"
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="text-xs opacity-75">({counts[opt.value]})</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Search input */}
          <div className="relative flex-1 sm:max-w-xs">
            <MagnifyingGlass
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#f9a62a]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar livro, autor, vilão..."
              aria-label="Buscar na biblioteca"
              className="w-full border border-[#e8e3ce]/15 bg-[#1c1c1c] py-2 pl-9 pr-3 text-sm text-[#e8e3ce] placeholder:text-[#e8e3ce]/40 focus:border-[#f9a62a] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Books List */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {filteredBooks.length === 0 ? (
          <div className="fc-cut border border-dashed border-[#f9a62a]/35 bg-[#1c1c1c] p-12 text-center">
            <p className="font-display-fc text-2xl text-[#e8e3ce]">
              Nenhuma publicação encontrada para &ldquo;{search}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter("all");
                setSearch("");
              }}
              className="fc-cut-sm mt-4 bg-[#f9a62a] px-4 py-2 font-display-fc text-lg uppercase tracking-wider text-[#141414]"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredBooks.map((book, idx) => (
              <BookCard
                key={book.id}
                book={book}
                index={idx}
                isHighlighted={highlightedId === book.id}
                onOpenLightbox={(b, issueIdx) => setLightbox({ book: b, issueIdx })}
              />
            ))}
          </div>
        )}
      </section>

      {/* Accessible Cover Lightbox */}
      <Dialog.Root open={lightbox !== null} onOpenChange={(o) => !o && setLightbox(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md" />
          <Dialog.Content className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 focus:outline-none">
            <Dialog.Title className="sr-only">
              {lightboxCaption ?? "Visualização de capa"}
            </Dialog.Title>

            {lightbox && lightboxCover && (
              <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center">
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Fechar visualização"
                  className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e8e3ce]/20 bg-[#1c1c1c] text-[#e8e3ce] hover:border-[#f9a62a] hover:text-[#f9a62a]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="relative flex w-full items-center justify-center">
                  {lightboxIssues && lightboxIssues.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                issueIdx:
                                  (prev.issueIdx - 1 + lightboxIssues.length) %
                                  lightboxIssues.length,
                              }
                            : null,
                        )
                      }
                      aria-label="Edição anterior"
                      className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/75 text-[#e8e3ce] transition-colors hover:bg-[#f9a62a] hover:text-[#141414]"
                    >
                      <CaretLeft weight="bold" className="h-5 w-5" aria-hidden="true" />
                    </button>
                  )}

                  <SmartPicture
                    src={lightboxCover}
                    alt={lightboxCaption ?? lightbox.book.title}
                    loading="eager"
                    className="max-h-[76vh] w-auto"
                    imgClassName="max-h-[76vh] w-auto rounded-lg border border-[#e8e3ce]/20 object-contain shadow-2xl"
                  />

                  {lightboxIssues && lightboxIssues.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? { ...prev, issueIdx: (prev.issueIdx + 1) % lightboxIssues.length }
                            : null,
                        )
                      }
                      aria-label="Próxima edição"
                      className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/75 text-[#e8e3ce] transition-colors hover:bg-[#f9a62a] hover:text-[#141414]"
                    >
                      <CaretRight weight="bold" className="h-5 w-5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="mt-4 text-center">
                  <p className="font-display-fc text-2xl tracking-wider text-[#e8e3ce]">
                    {lightboxCaption}
                  </p>
                  {lightboxIssues && lightboxIssues.length > 1 && (
                    <p className="mt-1 text-xs text-[#e8e3ce]/60">
                      Edição {lightbox.issueIdx + 1} de {lightboxIssues.length}
                    </p>
                  )}
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </main>
  );
}
