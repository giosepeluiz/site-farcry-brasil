"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  MusicNotes,
  Pause,
  Play,
  ArrowRight,
  Fire,
} from "@phosphor-icons/react";
import { heroGames } from "@/data/games";
import SmartPicture from "@/components/SmartPicture";
import ParallaxLayer from "@/components/motion/ParallaxSection";

export default function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(heroGames.length - 1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroGames.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeGame = heroGames[activeIndex];

  return (
    <section
      className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#141414]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Destaque da Franquia Far Cry"
    >
      {/* Parallax Dynamic Landscapes across 9 iconic games */}
      <ParallaxLayer speed={0.32} className="pointer-events-none absolute inset-0">
        {heroGames.map((game, index) => {
          const isCurrent = index === activeIndex;
          return (
            <div
              key={game.uid}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isCurrent ? "z-0 opacity-100" : "-z-10 opacity-0"
              }`}
            >
              <SmartPicture
                src={`/images/assets/landscapes/bg-${game.cover}.jpg`}
                alt={`Cenário de ${game.title}`}
                loading={isCurrent ? "eager" : "lazy"}
                className="h-full w-full"
                imgClassName={`h-full w-full object-cover transition-transform duration-[11000ms] ease-out ${
                  isCurrent ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          );
        })}
      </ParallaxLayer>

      {/* Raw Fiery Far Cry Scrim & Vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(100deg, rgba(20,20,20,0.96) 0%, rgba(20,20,20,0.78) 48%, rgba(20,20,20,0.3) 100%), linear-gradient(180deg, rgba(20,20,20,0.5) 0%, rgba(20,20,20,0.12) 45%, rgba(20,20,20,0.98) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Crimson Chaos Slash Accent */}
      <div
        className="pointer-events-none absolute -right-24 top-0 z-10 hidden h-full w-80 -skew-x-12 bg-gradient-to-b from-[#ed0000]/25 via-[#f9a62a]/10 to-transparent blur-2xl lg:block"
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-8 pt-12 sm:px-6 sm:pb-10 sm:pt-20 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 sm:space-y-6 lg:col-span-8">
            {/* Tilted Raw Stamp */}
            <div className="inline-flex -rotate-1 items-center gap-2 bg-[#ed0000] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#e8e3ce] shadow-lg shadow-[#ed0000]/30 sm:px-4 sm:text-xs fc-cut-sm">
              <Fire weight="fill" className="h-4 w-4 text-[#f9a62a]" aria-hidden="true" />
              <span>Comunidade Oficial • Far Cry Brasil</span>
            </div>

            {/* Explosive Condensed Display Headline */}
            <div className="space-y-2">
              <h1 className="fc-title-hover font-display-fc text-5xl leading-[0.88] tracking-tight text-[#e8e3ce] drop-shadow-[0_8px_28px_rgba(0,0,0,0.9)] sm:text-8xl lg:text-[7.2rem] cursor-default">
                BEM-VINDO AO{" "}
                <span className="fc-highlight-red">CAOS</span>
              </h1>
            </div>

            <p className="max-w-xl text-sm font-medium leading-relaxed text-[#e8e3ce]/85 sm:text-lg">
              Ilhas tomadas por piratas, montanhas em guerra civil, cultos fanáticos e revoluções
              armadas. Explore toda a história da franquia, ouça as trilhas oficiais e descubra onde
              jogar cada capítulo.
            </p>

            {/* Ubisoft-Style Angled CTAs */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#timeline"
                className="fc-cut inline-flex min-h-[50px] w-full items-center justify-center gap-3 bg-[#f9a62a] px-7 py-3 font-display-fc text-2xl tracking-wider text-[#1c1c1c] shadow-xl shadow-[#f9a62a]/20 transition-all hover:-translate-y-0.5 hover:bg-[#ffba4d] sm:w-auto sm:px-8"
              >
                <span>Explorar Cronologia</span>
                <ArrowDown weight="bold" className="h-5 w-5" aria-hidden="true" />
              </a>

              <Link
                href="/musicas"
                className="fc-cut inline-flex min-h-[50px] w-full items-center justify-center gap-3 border-2 border-[#ed0000] bg-[#1c1c1c]/85 px-6 py-3 font-display-fc text-2xl tracking-wider text-[#e8e3ce] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-[#ed0000] hover:text-white sm:w-auto sm:px-7"
              >
                <MusicNotes weight="fill" className="h-5 w-5 text-[#f9a62a]" aria-hidden="true" />
                <span>Trilhas Sonoras</span>
              </Link>
            </div>
          </div>

          {/* Active Featured Game Dossier Card on the Right */}
          <div className="lg:col-span-4 lg:justify-self-end">
            <Link
              href={`/game/${activeGame.uid}`}
              className="group block w-full max-w-sm border-l-4 border-[#f9a62a] bg-[#1c1c1c]/85 p-5 backdrop-blur-md transition-all hover:border-[#ed0000] hover:bg-[#1c1c1c] fc-cut"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f9a62a]">
                Em Destaque • {activeGame.year}
              </span>
              <div className="mt-3 flex h-14 items-center">
                <img
                  src={`/images/logos/logo-${activeGame.cover}.png`}
                  alt={activeGame.title}
                  className="max-h-14 w-auto max-w-full object-contain drop-shadow"
                />
              </div>
              <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#e8e3ce]/75">
                {activeGame.specs.setting} — Antagonista: {activeGame.specs.antagonist}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#f9a62a] group-hover:text-[#ed0000]">
                <span>Entrar neste capítulo</span>
                <ArrowRight
                  weight="bold"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom 9-Game Switcher Strip — horizontal swipe on mobile */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8">
        <div className="flex items-center justify-between gap-3 border-t border-[#e8e3ce]/15 pt-4 sm:pt-5">
          <div className="no-scrollbar flex flex-1 flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {heroGames.map((game, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={game.uid}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={selected}
                  className={`fc-cut-sm min-h-[38px] shrink-0 px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                    selected
                      ? "bg-[#f9a62a] text-[#1c1c1c]"
                      : "bg-[#1c1c1c]/80 text-[#e8e3ce]/75 hover:bg-[#ed0000] hover:text-white"
                  }`}
                >
                  {game.title.replace("Far Cry ", "FC ").replace("FC 3: ", "")}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Retomar troca automática" : "Pausar troca automática"}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2 border border-[#e8e3ce]/20 bg-[#1c1c1c]/80 px-3 py-1.5 text-xs font-semibold text-[#e8e3ce]/85 transition-colors hover:border-[#f9a62a] hover:text-[#f9a62a]"
          >
            {isPaused ? (
              <>
                <Play weight="fill" className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Retomar</span>
              </>
            ) : (
              <>
                <Pause weight="fill" className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Pausar</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Jagged Ripped Grunge Bottom Edge */}
      <div className="ripped-black-top relative z-20 -mb-px" aria-hidden="true" />
    </section>
  );
}
