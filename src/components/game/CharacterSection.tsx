"use client";

import React, { useEffect, useRef } from "react";
import { Quotes } from "@phosphor-icons/react";
import type { GameCharacter } from "@/types/game";

function CharacterVideo({
  slug,
  name,
  position = "50% 48%",
  scale = 1,
  playbackRate = 1,
}: {
  slug: string;
  name: string;
  position?: string;
  scale?: number;
  playbackRate?: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [fading, setFading] = React.useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.playbackRate = playbackRate;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.playbackRate = playbackRate;
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [playbackRate]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;
    const remaining = video.duration - video.currentTime;
    // Fade suave nos últimos 0.55s antes de reiniciar o loop
    if (remaining <= 0.55) {
      if (!fading) setFading(true);
    } else if (fading) {
      setFading(false);
    }
  };

  return (
    <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden bg-[#141414] sm:w-44">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster={`/videos/characters/${slug}.jpg`}
        onTimeUpdate={handleTimeUpdate}
        aria-label={`Vídeo de ${name}`}
        style={{
          objectPosition: position,
          transformOrigin: position,
          transform: scale !== 1 ? `scale(${scale})` : undefined,
        }}
        className={`h-full w-full object-cover transition-opacity duration-500 ease-in-out ${
          fading ? "opacity-0" : "opacity-100"
        }`}
      >
        <source src={`/videos/characters/${slug}.webm`} type="video/webm" />
      </video>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}

export default function CharacterSection({
  characters,
}: {
  characters: GameCharacter[];
}) {
  if (!characters || characters.length === 0) return null;

  return (
    <section aria-labelledby="characters-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2
          id="characters-heading"
          className="fc-title-hover font-display-fc flex items-center gap-3 text-4xl leading-none text-[#e8e3ce] cursor-default"
        >
          <span
            className="h-7 w-2 -skew-x-12"
            style={{ backgroundColor: "var(--game-accent-secondary)" }}
            aria-hidden="true"
          />
          <span>
            Personagens <span className="fc-highlight-red">Principais</span>
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {characters.map((char) => {
          const isVillain =
            char.role.toLowerCase().includes("antagonista") ||
            char.role.toLowerCase().includes("arauto") ||
            char.role.toLowerCase().includes("vilã") ||
            char.role.toLowerCase().includes("ditador") ||
            char.role.toLowerCase().includes("líder");

          return (
            <article
              key={char.name}
              style={{
                borderLeftColor: isVillain
                  ? "var(--game-accent-secondary)"
                  : "var(--game-accent)",
              }}
              className="fc-cut flex flex-col overflow-hidden border-l-4 bg-[#1c1c1c] shadow-xl sm:flex-row"
            >
              {char.videoSlug && (
                <CharacterVideo
                  slug={char.videoSlug}
                  name={char.name}
                  position={char.videoPosition}
                  scale={char.videoScale}
                  playbackRate={char.videoPlaybackRate}
                />
              )}

              <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                <div>
                  <span
                    className="inline-block px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest"
                    style={{
                      backgroundColor: isVillain
                        ? "var(--game-accent-secondary)"
                        : "var(--game-accent)",
                      color: isVillain ? "#ffffff" : "#141414",
                    }}
                  >
                    {char.role}
                  </span>

                  <h3 className="font-display-fc mt-2 text-3xl leading-none text-[#e8e3ce]">
                    {char.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#e8e3ce]/85">
                    {char.bio}
                  </p>
                </div>

                {char.quote && (
                  <blockquote className="mt-2 flex items-start gap-2 border-t border-[#e8e3ce]/10 pt-3 text-xs italic text-[#e8e3ce]/70">
                    <Quotes
                      weight="fill"
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: "var(--game-accent)" }}
                      aria-hidden="true"
                    />
                    <span>&ldquo;{char.quote}&rdquo;</span>
                  </blockquote>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
