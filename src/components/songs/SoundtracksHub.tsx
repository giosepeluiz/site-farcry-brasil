"use client";

import React, { useMemo, useState } from "react";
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
} from "@phosphor-icons/react";
import { games } from "@/data/games";
import { songs } from "@/data/songs";
import type { PlaylistType } from "@/types/game";
import SmartPicture from "@/components/SmartPicture";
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
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  ost: { label: "Trilha Oficial", icon: Disc },
  radio: { label: "Rádio & Licenciadas", icon: Radio },
  region: { label: "Região do Mapa", icon: MapTrifold },
  dlc: { label: "Expansão / DLC", icon: PuzzlePiece },
  single: { label: "Faixa em Destaque", icon: Sparkle },
  film: { label: "Curta / Filme", icon: FilmStrip },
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

  const handleTitleEnter = () => {
    setSweepOrigin(Math.random() < 0.5 ? "left center" : "right center");
    setTitleHovered(true);
  };

  const activeGame =
    gamesWithSongs.find((g) => g.uid === selectedUid) ?? gamesWithSongs[0];

  const activePlaylists = useMemo(
    () => songs.filter((s) => s.gameId === activeGame.uid),
    [activeGame.uid],
  );

  return (
    <main
      style={
        {
          "--game-accent": activeGame.theme.accent,
          "--game-glow": activeGame.theme.glow,
        } as React.CSSProperties
      }
      className="min-h-screen"
    >
      {/* Atmospheric Hero */}
      <section className="relative overflow-hidden border-b border-fc-cream/10">
        <div className="absolute inset-0">
          <SmartPicture
            src={`/images/assets/landscapes/bg-${activeGame.cover}.jpg`}
            alt={`Fundo de ${activeGame.title}`}
            loading="eager"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover opacity-40 transition-all duration-700"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(13,13,15,0.68) 0%, rgba(13,13,15,0.88) 65%, #0d0d0f 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 25% 40%, var(--game-glow) 0%, transparent 65%)",
            }}
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-fc-yellow/35 bg-black/55 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-fc-yellow backdrop-blur-sm">
              <MusicNotes weight="fill" className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Acervo Musical • {songs.length} Playlists Oficiais</span>
            </div>
            <h1
              onMouseEnter={handleTitleEnter}
              onMouseLeave={() => setTitleHovered(false)}
              className="font-display-fc text-5xl leading-[0.95] text-fc-cream sm:text-6xl lg:text-7xl cursor-default"
            >
              Trilhas Sonoras{" "}
              <YellowChaosHighlight active={titleHovered} origin={sweepOrigin}>
                Oficiais
              </YellowChaosHighlight>
            </h1>
            <p className="text-base leading-relaxed text-fc-cream/80">
              Escolha um capítulo da franquia abaixo para ouvir as trilhas originais, rádios do
              jogo e álbuns de DLCs diretamente no Spotify, YouTube Music, Deezer, Amazon Music,
              Tidal e Apple Music.
            </p>
          </div>

          {/* Visual Game Selector — horizontal snap carousel on mobile */}
          <div
            className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-8"
            role="tablist"
            aria-label="Selecionar jogo para ver trilhas sonoras"
          >
            {gamesWithSongs.map((game) => {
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
                    "group relative flex w-[124px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-yellow sm:w-auto",
                    isSelected
                      ? "border-[var(--tab-accent)] bg-fc-elevated ring-1 ring-[var(--tab-accent)]"
                      : "border-fc-cream/10 bg-fc-surface/80 opacity-75 hover:opacity-100 hover:border-fc-cream/30",
                  )}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">
                    <SmartPicture
                      src={`/images/covers/small/cover-${game.cover}.jpg`}
                      alt={game.title}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-1.5 top-1.5 rounded bg-black/80 px-1.5 py-0.5 text-[10px] font-bold text-fc-yellow backdrop-blur-sm">
                      {count}
                    </span>
                  </div>
                  <div className="p-2">
                    <span className="line-clamp-1 text-[11px] font-bold text-fc-cream">
                      {game.title.replace("Far Cry ", "FC ")}
                    </span>
                    <span className="block text-[10px] text-fc-muted">{game.year}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Game Playlists Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-fc-cream/10 pb-6 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <img
              src={`/images/logos/logo-${activeGame.cover}.png`}
              alt={activeGame.title}
              className="max-h-14 w-auto object-contain"
            />
            <p className="text-sm text-fc-muted">
              {activePlaylists.length}{" "}
              {activePlaylists.length === 1 ? "álbum/playlist disponível" : "álbuns e playlists disponíveis"}
            </p>
          </div>

          <Link
            href={`/game/${activeGame.uid}`}
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-fc-cream/15 bg-fc-surface px-4 py-2 text-xs font-semibold text-fc-cream transition-colors hover:border-[var(--game-accent)] hover:text-[var(--game-accent)] sm:self-auto"
          >
            <span>Ver página completa de {activeGame.title}</span>
            <ArrowRight weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {activePlaylists.map((playlist) => {
            const typeMeta = playlistTypeMeta[playlist.type];
            const TypeIcon = typeMeta.icon;

            return (
              <article
                key={playlist.id}
                className="fc-surface group flex flex-col justify-between overflow-hidden rounded-2xl transition-all duration-300 hover:border-[var(--game-accent)]"
              >
                {/* Card Visual Top Strip using game's landscape */}
                <div className="relative h-28 overflow-hidden border-b border-fc-cream/10">
                  <SmartPicture
                    src={`/images/assets/landscapes/bg-${activeGame.cover}.jpg`}
                    alt=""
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover opacity-50 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(13,13,15,0.2) 0%, rgba(17,17,20,0.96) 100%)",
                    }}
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: `${activeGame.theme.accent}24`,
                        color: activeGame.theme.accent,
                      }}
                    >
                      <TypeIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{typeMeta.label}</span>
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                  <h2 className="text-lg font-bold leading-snug text-fc-cream">
                    {playlist.gamePlaylist}
                  </h2>

                  <div className="grid grid-cols-2 gap-2">
                    {playlist.spotify && (
                      <a
                        href={playlist.spotify}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-lg border border-fc-cream/12 bg-fc-bg/75 px-3 py-2 text-xs font-semibold text-fc-cream transition-colors hover:border-[#1db954] hover:bg-[#1db954]/15"
                      >
                        <span className="flex items-center gap-2">
                          <SpotifyIcon className="h-4 w-4 text-[#1db954]" />
                          Spotify
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-fc-muted" aria-hidden="true" />
                      </a>
                    )}

                    {playlist.deezer && (
                      <a
                        href={playlist.deezer}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-lg border border-fc-cream/12 bg-fc-bg/75 px-3 py-2 text-xs font-semibold text-fc-cream transition-colors hover:border-[#a238ff] hover:bg-[#a238ff]/15"
                      >
                        <span className="flex items-center gap-2">
                          <DeezerIcon className="h-4 w-4 text-[#a238ff]" />
                          Deezer
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-fc-muted" aria-hidden="true" />
                      </a>
                    )}

                    {playlist.youtube && (
                      <a
                        href={playlist.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-lg border border-fc-cream/12 bg-fc-bg/75 px-3 py-2 text-xs font-semibold text-fc-cream transition-colors hover:border-[#ff0000] hover:bg-[#ff0000]/15"
                      >
                        <span className="flex items-center gap-2">
                          <YouTubeIcon className="h-4 w-4 text-[#ff2b2b]" />
                          YT Music
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-fc-muted" aria-hidden="true" />
                      </a>
                    )}

                    {playlist.amazonMusic && (
                      <a
                        href={playlist.amazonMusic}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-lg border border-fc-cream/12 bg-fc-bg/75 px-3 py-2 text-xs font-semibold text-fc-cream transition-colors hover:border-[#25d1da] hover:bg-[#25d1da]/15"
                      >
                        <span className="flex items-center gap-2">
                          <AmazonMusicIcon className="h-4 w-4 text-[#25d1da]" />
                          Amazon Music
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-fc-muted" aria-hidden="true" />
                      </a>
                    )}

                    {playlist.tidal && (
                      <a
                        href={playlist.tidal}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-lg border border-fc-cream/12 bg-fc-bg/75 px-3 py-2 text-xs font-semibold text-fc-cream transition-colors hover:border-white hover:bg-white/15"
                      >
                        <span className="flex items-center gap-2">
                          <TidalIcon className="h-4 w-4 text-white" />
                          Tidal
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-fc-muted" aria-hidden="true" />
                      </a>
                    )}

                    {playlist.appleMusic && (
                      <a
                        href={playlist.appleMusic}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-lg border border-fc-cream/12 bg-fc-bg/75 px-3 py-2 text-xs font-semibold text-fc-cream transition-colors hover:border-[#fa243c] hover:bg-[#fa243c]/15"
                      >
                        <span className="flex items-center gap-2">
                          <AppleMusicIcon className="h-4 w-4 text-[#fa243c]" />
                          Apple Music
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-fc-muted" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
