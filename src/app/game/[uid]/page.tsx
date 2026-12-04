import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CalendarBlank,
  MusicNotes,
  Play,
  ShoppingBag,
  Star,
  Cpu,
  MapPin,
  User,
  Skull,
  Buildings,
  BookOpenText,
  PuzzlePiece,
} from "@phosphor-icons/react/dist/ssr";
import { games, getAdjacentGames, getGameByUid } from "@/data/games";
import { charactersByGame } from "@/data/characters";
import { curatedScreenshotsByCover } from "@/data/screenshots";
import { getSongsByGameId } from "@/data/songs";
import { getBooksByGameUid, bookCategoryMeta } from "@/data/books";
import { getDlcsByGameUid } from "@/data/dlcs";
import SmartPicture from "@/components/SmartPicture";
import StoreSection from "@/components/game/StoreSection";
import SpoilerSection from "@/components/game/SpoilerSection";
import ScreenshotGallery from "@/components/game/ScreenshotGallery";
import GameVideoPlayer from "@/components/game/GameVideoPlayer";
import CharacterSection from "@/components/game/CharacterSection";
import GameDlcsSection from "@/components/game/GameDlcsSection";
import ParallaxLayer from "@/components/motion/ParallaxSection";
import ScrollReveal from "@/components/motion/ScrollReveal";

export function generateStaticParams() {
  return games.map((g) => ({ uid: g.uid }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ uid: string }>;
}): Promise<Metadata> {
  const { uid } = await params;
  const game = getGameByUid(uid);
  if (!game) return { title: "Jogo não encontrado" };
  return {
    title: `${game.title} (${game.year})`,
    description: game.description,
    openGraph: {
      title: `${game.title} — Far Cry Brasil`,
      description: game.description,
      images: [`/images/assets/landscapes/bg-${game.cover}.jpg`],
    },
  };
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ uid: string }>;
}) {
  const { uid } = await params;
  const game = getGameByUid(uid);
  if (!game) notFound();

  const { prev, next } = getAdjacentGames(uid);
  const songsTargetId = game.songsGameId ?? game.uid;
  const gameSongs = game.hasSongs ? getSongsByGameId(songsTargetId) : [];
  const gameCharacters = charactersByGame[game.uid] ?? [];
  const gameScreenshots = curatedScreenshotsByCover[game.cover] ?? game.screenshots;
  const gameBooks = getBooksByGameUid(game.uid);
  const gameDlcs = getDlcsByGameUid(game.uid);

  return (
    <main
      style={
        {
          "--game-accent": game.theme.accent,
          "--game-accent-secondary": game.theme.secondary,
          "--game-glow": game.theme.glow,
        } as React.CSSProperties
      }
      className="min-h-screen overflow-x-hidden bg-[#141414]"
    >
      {/* Full-Bleed Parallax Hero */}
      <section className="relative overflow-hidden bg-[#141414]">
        <ParallaxLayer speed={0.3} className="pointer-events-none absolute inset-0">
          <SmartPicture
            src={`/images/assets/landscapes/bg-${game.cover}.jpg`}
            alt={`Paisagem de ${game.title}`}
            loading="eager"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
        </ParallaxLayer>

        {/* Cinematic Dark + Fiery Scrim */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(105deg, rgba(20,20,20,0.92) 0%, rgba(20,20,20,0.72) 55%, rgba(20,20,20,0.4) 100%), linear-gradient(180deg, rgba(20,20,20,0.45) 0%, rgba(20,20,20,0.18) 45%, #141414 100%)",
          }}
          aria-hidden="true"
        />

        {/* Subtle Per-Game Atmospheric Glow */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "radial-gradient(ellipse at 20% 45%, var(--game-glow) 0%, transparent 65%)",
          }}
          aria-hidden="true"
        />

        {/* Giant Faded Year Watermark */}
        <div
          className="pointer-events-none absolute -right-4 bottom-2 z-10 select-none font-display-fc text-[11rem] leading-none opacity-15 sm:text-[17rem]"
          style={{ color: "var(--game-accent)" }}
          aria-hidden="true"
        >
          {game.year}
        </div>

        <div className="relative z-20 mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8">
          {/* Back Breadcrumb */}
          <Link
            href="/#timeline"
            className="fc-cut-sm inline-flex min-h-[38px] items-center gap-2 border border-[#e8e3ce]/20 bg-[#1c1c1c]/85 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#e8e3ce] backdrop-blur-sm transition-colors hover:border-[var(--game-accent)] hover:text-[var(--game-accent)]"
          >
            <ArrowLeft weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voltar para Linha do Tempo</span>
          </Link>

          <div className="mt-8 flex flex-col gap-6 sm:mt-10 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-5 sm:space-y-6">
              {/* Official Game Logo */}
              <img
                src={`/images/logos/logo-${game.cover}.png`}
                alt={game.title}
                className="max-h-20 w-auto max-w-full object-contain drop-shadow-[0_10px_28px_rgba(0,0,0,0.92)] sm:max-h-36"
              />

              <h1 className="sr-only">{game.title}</h1>

              {/* Tilted Raw Metadata Stamps */}
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-extrabold uppercase tracking-wider">
                <span
                  className="inline-flex -rotate-1 items-center gap-1.5 px-3 py-1 text-white shadow"
                  style={{ backgroundColor: "var(--game-accent-secondary)" }}
                >
                  <CalendarBlank weight="fill" className="h-3.5 w-3.5" aria-hidden="true" />
                  {game.release}
                </span>

                {game.specs.metacritic && (
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 text-[#141414]"
                    style={{ backgroundColor: "var(--game-accent)" }}
                  >
                    <Star weight="fill" className="h-3.5 w-3.5" aria-hidden="true" />
                    Metacritic: {game.specs.metacritic}
                  </span>
                )}

                {game.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="border border-[#e8e3ce]/25 bg-[#1c1c1c]/80 px-3 py-1 text-[#e8e3ce] backdrop-blur-sm"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>

            {/* Angled Tactical Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {game.availability.stores.length > 0 && (
                <a
                  href="#onde-comprar"
                  style={{ backgroundColor: "var(--game-accent)" }}
                  className="fc-cut inline-flex min-h-[38px] items-center justify-center gap-2 px-4 py-1.5 font-display-fc text-lg tracking-wider text-[#141414] shadow-xl transition-transform hover:-translate-y-0.5 hover:brightness-110 sm:min-h-[48px] sm:gap-2.5 sm:px-6 sm:py-3 sm:text-2xl"
                >
                  <ShoppingBag weight="fill" className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  <span>Onde Comprar</span>
                </a>
              )}

              {game.trailer && (
                <a
                  href="#trailer"
                  style={{ borderColor: "var(--game-accent-secondary)" }}
                  className="fc-cut inline-flex min-h-[38px] items-center justify-center gap-2 border-2 bg-[#1c1c1c]/85 px-3.5 py-1.5 font-display-fc text-lg tracking-wider text-[#e8e3ce] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-[var(--game-accent-secondary)] hover:text-white sm:min-h-[48px] sm:gap-2.5 sm:px-5 sm:py-3 sm:text-2xl"
                >
                  <Play
                    weight="fill"
                    className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                    style={{ color: "var(--game-accent)" }}
                    aria-hidden="true"
                  />
                  <span>Trailer</span>
                </a>
              )}

              {gameSongs.length > 0 && (
                <Link
                  href={`/musicas/${songsTargetId}`}
                  style={{
                    borderColor: "var(--game-accent)",
                    color: "var(--game-accent)",
                  }}
                  className="fc-cut inline-flex min-h-[38px] items-center justify-center gap-2 border-2 bg-[#1c1c1c]/85 px-3.5 py-1.5 font-display-fc text-lg tracking-wider backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-[var(--game-accent)] hover:!text-[#141414] sm:min-h-[48px] sm:gap-2.5 sm:px-5 sm:py-3 sm:text-2xl"
                >
                  <MusicNotes weight="fill" className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  <span>Trilha Sonora</span>
                </Link>
              )}

              {gameDlcs.length > 0 && (
                <a
                  href="#dlcs"
                  className="fc-cut inline-flex min-h-[38px] items-center justify-center gap-2 border-2 border-[#e8e3ce]/30 bg-[#1c1c1c]/85 px-3.5 py-1.5 font-display-fc text-lg tracking-wider text-[#e8e3ce] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#ed0000] hover:bg-[#ed0000] hover:text-white sm:min-h-[48px] sm:gap-2.5 sm:px-5 sm:py-3 sm:text-2xl"
                >
                  <PuzzlePiece weight="fill" className="h-4 w-4 text-[#f9a62a] sm:h-5 sm:w-5" aria-hidden="true" />
                  <span>DLCs ({gameDlcs.length})</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Ripped Black Bottom Edge */}
        <div className="ripped-black-top relative z-20 -mb-px" aria-hidden="true" />
      </section>

      {/* Main 2-Column Tactical Dossier Layout */}
      <div className="relative fc-grain">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Content Column */}
            <div className="space-y-14 lg:col-span-8">
              {/* Lead Synopsis */}
              <ScrollReveal direction="up">
                <p
                  className="max-w-[70ch] border-l-4 pl-5 text-lg font-medium leading-relaxed text-[#e8e3ce]/90 sm:text-xl"
                  style={{ borderLeftColor: "var(--game-accent-secondary)" }}
                >
                  {game.description}
                </p>
              </ScrollReveal>

              {/* Local Trailer Player */}
              {game.trailer && (
                <ScrollReveal direction="up">
                  <GameVideoPlayer trailer={game.trailer} title={game.title} />
                </ScrollReveal>
              )}

              {/* Destaque Especial em PNG Transparente (ex.: Máquina Arcade de Paradise Lost) */}
              {game.spotlight && (
                <ScrollReveal direction="up">
                  <section
                    aria-labelledby="spotlight-heading"
                    style={{ borderColor: "var(--game-accent)" }}
                    className="fc-cut relative overflow-hidden border-2 bg-gradient-to-br from-[#1f1f22] via-[#171719] to-[#111113] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.85)] sm:p-8"
                  >
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(circle at 75% 50%, var(--game-glow) 0%, transparent 65%)",
                      }}
                      aria-hidden="true"
                    />
                    <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                      <div className="space-y-4 md:col-span-6">
                        <span
                          style={{ backgroundColor: "var(--game-accent-secondary)" }}
                          className="inline-block -rotate-1 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white"
                        >
                          {game.spotlight.badge}
                        </span>
                        <h2
                          id="spotlight-heading"
                          className="fc-title-hover font-display-fc text-4xl leading-none text-[#e8e3ce] sm:text-5xl cursor-default"
                        >
                          <span className="fc-highlight-red">{game.spotlight.title}</span>
                        </h2>
                        <p className="text-sm leading-relaxed text-[#e8e3ce]/85 sm:text-base">
                          {game.spotlight.subtitle}
                        </p>
                      </div>

                      <div className="flex justify-center md:col-span-6">
                        <SmartPicture
                          src={game.spotlight.src}
                          alt={game.spotlight.alt}
                          loading="eager"
                          className="w-full max-w-[340px]"
                          imgClassName="h-auto w-full object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.9)] transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  </section>
                </ScrollReveal>
              )}

              {/* Structured Lore & Gameplay Sections */}
              <div className="space-y-12">
                {game.sections.map((section, idx) => (
                  <ScrollReveal
                    key={`${section.title}-${idx}`}
                    direction="up"
                    className="max-w-[70ch] space-y-4"
                  >
                    {section.isSpoiler ? (
                      <SpoilerSection section={section} />
                    ) : (
                      <>
                        <h2 className="fc-title-hover font-display-fc flex items-center gap-3 text-4xl leading-none text-[#e8e3ce] cursor-default">
                          <span
                            className="h-7 w-2 -skew-x-12"
                            style={{ backgroundColor: "var(--game-accent-secondary)" }}
                            aria-hidden="true"
                          />
                          <span className="fc-highlight-red">{section.title}</span>
                        </h2>

                        {section.paragraphs?.map((p, pIdx) => (
                          <p key={pIdx} className="text-base leading-relaxed text-[#e8e3ce]/85">
                            {p}
                          </p>
                        ))}

                        {section.list && (
                          <ul className="space-y-3 pt-1">
                            {section.list.map((item, lIdx) => (
                              <li
                                key={lIdx}
                                style={{ borderLeftColor: "var(--game-accent)" }}
                                className="fc-cut-sm border-l-4 bg-[#1c1c1c] p-4 text-sm leading-relaxed text-[#e8e3ce]/85 shadow"
                              >
                                <strong
                                  className="font-display-fc block text-xl tracking-wide"
                                  style={{ color: "var(--game-accent)" }}
                                >
                                  {item.title}
                                </strong>
                                <span className="mt-1 block">{item.content}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {section.relatedLink && (
                          <div className="pt-2">
                            <Link
                              href={section.relatedLink.href}
                              className="inline-flex items-center gap-2 font-display-fc text-xl tracking-wider text-[#f9a62a] underline decoration-[#ed0000] underline-offset-4 transition-colors hover:text-[#ed0000]"
                            >
                              <span>Confira também: {section.relatedLink.title}</span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </div>
                        )}
                      </>
                    )}
                  </ScrollReveal>
                ))}
              </div>

              {/* DLCs & Expansões com missões (sempre visível na página do jogo) */}
              {gameDlcs.length > 0 && (
                <GameDlcsSection dlcs={gameDlcs} gameTitle={game.title} />
              )}

              {/* Personagens Principais com vídeos e lore (Comics + Wiki) */}
              {gameCharacters.length > 0 && (
                <ScrollReveal direction="up">
                  <CharacterSection characters={gameCharacters} />
                </ScrollReveal>
              )}

              {/* Screenshot Gallery with Lightbox */}
              <ScrollReveal direction="up">
                <ScreenshotGallery screenshots={gameScreenshots} gameTitle={game.title} />
              </ScrollReveal>
            </div>

            {/* Right Sticky Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-24">
                {/* Capa Oficial do Jogo */}
                <ScrollReveal direction="right">
                  <div
                    style={{ borderColor: "var(--game-accent)" }}
                    className="fc-cut group relative mx-auto max-w-[300px] overflow-hidden border-2 bg-[#1c1c1c] shadow-[0_20px_50px_rgba(0,0,0,0.75)] lg:max-w-none"
                  >
                    <div className="relative aspect-[3/4] w-full">
                      <SmartPicture
                        src={`/images/covers/cover-${game.cover}.jpg`}
                        alt={`Capa oficial de ${game.title}`}
                        loading="eager"
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <img
                        src="/images/assets/cover-overlay.png"
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-multiply"
                      />
                      <span
                        style={{ backgroundColor: "var(--game-accent-secondary)" }}
                        className="absolute -left-1 top-3 -rotate-2 px-3 py-0.5 font-display-fc text-lg tracking-wider text-white shadow-lg"
                      >
                        {game.year}
                      </span>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Onde Comprar */}
                <ScrollReveal direction="right" delay={60}>
                  <StoreSection availability={game.availability} />
                </ScrollReveal>

                {/* Ficha Técnica */}
                <ScrollReveal direction="right" delay={80}>
                  <section
                    style={{ borderLeftColor: "var(--game-accent-secondary)" }}
                    className="fc-cut border-l-4 bg-[#1c1c1c] p-5 shadow-xl sm:p-6"
                  >
                    <h2 className="font-display-fc mb-4 text-3xl text-[#e8e3ce]">
                      Ficha <span style={{ color: "var(--game-accent)" }}>Técnica</span>
                    </h2>
                    <dl className="space-y-3 text-sm">
                      <div className="flex items-start gap-2.5 border-b border-[#e8e3ce]/10 pb-2.5">
                        <Buildings className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--game-accent)" }} aria-hidden="true" />
                        <div>
                          <dt className="text-[11px] font-bold uppercase tracking-wider text-[#e8e3ce]/55">
                            Desenvolvedora
                          </dt>
                          <dd className="font-semibold text-[#e8e3ce]">{game.specs.developer}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5 border-b border-[#e8e3ce]/10 pb-2.5">
                        <Cpu className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--game-accent)" }} aria-hidden="true" />
                        <div>
                          <dt className="text-[11px] font-bold uppercase tracking-wider text-[#e8e3ce]/55">
                            Motor Gráfico
                          </dt>
                          <dd className="font-semibold text-[#e8e3ce]">{game.specs.engine}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5 border-b border-[#e8e3ce]/10 pb-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--game-accent)" }} aria-hidden="true" />
                        <div>
                          <dt className="text-[11px] font-bold uppercase tracking-wider text-[#e8e3ce]/55">
                            Ambientação
                          </dt>
                          <dd className="font-semibold text-[#e8e3ce]">{game.specs.setting}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5 border-b border-[#e8e3ce]/10 pb-2.5">
                        <User className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--game-accent)" }} aria-hidden="true" />
                        <div>
                          <dt className="text-[11px] font-bold uppercase tracking-wider text-[#e8e3ce]/55">
                            Protagonista
                          </dt>
                          <dd className="font-semibold text-[#e8e3ce]">{game.specs.protagonist}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Skull className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--game-accent-secondary)" }} aria-hidden="true" />
                        <div>
                          <dt className="text-[11px] font-bold uppercase tracking-wider text-[#e8e3ce]/55">
                            Antagonista
                          </dt>
                          <dd className="font-semibold text-[#e8e3ce]">{game.specs.antagonist}</dd>
                        </div>
                      </div>
                    </dl>
                  </section>
                </ScrollReveal>

                {/* Villain 4K Spotlight (when available) */}
                {game.villainImage && (
                  <ScrollReveal direction="right" delay={140}>
                    <section
                      style={{ borderColor: "var(--game-accent)" }}
                      className="fc-cut group relative -rotate-1 overflow-hidden border-2 bg-[#1c1c1c] shadow-2xl transition-transform duration-300 hover:rotate-0"
                    >
                      <div className="relative aspect-[3/4] w-full">
                        <SmartPicture
                          src={game.villainImage}
                          alt={game.villainName ?? game.specs.antagonist}
                          className="h-full w-full"
                          imgClassName="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                          <span
                            className="inline-block px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-white"
                            style={{ backgroundColor: "var(--game-accent-secondary)" }}
                          >
                            Antagonista Principal
                          </span>
                          <p
                            className="font-display-fc mt-1.5 text-4xl leading-none"
                            style={{ color: "var(--game-accent)" }}
                          >
                            {game.villainName ?? game.specs.antagonist}
                          </p>
                        </div>
                      </div>
                    </section>
                  </ScrollReveal>
                )}

                {/* Soundtrack Direct Card */}
                {gameSongs.length > 0 && (
                  <ScrollReveal direction="right" delay={180}>
                    <section
                      style={{ borderLeftColor: "var(--game-accent)" }}
                      className="fc-cut border-l-4 bg-[#1c1c1c] p-5 shadow-xl sm:p-6"
                    >
                      <div className="flex items-center gap-2.5">
                        <MusicNotes weight="fill" className="h-5 w-5" style={{ color: "var(--game-accent)" }} aria-hidden="true" />
                        <h2 className="font-display-fc text-3xl text-[#e8e3ce]">Trilha Sonora</h2>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#e8e3ce]/75">
                        Ouça as playlists oficiais de {game.title} no Spotify, Deezer, YouTube e
                        Apple Music.
                      </p>
                      <Link
                        href={`/musicas/${songsTargetId}`}
                        style={{ backgroundColor: "var(--game-accent)" }}
                        className="fc-cut-sm mt-4 inline-flex min-h-[38px] w-full items-center justify-center gap-2 px-4 py-2 font-display-fc text-lg tracking-wider text-[#141414] transition-all hover:brightness-110 sm:min-h-[44px] sm:py-2.5 sm:text-xl"
                      >
                        <MusicNotes weight="bold" className="h-4 w-4" aria-hidden="true" />
                        <span>Ouvir Trilha Sonora</span>
                      </Link>
                    </section>
                  </ScrollReveal>
                )}

                {/* Related Books & Comics Card (anchors directly to /biblioteca#<book-id>) */}
                {gameBooks.length > 0 && (
                  <ScrollReveal direction="right" delay={210}>
                    <section
                      style={{ borderLeftColor: "var(--game-accent-secondary)" }}
                      className="fc-cut border-l-4 bg-[#1c1c1c] p-5 shadow-xl sm:p-6"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <BookOpenText
                            weight="fill"
                            className="h-5 w-5"
                            style={{ color: "var(--game-accent)" }}
                            aria-hidden="true"
                          />
                          <h2 className="font-display-fc text-3xl text-[#e8e3ce]">Na Biblioteca</h2>
                        </div>
                        <span className="text-xs font-bold text-[#e8e3ce]/55">
                          {gameBooks.length} {gameBooks.length === 1 ? "item" : "itens"}
                        </span>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        {gameBooks.map((book) => {
                          const cat = bookCategoryMeta[book.category];
                          return (
                            <Link
                              key={book.id}
                              href={`/biblioteca#${book.id}`}
                              className="fc-cut-sm group flex items-center gap-3 border border-[#e8e3ce]/10 bg-[#141414]/90 p-2.5 transition-all hover:-translate-y-0.5 hover:border-[#f9a62a]"
                            >
                              <div className="h-16 w-11 shrink-0 overflow-hidden border border-[#e8e3ce]/15 bg-[#1c1c1c]">
                                <SmartPicture
                                  src={book.cover}
                                  alt={book.title}
                                  className="h-full w-full"
                                  imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <span
                                  style={{ backgroundColor: cat.badgeBg, color: cat.badgeText }}
                                  className="inline-block px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
                                >
                                  {cat.shortLabel}
                                </span>
                                <p className="mt-1 line-clamp-1 font-display-fc text-lg leading-tight text-[#e8e3ce] group-hover:text-[#f9a62a]">
                                  {book.title}
                                </p>
                                <span className="text-[11px] text-[#e8e3ce]/55">
                                  {book.year} • {book.publisher}
                                </span>
                              </div>
                              <ArrowRight
                                weight="bold"
                                className="h-4 w-4 shrink-0 text-[#e8e3ce]/40 transition-transform group-hover:translate-x-0.5 group-hover:text-[#f9a62a]"
                                aria-hidden="true"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </section>
                  </ScrollReveal>
                )}
              </div>
            </aside>
          </div>

          {/* Bottom Prev / Next Timeline Navigation */}
          <nav
            aria-label="Navegação entre jogos da cronologia"
            className="mt-20 grid grid-cols-1 gap-5 border-t-2 border-[#f9a62a]/25 pt-10 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/game/${prev.uid}`}
                className="fc-cut group flex items-center gap-4 border-l-4 border-[#f9a62a] bg-[#1c1c1c] p-5 transition-all hover:-translate-y-0.5 hover:border-[#ed0000]"
              >
                <ArrowLeft
                  weight="bold"
                  className="h-5 w-5 shrink-0 text-[#f9a62a] transition-transform group-hover:-translate-x-1 group-hover:text-[#ed0000]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#e8e3ce]/55">
                    Capítulo Anterior ({prev.year})
                  </span>
                  <span className="font-display-fc block truncate text-3xl text-[#e8e3ce] group-hover:text-[#f9a62a]">
                    {prev.title}
                  </span>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link
                href={`/game/${next.uid}`}
                className="fc-cut group flex items-center justify-end gap-4 border-r-4 border-[#f9a62a] bg-[#1c1c1c] p-5 text-right transition-all hover:-translate-y-0.5 hover:border-[#ed0000]"
              >
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#e8e3ce]/55">
                    Próximo Capítulo ({next.year})
                  </span>
                  <span className="font-display-fc block truncate text-3xl text-[#e8e3ce] group-hover:text-[#f9a62a]">
                    {next.title}
                  </span>
                </div>
                <ArrowRight
                  weight="bold"
                  className="h-5 w-5 shrink-0 text-[#f9a62a] transition-transform group-hover:translate-x-1 group-hover:text-[#ed0000]"
                  aria-hidden="true"
                />
              </Link>
            )}
          </nav>
        </div>
      </div>
    </main>
  );
}
