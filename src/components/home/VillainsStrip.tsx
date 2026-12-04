"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CaretLeft, CaretRight } from "@phosphor-icons/react";
import { games } from "@/data/games";
import type { GameItem } from "@/types/game";
import SmartPicture from "@/components/SmartPicture";
import ScrollReveal from "@/components/motion/ScrollReveal";

function VillainCard({
  game,
  idx,
  isOdd,
  className = "",
}: {
  game: GameItem;
  idx: number;
  isOdd?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/game/${game.uid}`}
      className={`group relative flex aspect-[3/4] flex-col justify-end overflow-hidden border-2 border-[#e8e3ce]/15 bg-[#1c1c1c] shadow-xl transition-all duration-300 hover:z-20 hover:-translate-y-2 hover:rotate-0 hover:border-[#f9a62a] hover:shadow-[0_18px_40px_rgba(237,0,0,0.28)] fc-cut ${
        isOdd !== undefined ? (isOdd ? "sm:rotate-[1.2deg]" : "sm:-rotate-[1.2deg]") : ""
      } ${className}`}
    >
      {/* Landscape underlayer */}
      <SmartPicture
        src={`/images/assets/landscapes/bg-${game.cover}.jpg`}
        alt=""
        className="absolute inset-0 opacity-30 transition-opacity duration-300 group-hover:opacity-60"
      />

      {/* Fiery Red/Gold Hover Flash */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c1c1c] via-[#1c1c1c]/40 to-[#ed0000]/20 opacity-80 transition-opacity group-hover:opacity-95"
        aria-hidden="true"
      />

      {/* Giant Faded Number */}
      <span
        className="pointer-events-none absolute left-2.5 top-1 z-10 font-display-fc text-5xl leading-none text-[#f9a62a]/25 transition-colors group-hover:text-[#f9a62a]/70"
        aria-hidden="true"
      >
        0{idx + 1}
      </span>

      {/* 4K Villain Portrait */}
      {game.villainImage && (
        <SmartPicture
          src={game.villainImage}
          alt={`${game.villainName ?? game.specs.antagonist} — ${game.title}`}
          className="absolute inset-0 z-10"
          imgClassName="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
        />
      )}

      {/* Bottom Tactical Stamp */}
      <div className="relative z-20 bg-gradient-to-t from-black via-black/85 to-transparent p-3.5 pt-14">
        <div className="flex items-center justify-between">
          <span className="bg-[#ed0000] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#e8e3ce]">
            {game.title}
          </span>
          <ArrowUpRight
            weight="bold"
            className="h-4 w-4 text-[#f9a62a] opacity-0 transition-opacity group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>
        <h3 className="font-display-fc mt-1.5 text-2xl leading-none text-[#e8e3ce] group-hover:text-[#f9a62a]">
          {game.villainName ?? game.specs.antagonist}
        </h3>
      </div>
    </Link>
  );
}

export default function VillainsStrip() {
  const gamesWithVillains = games.filter((g) => g.villainImage);
  const total = gamesWithVillains.length;
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (delta > 45) goPrev();
    else if (delta < -45) goNext();
  };

  return (
    <section
      aria-labelledby="villains-heading"
      className="relative overflow-hidden bg-[#141414] py-20 fc-grain"
    >
      {/* Diagonal Crimson Slash */}
      <div
        className="pointer-events-none absolute -left-24 top-12 h-40 w-[130%] -rotate-2 bg-gradient-to-r from-[#ed0000]/10 via-[#f9a62a]/8 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal
          direction="up"
          className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end"
        >
          <div>
            <div className="inline-block -rotate-1 bg-[#ed0000] px-3 py-0.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#e8e3ce]">
              Série Principal
            </div>
            <h2
              id="villains-heading"
              className="fc-title-hover font-display-fc mt-2 text-5xl leading-none text-[#e8e3ce] sm:text-6xl cursor-default"
            >
              Os Rostos da <span className="fc-highlight-red">Loucura</span>
            </h2>
          </div>
          <p className="max-w-md border-l-2 border-[#f9a62a] pl-4 text-sm text-[#e8e3ce]/75">
            Todo Far Cry é definido pelo tirano que domina o território. Escolha um antagonista para
            acessar o dossiê completo do jogo.
          </p>
        </ScrollReveal>

        {/* Mobile: Animated Infinite Centered Carousel with Side Arrows & Swipe */}
        <div
          className="relative sm:hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative flex h-[395px] items-center justify-center overflow-hidden py-5">
            {gamesWithVillains.map((game, idx) => {
              let offset = idx - activeIdx;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const isCenter = offset === 0;
              const isSide = Math.abs(offset) === 1;
              const isHidden = Math.abs(offset) >= 2;
              const sign = offset < 0 ? -1 : 1;

              const tx = isCenter ? 0 : isSide ? sign * 74 : sign * 135;
              const scale = isCenter ? 1 : isSide ? 0.84 : 0.72;
              const rot = isCenter ? 0 : isSide ? sign * 3.5 : sign * 6;
              const opacity = isCenter ? 1 : isSide ? 0.42 : 0;
              const zIndex = isCenter ? 20 : isSide ? 10 : 0;

              return (
                <div
                  key={game.uid}
                  onClick={
                    isSide
                      ? () => setActiveIdx(idx)
                      : undefined
                  }
                  style={{
                    transform: `translate3d(${tx}%, 0, 0) scale(${scale}) rotate(${rot}deg)`,
                    opacity,
                    zIndex,
                    transition:
                      "transform 440ms cubic-bezier(0.22, 1, 0.36, 1), opacity 340ms ease",
                    pointerEvents: isHidden ? "none" : "auto",
                  }}
                  className={`absolute w-[68vw] max-w-[265px] will-change-transform ${
                    isSide ? "cursor-pointer" : ""
                  }`}
                >
                  <div className={isCenter ? "" : "pointer-events-none"}>
                    <VillainCard
                      game={game}
                      idx={idx}
                      className={
                        isCenter
                          ? "border-[#f9a62a]/70 shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                          : ""
                      }
                    />
                  </div>
                </div>
              );
            })}

            {/* Left Arrow */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Vilão anterior"
              className="fc-cut-sm absolute left-0 top-1/2 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#f9a62a]/80 bg-[#141414]/90 text-[#f9a62a] shadow-[3px_3px_0_0_#ed0000] backdrop-blur-sm transition-all active:scale-95 hover:bg-[#f9a62a] hover:text-[#141414]"
            >
              <CaretLeft weight="bold" className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={goNext}
              aria-label="Próximo vilão"
              className="fc-cut-sm absolute right-0 top-1/2 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#f9a62a]/80 bg-[#141414]/90 text-[#f9a62a] shadow-[3px_3px_0_0_#ed0000] backdrop-blur-sm transition-all active:scale-95 hover:bg-[#f9a62a] hover:text-[#141414]"
            >
              <CaretRight weight="bold" className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Pagination Indicators */}
          <div className="mt-2 flex items-center justify-center gap-2">
            {gamesWithVillains.map((g, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={g.uid}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Ir para ${g.villainName ?? g.title}`}
                  className={`h-2 transition-all ${
                    active ? "w-7 bg-[#f9a62a]" : "w-2 bg-[#e8e3ce]/25 hover:bg-[#e8e3ce]/55"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Tablet & Desktop: Staggered Grid (generous vertical padding so hover never clips) */}
        <div className="hidden sm:grid sm:grid-cols-3 sm:gap-5 sm:pb-6 sm:pt-4 lg:grid-cols-6">
          {gamesWithVillains.map((game, idx) => {
            const isOdd = idx % 2 === 1;
            return (
              <ScrollReveal
                key={game.uid}
                direction="up"
                delay={idx * 70}
                className={isOdd ? "lg:translate-y-6" : ""}
              >
                <VillainCard game={game} idx={idx} isOdd={isOdd} />
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
