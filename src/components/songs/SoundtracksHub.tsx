"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  MusicNotes,
  ArrowUpRight,
  Disc,
  Radio,
  FilmStrip,
  MapTrifold,
  PuzzlePiece,
  Sparkle,
  ArrowRight,
  VinylRecord,
  CaretLeft,
  CaretRight,
} from "@phosphor-icons/react";
import { games } from "@/data/games";
import { songs } from "@/data/songs";
import type { PlaylistType } from "@/types/game";
import SmartPicture from "@/components/SmartPicture";
import ScrollReveal from "@/components/motion/ScrollReveal";
import YellowChaosHighlight from "@/components/motion/YellowChaosHighlight";
import {
  AmazonMusicIcon,
  AppleMusicIcon,
  DeezerIcon,
  SpotifyIcon,
  TidalIcon,
  YouTubeIcon,
} from "@/components/BrandIcons";
import { cn } from "@/lib/utils";

const playlistTypeMeta: Record<
  PlaylistType,
  {
    label: string;
    badgeBg: string;
    badgeText: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  ost: {
    label: "Trilha Oficial",
    badgeBg: "#f9a62a",
    badgeText: "#141414",
    icon: Disc,
  },
  radio: {
    label: "Rádio & Licenciadas",
    badgeBg: "#ed0000",
    badgeText: "#ffffff",
    icon: Radio,
  },
  region: {
    label: "Região do Mapa",
    badgeBg: "#e8e3ce",
    badgeText: "#141414",
    icon: MapTrifold,
  },
  dlc: {
    label: "Expansão / DLC",
    badgeBg: "#ed0000",
    badgeText: "#ffffff",
    icon: PuzzlePiece,
  },
  single: {
    label: "Faixa em Destaque",
    badgeBg: "#f9a62a",
    badgeText: "#141414",
    icon: Sparkle,
  },
  film: {
    label: "Curta / Filme",
    badgeBg: "#e8e3ce",
    badgeText: "#141414",
    icon: FilmStrip,
  },
};

export default function SoundtracksHub({ initialSlug }: { initialSlug?: string }) {
  const gamesWithSongs = useMemo(
    () => games.filter((g) => g.hasSongs && !g.songsGameId),
    [],
  );

  const defaultUid = useMemo(() => {
    if (initialSlug && gamesWithSongs.some((g) => g.uid === initialSlug)) {
      return initialSlug;
    }
    return gamesWithSongs[gamesWithSongs.length - 1]?.uid ?? "farcry-6";
  }, [initialSlug, gamesWithSongs]);

  const [selectedUid, setSelectedUid] = useState<string>(defaultUid);
  const [titleHovered, setTitleHovered] = useState(false);
  const [sweepOrigin, setSweepOrigin] = useState<"left center" | "right center">("left center");
  const touchStartX = useRef<number | null>(null);

  const handleTitleEnter = () => {
    setSweepOrigin(Math.random() < 0.5 ? "left center" : "right center");
    setTitleHovered(true);
  };

  const totalGames = gamesWithSongs.length;
  const activeIndex = Math.max(
    0,
    gamesWithSongs.findIndex((g) => g.uid === selectedUid),
  );
  const activeGame = gamesWithSongs[activeIndex] ?? gamesWithSongs[0];

  const goPrevGame = () => {
    const prevIdx = (activeIndex - 1 + totalGames) % totalGames;
    setSelectedUid(gamesWithSongs[prevIdx].uid);
  };

  const goNextGame = () => {
    const nextIdx = (activeIndex + 1) % totalGames;
    setSelectedUid(gamesWithSongs[nextIdx].uid);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (delta > 45) goPrevGame();
    else if (delta < -45) goNextGame();
  };

  const activePlaylists = useMemo(
    () => songs.filter((s) => s.gameId === activeGame.uid),
    [activeGame.uid],
  );

  return (
    <main
      style={
        {
          "--game-accent": activeGame.theme.accent,
          "--game-accent-secondary": activeGame.theme.secondary,
          "--game-glow": activeGame.theme.glow,
        } as React.CSSProperties
      }
      className="min-h-screen overflow-x-hidden bg-[#141414]"
    >
      {/* Chaotic Atmospheric Hero */}
      <section className="relative overflow-hidden bg-[#141414]">
        <div className="absolute inset-0">
          <SmartPicture
            src={`/images/assets/landscapes/bg-${activeGame.cover}.jpg`}
            alt={`Fundo de ${activeGame.title}`}
            loading="eager"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover opacity-45 transition-all duration-700"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg, rgba(20,20,20,0.95) 0%, rgba(20,20,20,0.78) 55%, rgba(237,0,0,0.22) 100%), linear-gradient(180deg, rgba(20,20,20,0.45) 0%, rgba(20,20,20,0.25) 45%, #141414 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 22% 40%, var(--game-glow) 0%, transparent 65%)",
            }}
            aria-hidden="true"
          />
        </div>

        {/* Giant Oversized Watermark */}
        <div
          className="pointer-events-none absolute -right-4 top-6 select-none font-display-fc text-[10rem] leading-none text-[#f9a62a]/[0.05] sm:text-[17rem]"
          aria-hidden="true"
        >
          OST • {activeGame.year}
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
          <div className="max-w-3xl space-y-4">
            {/* Tilted Raw Stamp */}
            <div className="inline-flex -rotate-1 items-center gap-2 bg-[#f9a62a] px-3 py-0.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#141414] shadow-[3px_3px_0_0_#ed0000]">
              <MusicNotes weight="fill" className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Acervo Musical • {songs.length} Playlists Oficiais</span>
            </div>

            <h1
              onMouseEnter={handleTitleEnter}
              onMouseLeave={() => setTitleHovered(false)}
              className="font-display-fc text-5xl leading-[0.92] text-[#e8e3ce] drop-shadow-[0_8px_24px_rgba(0,0,0,0.85)] sm:text-7xl lg:text-8xl cursor-default"
            >
              TRILHAS SONORAS{" "}
              <YellowChaosHighlight active={titleHovered} origin={sweepOrigin}>
                OFICIAIS
              </YellowChaosHighlight>
            </h1>

            <p className="max-w-2xl border-l-4 border-[#ed0000] pl-4 text-sm font-medium leading-relaxed text-[#e8e3ce]/85 sm:text-base">
              Do rock rebelde de Yara aos hinos sinistros de Hope County e o synthwave de Blood
              Dragon. Escolha um capítulo abaixo para ouvir as trilhas, rádios e álbuns de DLCs no
              Spotify, YouTube Music, Deezer, Amazon Music, Tidal e Apple Music.
            </p>
          </div>

          {/* Mobile: Animated Infinite Centered Carousel with Side Arrows & Swipe */}
          <div
            className="relative mt-7 sm:hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="tablist"
            aria-label="Selecionar jogo para ver trilhas sonoras"
          >
            <div className="relative flex h-[295px] items-center justify-center overflow-hidden py-4">
              {gamesWithSongs.map((game, idx) => {
                let offset = idx - activeIndex;
                if (offset > totalGames / 2) offset -= totalGames;
                if (offset < -totalGames / 2) offset += totalGames;

                const isCenter = offset === 0;
                const isSide = Math.abs(offset) === 1;
                const isHidden = Math.abs(offset) >= 2;
                const sign = offset < 0 ? -1 : 1;

                const tx = isCenter ? 0 : isSide ? sign * 78 : sign * 140;
                const scale = isCenter ? 1 : isSide ? 0.82 : 0.7;
                const rot = isCenter ? 0 : isSide ? sign * 3.5 : sign * 6;
                const opacity = isCenter ? 1 : isSide ? 0.45 : 0;
                const zIndex = isCenter ? 20 : isSide ? 10 : 0;
                const count = songs.filter((s) => s.gameId === game.uid).length;

                return (
                  <button
                    key={game.uid}
                    type="button"
                    role="tab"
                    aria-selected={isCenter}
                    onClick={() => setSelectedUid(game.uid)}
                    style={{
                      transform: `translate3d(${tx}%, 0, 0) scale(${scale}) rotate(${rot}deg)`,
                      opacity,
                      zIndex,
                      transition:
                        "transform 440ms cubic-bezier(0.22, 1, 0.36, 1), opacity 340ms ease",
                      pointerEvents: isHidden ? "none" : "auto",
                    }}
                    className={cn(
                      "fc-cut-sm absolute flex w-[46vw] max-w-[175px] flex-col overflow-hidden border-2 text-left will-change-transform",
                      isCenter
                        ? "border-[#f9a62a] bg-[#1c1c1c] shadow-[4px_4px_0_0_#ed0000]"
                        : "border-[#e8e3ce]/20 bg-[#181818]/90",
                    )}
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">
                      <SmartPicture
                        src={`/images/covers/small/cover-${game.cover}.jpg`}
                        alt={game.title}
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover"
                      />
                      <img
                        src="/images/assets/cover-overlay.png"
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-multiply"
                      />
                      <span
                        className={cn(
                          "absolute -right-0.5 top-1.5 rotate-3 px-1.5 py-0.5 font-display-fc text-sm leading-none tracking-wider shadow",
                          isCenter
                            ? "bg-[#ed0000] text-white"
                            : "bg-[#141414]/90 text-[#f9a62a]",
                        )}
                      >
                        {count}
                      </span>
                    </div>
                    <div className="border-t border-[#e8e3ce]/10 p-2">
                      <span
                        className={cn(
                          "line-clamp-1 font-display-fc text-base leading-none tracking-wide",
                          isCenter ? "text-[#f9a62a]" : "text-[#e8e3ce]",
                        )}
                      >
                        {game.title.replace("Far Cry ", "FC ")}
                      </span>
                      <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-wider text-[#e8e3ce]/55">
                        {game.year}
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Left Arrow */}
              <button
                type="button"
                onClick={goPrevGame}
                aria-label="Jogo anterior"
                className="fc-cut-sm absolute left-0 top-1/2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#f9a62a]/80 bg-[#141414]/90 text-[#f9a62a] shadow-[3px_3px_0_0_#ed0000] backdrop-blur-sm transition-all active:scale-95 hover:bg-[#f9a62a] hover:text-[#141414]"
              >
                <CaretLeft weight="bold" className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Right Arrow */}
              <button
                type="button"
                onClick={goNextGame}
                aria-label="Próximo jogo"
                className="fc-cut-sm absolute right-0 top-1/2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#f9a62a]/80 bg-[#141414]/90 text-[#f9a62a] shadow-[3px_3px_0_0_#ed0000] backdrop-blur-sm transition-all active:scale-95 hover:bg-[#f9a62a] hover:text-[#141414]"
              >
                <CaretRight weight="bold" className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Pagination Indicators */}
            <div className="mt-1 flex items-center justify-center gap-2">
              {gamesWithSongs.map((g, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={g.uid}
                    type="button"
                    onClick={() => setSelectedUid(g.uid)}
                    aria-label={`Selecionar ${g.title}`}
                    className={`h-2 transition-all ${
                      active ? "w-7 bg-[#f9a62a]" : "w-2 bg-[#e8e3ce]/25 hover:bg-[#e8e3ce]/55"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Tablet & Desktop: Chaotic Visual Game Selector Grid */}
          <div
            className="mt-10 hidden grid-cols-4 gap-3 pb-2 pt-2 sm:grid lg:grid-cols-8"
            role="tablist"
            aria-label="Selecionar jogo para ver trilhas sonoras"
          >
            {gamesWithSongs.map((game, idx) => {
              const isSelected = game.uid === activeGame.uid;
              const count = songs.filter((s) => s.gameId === game.uid).length;
              return (
                <button
                  key={game.uid}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedUid(game.uid)}
                  style={
                    {
                      "--tab-accent": game.theme.accent,
                    } as React.CSSProperties
                  }
                  className={cn(
                    "fc-cut-sm group relative flex w-[112px] shrink-0 snap-start flex-col overflow-hidden border-2 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a62a] sm:w-auto",
                    isSelected
                      ? "-translate-y-1 border-[#f9a62a] bg-[#1c1c1c] shadow-[4px_4px_0_0_#ed0000]"
                      : cn(
                          "border-[#e8e3ce]/15 bg-[#181818]/90 opacity-75 hover:-translate-y-0.5 hover:rotate-0 hover:border-[#f9a62a]/60 hover:opacity-100",
                          idx % 2 === 0 ? "sm:-rotate-[0.8deg]" : "sm:rotate-[0.8deg]",
                        ),
                  )}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">
                    <SmartPicture
                      src={`/images/covers/small/cover-${game.cover}.jpg`}
                      alt={game.title}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <img
                      src="/images/assets/cover-overlay.png"
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-multiply"
                    />
                    {/* Tilted Playlist Count Stamp */}
                    <span
                      className={cn(
                        "absolute -right-0.5 top-1.5 rotate-3 px-1.5 py-0.5 font-display-fc text-sm leading-none tracking-wider shadow",
                        isSelected
                          ? "bg-[#ed0000] text-white"
                          : "bg-[#141414]/90 text-[#f9a62a]",
                      )}
                    >
                      {count}
                    </span>
                  </div>
                  <div className="border-t border-[#e8e3ce]/10 p-2">
                    <span
                      className={cn(
                        "line-clamp-1 font-display-fc text-base leading-none tracking-wide transition-colors",
                        isSelected
                          ? "text-[#f9a62a]"
                          : "text-[#e8e3ce] group-hover:text-[#f9a62a]",
                      )}
                    >
                      {game.title.replace("Far Cry ", "FC ")}
                    </span>
                    <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-wider text-[#e8e3ce]/55">
                      {game.year}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ripped Black Grunge Divider */}
        <div className="ripped-black-top relative z-20 -mb-px" aria-hidden="true" />
      </section>

      {/* Active Game Playlists Grid — Chaotic Slash + Grain Background */}
      <section className="relative bg-[#141414] pb-20 pt-10 fc-slash-bg sm:pb-24 sm:pt-14">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Active Game Header Bar */}
          <div className="mb-8 flex flex-col justify-between gap-4 border-b-2 border-[#f9a62a]/30 pb-6 sm:mb-10 sm:flex-row sm:items-end">
            <div className="space-y-2.5">
              <img
                src={`/images/logos/logo-${activeGame.cover}.png`}
                alt={activeGame.title}
                className="max-h-12 w-auto object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)] sm:max-h-16"
              />
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex -rotate-1 items-center gap-1.5 bg-[#ed0000] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-widest text-white">
                  <VinylRecord weight="fill" className="h-3.5 w-3.5" aria-hidden="true" />
                  {activePlaylists.length}{" "}
                  {activePlaylists.length === 1
                    ? "álbum disponível"
                    : "álbuns & playlists"}
                </span>
              </div>
            </div>

            <Link
              href={`/game/${activeGame.uid}`}
              className="fc-cut-sm inline-flex min-h-[38px] items-center gap-2 self-start border border-[#f9a62a]/60 bg-[#1c1c1c] px-4 py-2 font-display-fc text-lg tracking-wider text-[#f9a62a] shadow-[3px_3px_0_0_#ed0000] transition-all hover:-translate-y-0.5 hover:bg-[#f9a62a] hover:text-[#141414] sm:min-h-[42px] sm:self-auto sm:text-xl"
            >
              <span>Dossiê de {activeGame.title}</span>
              <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Playlists Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {activePlaylists.map((playlist, idx) => {
              const typeMeta = playlistTypeMeta[playlist.type];
              const TypeIcon = typeMeta.icon;
              const numLabel = String(idx + 1).padStart(2, "0");

              return (
                <ScrollReveal key={playlist.id} direction="up" once>
                  <article
                    style={{ borderLeftColor: "var(--game-accent)" }}
                    className={cn(
                      "fc-cut group relative flex h-full flex-col justify-between overflow-hidden border border-[#e8e3ce]/12 border-l-4 bg-[#1c1c1c] shadow-[0_14px_35px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-1 hover:rotate-0 hover:border-[#ed0000] hover:shadow-[0_20px_45px_rgba(237,0,0,0.2)]",
                      idx % 2 === 0 ? "sm:-rotate-[0.45deg]" : "sm:rotate-[0.45deg]",
                    )}
                  >
                    {/* Card Visual Top Strip using game's landscape */}
                    <div className="relative h-28 overflow-hidden border-b border-[#e8e3ce]/12 bg-black">
                      <SmartPicture
                        src={`/images/assets/landscapes/bg-${activeGame.cover}.jpg`}
                        alt=""
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-110"
                      />
                      <img
                        src="/images/assets/cover-overlay.png"
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-multiply"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(20,20,20,0.25) 0%, rgba(28,28,28,0.96) 100%)",
                        }}
                        aria-hidden="true"
                      />

                      {/* Giant Faded Track Index */}
                      <span
                        className="pointer-events-none absolute -top-2 right-3 select-none font-display-fc text-6xl leading-none text-[#f9a62a]/20 transition-colors group-hover:text-[#ed0000]/35"
                        aria-hidden="true"
                      >
                        {numLabel}
                      </span>

                      {/* Tilted Type Stamp */}
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                        <span
                          className="inline-flex -rotate-1 items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest shadow"
                          style={{
                            backgroundColor: typeMeta.badgeBg,
                            color: typeMeta.badgeText,
                          }}
                        >
                          <TypeIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{typeMeta.label}</span>
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                      <h2 className="font-display-fc text-2xl leading-tight tracking-wide text-[#e8e3ce] transition-colors group-hover:text-[#f9a62a] sm:text-3xl">
                        {playlist.gamePlaylist}
                      </h2>

                      <div className="grid grid-cols-2 gap-2">
                        {playlist.spotify && (
                          <a
                            href={playlist.spotify}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fc-cut-sm inline-flex min-h-[38px] items-center justify-between gap-1.5 border border-[#e8e3ce]/15 bg-[#141414] px-3 py-1.5 text-xs font-bold text-[#e8e3ce] transition-all hover:-translate-y-0.5 hover:border-[#1db954] hover:bg-[#1db954]/15 sm:min-h-[42px]"
                          >
                            <span className="flex items-center gap-1.5 truncate">
                              <SpotifyIcon className="h-4 w-4 shrink-0 text-[#1db954]" />
                              <span className="truncate">Spotify</span>
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#e8e3ce]/45" aria-hidden="true" />
                          </a>
                        )}

                        {playlist.deezer && (
                          <a
                            href={playlist.deezer}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fc-cut-sm inline-flex min-h-[38px] items-center justify-between gap-1.5 border border-[#e8e3ce]/15 bg-[#141414] px-3 py-1.5 text-xs font-bold text-[#e8e3ce] transition-all hover:-translate-y-0.5 hover:border-[#a238ff] hover:bg-[#a238ff]/15 sm:min-h-[42px]"
                          >
                            <span className="flex items-center gap-1.5 truncate">
                              <DeezerIcon className="h-4 w-4 shrink-0 text-[#a238ff]" />
                              <span className="truncate">Deezer</span>
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#e8e3ce]/45" aria-hidden="true" />
                          </a>
                        )}

                        {playlist.youtube && (
                          <a
                            href={playlist.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fc-cut-sm inline-flex min-h-[38px] items-center justify-between gap-1.5 border border-[#e8e3ce]/15 bg-[#141414] px-3 py-1.5 text-xs font-bold text-[#e8e3ce] transition-all hover:-translate-y-0.5 hover:border-[#ff2b2b] hover:bg-[#ff2b2b]/15 sm:min-h-[42px]"
                          >
                            <span className="flex items-center gap-1.5 truncate">
                              <YouTubeIcon className="h-4 w-4 shrink-0 text-[#ff2b2b]" />
                              <span className="truncate">YT Music</span>
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#e8e3ce]/45" aria-hidden="true" />
                          </a>
                        )}

                        {playlist.amazonMusic && (
                          <a
                            href={playlist.amazonMusic}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fc-cut-sm inline-flex min-h-[38px] items-center justify-between gap-1.5 border border-[#e8e3ce]/15 bg-[#141414] px-3 py-1.5 text-xs font-bold text-[#e8e3ce] transition-all hover:-translate-y-0.5 hover:border-[#25d1da] hover:bg-[#25d1da]/15 sm:min-h-[42px]"
                          >
                            <span className="flex items-center gap-1.5 truncate">
                              <AmazonMusicIcon className="h-4 w-4 shrink-0 text-[#25d1da]" />
                              <span className="truncate">Amazon</span>
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#e8e3ce]/45" aria-hidden="true" />
                          </a>
                        )}

                        {playlist.tidal && (
                          <a
                            href={playlist.tidal}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fc-cut-sm inline-flex min-h-[38px] items-center justify-between gap-1.5 border border-[#e8e3ce]/15 bg-[#141414] px-3 py-1.5 text-xs font-bold text-[#e8e3ce] transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white/15 sm:min-h-[42px]"
                          >
                            <span className="flex items-center gap-1.5 truncate">
                              <TidalIcon className="h-4 w-4 shrink-0 text-white" />
                              <span className="truncate">Tidal</span>
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#e8e3ce]/45" aria-hidden="true" />
                          </a>
                        )}

                        {playlist.appleMusic && (
                          <a
                            href={playlist.appleMusic}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fc-cut-sm inline-flex min-h-[38px] items-center justify-between gap-1.5 border border-[#e8e3ce]/15 bg-[#141414] px-3 py-1.5 text-xs font-bold text-[#e8e3ce] transition-all hover:-translate-y-0.5 hover:border-[#fa243c] hover:bg-[#fa243c]/15 sm:min-h-[42px]"
                          >
                            <span className="flex items-center gap-1.5 truncate">
                              <AppleMusicIcon className="h-4 w-4 shrink-0 text-[#fa243c]" />
                              <span className="truncate">Apple Music</span>
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#e8e3ce]/45" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
