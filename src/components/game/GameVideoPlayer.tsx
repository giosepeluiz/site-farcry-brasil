"use client";

import React, { useState } from "react";
import { Play } from "@phosphor-icons/react";
import SmartPicture from "@/components/SmartPicture";

export default function GameVideoPlayer({
  trailer,
  title,
}: {
  trailer: string;
  title: string;
}) {
  const [started, setStarted] = useState(false);

  return (
    <div id="trailer" className="scroll-mt-24 space-y-4">
      <h2 className="fc-title-hover font-display-fc text-4xl leading-none text-[#e8e3ce] cursor-default">
        Trailer <span className="fc-highlight-red">Oficial</span>
      </h2>

      <div
        className="fc-cut relative aspect-video w-full overflow-hidden border-2 bg-black shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
        style={{ borderColor: "var(--game-accent)" }}
      >
        {!started ? (
          <button
            type="button"
            onClick={() => setStarted(true)}
            aria-label={`Assistir trailer de ${title}`}
            className="group relative block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--game-accent)]"
          >
            {/* Full-bleed absolute poster so Play button sits dead-center */}
            <SmartPicture
              src={`/videos/covers/${trailer}.jpg`}
              alt={`Capa do trailer de ${title}`}
              className="absolute inset-0 h-full w-full"
              imgClassName="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Dark tactical scrim */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20 transition-colors group-hover:from-black/55 group-hover:via-black/15"
              aria-hidden="true"
            />

            {/* Centered Play Button */}
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <span
                className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#e8e3ce] text-white shadow-2xl transition-all duration-300 group-hover:scale-110"
                style={{ backgroundColor: "var(--game-accent-secondary)" }}
              >
                <Play weight="fill" className="ml-1 h-9 w-9" aria-hidden="true" />
              </span>
            </div>
          </button>
        ) : (
          <video
            className="h-full w-full object-contain bg-black"
            controls
            autoPlay
            preload="metadata"
            poster={`/videos/covers/${trailer}.jpg`}
          >
            <source src={`/videos/optimized/${trailer}.webm`} type="video/webm" />
            <source src={`/videos/${trailer}.mp4`} type="video/mp4" />
            Seu navegador não suporta a reprodução de vídeo HTML5.
          </video>
        )}
      </div>
    </div>
  );
}
