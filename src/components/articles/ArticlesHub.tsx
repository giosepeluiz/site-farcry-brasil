"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import {
  Newspaper,
  CalendarBlank,
  User,
  Clock,
  ArrowRight,
  BookBookmark,
  Compass,
  Tag,
  GameController,
  ImageSquare,
  MagnifyingGlassPlus,
  X,
} from "@phosphor-icons/react";
import {
  articles,
  articleCategoryMeta,
  sourceTypeMeta,
  type ArticleMedia,
} from "@/data/articles";
import { games } from "@/data/games";
import ScrollReveal from "@/components/motion/ScrollReveal";
import YellowChaosHighlight from "@/components/motion/YellowChaosHighlight";
import PaganFamilyTree from "@/components/articles/PaganFamilyTree";
import SmartPicture from "@/components/SmartPicture";
import { cn } from "@/lib/utils";

function ArticleMediaBlock({
  media,
  onOpenLightbox,
  wide = false,
}: {
  media: ArticleMedia;
  onOpenLightbox: (media: ArticleMedia) => void;
  wide?: boolean;
}) {
  return (
    <figure className={wide ? "my-8 max-w-none sm:my-10" : "my-7 max-w-3xl sm:my-9"}>
      {media.src ? (
        <button
          type="button"
          onClick={() => onOpenLightbox(media)}
          aria-label={`Ampliar imagem: ${media.alt}`}
          className="fc-cut-sm group relative block aspect-video w-full cursor-zoom-in overflow-hidden border border-[#e8e3ce]/15 bg-[#111113] text-left shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a62a]"
        >
          <SmartPicture
            src={media.src}
            alt={media.alt}
            className="h-full w-full"
            imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/75 via-transparent to-transparent p-3.5 opacity-85 transition-opacity group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e8e3ce]/25 bg-black/75 px-3 py-1.5 text-[11px] font-bold text-[#e8e3ce] transition-colors group-hover:border-[#f9a62a] group-hover:bg-[#f9a62a] group-hover:text-[#141414]">
              <MagnifyingGlassPlus className="h-4 w-4" aria-hidden="true" />
              <span>Ampliar</span>
            </span>
          </div>
        </button>
      ) : (
        <div className="fc-cut-sm relative flex aspect-video flex-col items-center justify-center overflow-hidden border-2 border-dashed border-[#f9a62a]/45 bg-[#121214] p-5 text-center sm:p-8">
          {/* Subtle Tactical Dot Grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: "radial-gradient(#f9a62a 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
            aria-hidden="true"
          />
          {/* Corner Markers */}
          <span
            className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-[#f9a62a]/60"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-[#f9a62a]/60"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-[#f9a62a]/60"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-[#f9a62a]/60"
            aria-hidden="true"
          />

          <div className="relative z-10 flex max-w-lg flex-col items-center space-y-2.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#f9a62a]/50 bg-[#f9a62a]/10 text-[#f9a62a]">
              <ImageSquare weight="duotone" className="h-6 w-6" aria-hidden="true" />
            </div>

            <span className="bg-[#f9a62a]/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-[#f9a62a]">
              Espaço para imagem • {media.aspectLabel ?? "16:9 • 1280×720"}
            </span>

            <p className="font-display-fc text-2xl leading-tight text-[#e8e3ce] sm:text-3xl">
              {media.placeholderTitle}
            </p>

            <p className="text-xs leading-relaxed text-[#e8e3ce]/70 sm:text-sm">
              {media.placeholderSuggestion}
            </p>
          </div>
        </div>
      )}

      <figcaption className="mt-3 border-l-2 border-[#f9a62a]/60 pl-3 text-xs leading-relaxed text-[#e8e3ce]/65 sm:text-sm">
        {media.caption}
      </figcaption>
    </figure>
  );
}

export default function ArticlesHub() {
  const [titleHovered, setTitleHovered] = useState(false);
  const [sweepOrigin, setSweepOrigin] = useState<"left center" | "right center">("left center");
  const [activeArticleId, setActiveArticleId] = useState<string>(articles[0]?.id ?? "");
  const [mediaLightbox, setMediaLightbox] = useState<ArticleMedia | null>(null);

  const handleTitleEnter = () => {
    setSweepOrigin(Math.random() < 0.5 ? "left center" : "right center");
    setTitleHovered(true);
  };

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash && articles.some((a) => a.id === hash)) {
      setActiveArticleId(hash);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveArticleId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.01 },
    );

    articles.forEach((a) => {
      const el = document.getElementById(a.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#141414]">
      {/* Chaotic Far Cry Hero */}
      <section className="relative overflow-hidden bg-[#141414] fc-slash-bg">
        {/* Giant Background Watermark */}
        <div
          className="pointer-events-none absolute -right-4 top-4 select-none font-display-fc text-[9rem] leading-none text-[#f9a62a]/[0.05] sm:text-[16rem]"
          aria-hidden="true"
        >
          LORE • KYRAT
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex -rotate-1 items-center gap-2 bg-[#f9a62a] px-3 py-0.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#141414] shadow-[3px_3px_0_0_#ed0000]">
              <Newspaper weight="fill" className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Artigos • Lore • Curiosidades • Notícias</span>
            </div>

            <h1
              onMouseEnter={handleTitleEnter}
              onMouseLeave={() => setTitleHovered(false)}
              className="font-display-fc text-5xl leading-[0.92] text-[#e8e3ce] drop-shadow-[0_8px_24px_rgba(0,0,0,0.85)] sm:text-7xl lg:text-8xl cursor-default"
            >
              ARTIGOS &amp;{" "}
              <YellowChaosHighlight active={titleHovered} origin={sweepOrigin}>
                CURIOSIDADES
              </YellowChaosHighlight>
            </h1>

            <p className="max-w-2xl border-l-4 border-[#ed0000] pl-4 text-sm font-medium leading-relaxed text-[#e8e3ce]/85 sm:text-base">
              Análises especiais, linhas de parentesco, segredos de desenvolvimento, curiosidades e
              matérias com verificação completa nas fontes oficiais da franquia Far Cry.
            </p>
          </div>
        </div>

        {/* Ripped Black Grunge Divider */}
        <div className="ripped-black-top relative z-20 -mb-px" aria-hidden="true" />
      </section>

      {/* Main 2-Column Editorial Layout with Sticky Navigation Sidebar */}
      <section className="relative bg-[#141414] pb-24 pt-10 fc-grain sm:pt-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Sidebar: Anchor Index for Easy Scrolling */}
            <aside className="lg:col-span-4 xl:col-span-3">
              <div className="fc-cut border-l-4 border-[#f9a62a] bg-[#1c1c1c] p-5 shadow-xl lg:sticky lg:top-24">
                <div className="flex items-center justify-between gap-2 border-b border-[#e8e3ce]/12 pb-3">
                  <div className="flex items-center gap-2">
                    <Compass weight="fill" className="h-5 w-5 text-[#f9a62a]" aria-hidden="true" />
                    <h2 className="font-display-fc text-2xl tracking-wider text-[#e8e3ce]">
                      Índice de <span className="text-[#f9a62a]">Artigos</span>
                    </h2>
                  </div>
                  <span className="bg-[#ed0000] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                    {articles.length}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#e8e3ce]/65">
                  Clique em qualquer matéria abaixo para rolar diretamente até ela na página:
                </p>

                <nav aria-label="Navegação entre artigos" className="mt-4 space-y-2.5">
                  {articles.map((item) => {
                    const cat = articleCategoryMeta[item.category];
                    const isActive = activeArticleId === item.id;

                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setActiveArticleId(item.id)}
                        className={cn(
                          "fc-cut-sm group block border p-3 transition-all",
                          isActive
                            ? "border-[#f9a62a] bg-[#141414] shadow-[3px_3px_0_0_#ed0000]"
                            : "border-[#e8e3ce]/10 bg-[#141414]/70 hover:border-[#f9a62a]/60 hover:bg-[#141414]",
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            style={{ backgroundColor: cat.badgeBg, color: cat.badgeText }}
                            className="inline-block px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-widest"
                          >
                            {cat.label}
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#e8e3ce]/55">
                            {item.gameTag}
                          </span>
                        </div>

                        <p
                          className={cn(
                            "font-display-fc mt-1.5 text-lg leading-tight transition-colors",
                            isActive
                              ? "text-[#f9a62a]"
                              : "text-[#e8e3ce] group-hover:text-[#f9a62a]",
                          )}
                        >
                          {item.title}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-[#e8e3ce]/55">
                          <span className="inline-flex items-center gap-1">
                            <CalendarBlank weight="fill" className="h-3 w-3 text-[#f9a62a]" aria-hidden="true" />
                            {item.date}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <User weight="fill" className="h-3 w-3 text-[#ed0000]" aria-hidden="true" />
                            {item.author}
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Articles Feed */}
            <div className="space-y-16 lg:col-span-8 xl:col-span-9">
              {articles.map((article) => {
                const cat = articleCategoryMeta[article.category];
                const linkedGames = games.filter((g) => article.relatedGameUids.includes(g.uid));

                return (
                  <article
                    key={article.id}
                    id={article.id}
                    className="fc-cut scroll-mt-24 border border-[#e8e3ce]/12 border-l-4 bg-[#1c1c1c] p-6 shadow-2xl sm:p-9 lg:p-12"
                    style={{ borderLeftColor: cat.borderColor }}
                  >
                    {/* Standardized Article Header: Category, Title, Subtitle, Date, Author */}
                    <header className="space-y-5 border-b border-[#e8e3ce]/15 pb-8">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          style={{ backgroundColor: cat.badgeBg, color: cat.badgeText }}
                          className="inline-flex -rotate-1 items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-widest shadow"
                        >
                          <Tag weight="fill" className="h-3 w-3" aria-hidden="true" />
                          {cat.label}
                        </span>

                        <span className="inline-flex items-center gap-1 border border-[#e8e3ce]/20 bg-[#141414] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#f9a62a]">
                          <GameController weight="fill" className="h-3.5 w-3.5" aria-hidden="true" />
                          {article.gameTag}
                        </span>
                      </div>

                      <h2 className="font-display-fc text-4xl leading-[0.95] text-[#e8e3ce] sm:text-5xl lg:text-6xl">
                        {article.title}
                      </h2>

                      <p className="max-w-3xl text-base leading-relaxed text-[#e8e3ce]/80 sm:text-lg">
                        {article.subtitle}
                      </p>

                      {/* Author & Date Meta Bar */}
                      <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 pt-2 text-xs font-semibold text-[#e8e3ce]/75">
                        <span className="inline-flex items-center gap-1.5">
                          <User weight="fill" className="h-4 w-4 text-[#ed0000]" aria-hidden="true" />
                          <span>
                            Por <strong className="text-[#e8e3ce]">{article.author}</strong>
                          </span>
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <CalendarBlank weight="fill" className="h-4 w-4 text-[#f9a62a]" aria-hidden="true" />
                          <time>{article.date}</time>
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-[#e8e3ce]/60">
                          <Clock weight="fill" className="h-4 w-4 text-[#f9a62a]" aria-hidden="true" />
                          <span>{article.readTime}</span>
                        </span>
                      </div>
                    </header>

                    {/* Opening Hero Artwork (if configured) */}
                    {article.coverMedia && (
                      <ArticleMediaBlock
                        media={article.coverMedia}
                        onOpenLightbox={setMediaLightbox}
                        wide
                      />
                    )}

                    {/* Lead Introduction */}
                    <div className="mt-9 max-w-[72ch] space-y-5 text-base leading-[1.85] text-[#e8e3ce]/85 sm:text-[17px]">
                      {article.intro.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    {/* Interactive Pure HTML Family Tree */}
                    {article.hasFamilyTree && (
                      <div className="my-12 sm:my-14">
                        <PaganFamilyTree />
                      </div>
                    )}

                    {/* Detailed Lore Sections */}
                    <div className="mt-14 space-y-14 sm:space-y-16">
                      {article.sections.map((section, sIdx) => {
                        const splitIdx = section.media
                          ? Math.min(
                              section.media.afterParagraph ?? 0,
                              Math.max(section.paragraphs.length - 1, 0),
                            )
                          : section.paragraphs.length;
                        const beforeMediaParagraphs = section.media
                          ? section.paragraphs.slice(0, splitIdx + 1)
                          : section.paragraphs;
                        const afterMediaParagraphs = section.media
                          ? section.paragraphs.slice(splitIdx + 1)
                          : [];

                        return (
                          <ScrollReveal key={sIdx} direction="up" once>
                            <section
                              className={cn(
                                "space-y-6",
                                sIdx > 0 && "border-t border-[#e8e3ce]/10 pt-12 sm:pt-14",
                              )}
                            >
                              <h3 className="font-display-fc flex items-center gap-3 text-3xl leading-none text-[#e8e3ce] sm:text-4xl">
                                <span
                                  className="h-7 w-2 -skew-x-12 bg-[#ed0000]"
                                  aria-hidden="true"
                                />
                                <span>{section.heading}</span>
                              </h3>

                              <div className="max-w-[72ch] space-y-5 text-base leading-[1.85] text-[#e8e3ce]/85 sm:text-[17px]">
                                {beforeMediaParagraphs.map((p, pIdx) => (
                                  <p key={pIdx}>{p}</p>
                                ))}
                              </div>

                              {section.media && (
                                <ArticleMediaBlock
                                  media={section.media}
                                  onOpenLightbox={setMediaLightbox}
                                />
                              )}

                              {afterMediaParagraphs.length > 0 && (
                                <div className="max-w-[72ch] space-y-5 text-base leading-[1.85] text-[#e8e3ce]/85 sm:text-[17px]">
                                  {afterMediaParagraphs.map((p, pIdx) => (
                                    <p key={pIdx}>{p}</p>
                                  ))}
                                </div>
                              )}

                              {section.bullets && (
                                <div className="grid grid-cols-1 gap-4 pt-3 md:grid-cols-2">
                                  {section.bullets.map((b, bIdx) => (
                                    <div
                                      key={bIdx}
                                      className="fc-cut-sm border-l-4 border-[#f9a62a] bg-[#141414] p-5 shadow"
                                    >
                                      <strong className="font-display-fc block text-xl tracking-wide text-[#f9a62a]">
                                        {b.title}
                                      </strong>
                                      <p className="mt-2 text-sm leading-[1.75] text-[#e8e3ce]/80">
                                        {b.detail}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {section.callout && (
                                <div className="fc-cut-sm mt-2 border border-[#ed0000]/45 border-l-4 border-l-[#ed0000] bg-[#141414] p-5 sm:p-6">
                                  <span className="inline-block bg-[#ed0000] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-white">
                                    {section.callout.label}
                                  </span>
                                  <p className="mt-3 text-sm leading-[1.8] text-[#e8e3ce]/85 sm:text-base">
                                    {section.callout.text}
                                  </p>
                                </div>
                              )}
                            </section>
                          </ScrollReveal>
                        );
                      })}
                    </div>

                    {/* Mandatory Sources & Where to Find in Game */}
                    <section
                      aria-labelledby={`sources-${article.id}`}
                      className="mt-16 border-t-2 border-[#f9a62a]/25 pt-10"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <BookBookmark weight="fill" className="h-6 w-6 text-[#f9a62a]" aria-hidden="true" />
                          <h3
                            id={`sources-${article.id}`}
                            className="font-display-fc text-3xl text-[#e8e3ce] sm:text-4xl"
                          >
                            Fontes &amp; <span className="text-[#f9a62a]">Onde Encontrar</span>
                          </h3>
                        </div>
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#e8e3ce]/55">
                          {article.sources.length} fontes oficiais verificadas
                        </span>
                      </div>

                      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
                        {article.sources.map((src, srcIdx) => {
                          const meta = sourceTypeMeta[src.type];
                          return (
                            <div
                              key={srcIdx}
                              className="fc-cut-sm flex flex-col justify-between gap-3.5 border border-[#e8e3ce]/12 bg-[#141414] p-5 shadow"
                            >
                              <div className="space-y-2.5">
                                <span
                                  style={{ backgroundColor: meta.bg, color: meta.text }}
                                  className="inline-block px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest"
                                >
                                  {meta.label}
                                </span>

                                <h4 className="font-display-fc text-2xl leading-tight text-[#e8e3ce]">
                                  {src.title}
                                </h4>

                                <p className="text-xs leading-relaxed text-[#e8e3ce]/75 sm:text-sm">
                                  {src.summary}
                                </p>

                                <div className="border-l-2 border-[#f9a62a] bg-[#1c1c1c] p-3 text-xs leading-relaxed text-[#e8e3ce]/85">
                                  <strong className="block text-[10px] font-extrabold uppercase tracking-wider text-[#f9a62a]">
                                    Onde encontrar
                                  </strong>
                                  <span>{src.whereToFind}</span>
                                </div>
                              </div>

                              {src.internalHref && (
                                <Link
                                  href={src.internalHref}
                                  className="inline-flex items-center gap-1.5 self-start font-display-fc text-lg tracking-wider text-[#f9a62a] transition-transform hover:translate-x-1 hover:text-[#ed0000]"
                                >
                                  <span>{src.internalLabel ?? "Abrir no portal"}</span>
                                  <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
                                </Link>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </section>

                    {/* Related Game Pages Shortcuts */}
                    {linkedGames.length > 0 && (
                      <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-[#e8e3ce]/10 pt-8">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#e8e3ce]/55">
                          Dossiês relacionados:
                        </span>
                        {linkedGames.map((g) => (
                          <Link
                            key={g.uid}
                            href={`/game/${g.uid}`}
                            className="fc-cut-sm inline-flex items-center gap-1.5 border border-[#f9a62a]/40 bg-[#141414] px-3 py-1.5 font-display-fc text-base tracking-wider text-[#f9a62a] transition-colors hover:bg-[#f9a62a] hover:text-[#141414]"
                          >
                            <span>
                              {g.title} ({g.year})
                            </span>
                            <ArrowRight weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Article Media Lightbox */}
      <Dialog.Root open={mediaLightbox !== null} onOpenChange={(o) => !o && setMediaLightbox(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md" />
          <Dialog.Content className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 focus:outline-none">
            <Dialog.Title className="sr-only">
              {mediaLightbox?.alt ?? "Visualização ampliada de imagem do artigo"}
            </Dialog.Title>

            {mediaLightbox?.src && (
              <div className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center">
                <button
                  type="button"
                  onClick={() => setMediaLightbox(null)}
                  aria-label="Fechar visualização ampliada"
                  className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e8e3ce]/25 bg-[#1c1c1c] text-[#e8e3ce] transition-colors hover:border-[#f9a62a] hover:text-[#f9a62a]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>

                <SmartPicture
                  src={mediaLightbox.src}
                  alt={mediaLightbox.alt}
                  loading="eager"
                  className="max-h-[75vh] w-auto"
                  imgClassName="max-h-[75vh] w-auto rounded-xl border border-[#e8e3ce]/20 object-contain shadow-2xl"
                />

                <p className="mt-4 max-w-2xl text-center text-sm leading-relaxed text-[#e8e3ce]/85">
                  {mediaLightbox.caption}
                </p>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </main>
  );
}
