"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { games } from "@/data/games";
import SmartPicture from "@/components/SmartPicture";
import ScrollReveal from "@/components/motion/ScrollReveal";

export default function VillainsStrip() {
  const gamesWithVillains = games.filter((g) => g.villainImage);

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
        <ScrollReveal direction="up" className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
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

        {/* Swipeable Snap Carousel on Mobile / Staggered Grid on Tablet+ */}
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-4 lg:grid-cols-6">
          {gamesWithVillains.map((game, idx) => {
            const isOdd = idx % 2 === 1;
            return (
              <ScrollReveal
                key={game.uid}
                direction="up"
                delay={idx * 70}
                className={`w-[66vw] max-w-[235px] shrink-0 snap-center sm:w-auto sm:max-w-none ${
                  isOdd ? "lg:translate-y-6" : ""
                }`}
              >
                <Link
                  href={`/game/${game.uid}`}
                  className={`group relative flex aspect-[3/4] flex-col justify-end overflow-hidden border-2 border-[#e8e3ce]/15 bg-[#1c1c1c] shadow-xl transition-all duration-300 hover:z-20 hover:-translate-y-2 hover:rotate-0 hover:border-[#f9a62a] hover:shadow-[0_18px_40px_rgba(237,0,0,0.28)] fc-cut ${
                    isOdd ? "sm:rotate-[1.2deg]" : "sm:-rotate-[1.2deg]"
                  }`}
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
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
