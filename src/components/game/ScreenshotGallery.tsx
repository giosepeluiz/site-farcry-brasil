"use client";

import React, { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  Image as ImageIcon,
  MagnifyingGlassPlus,
  X,
  CaretLeft,
  CaretRight,
  ArrowUpRight,
} from "@phosphor-icons/react";
import type { GameScreenshot } from "@/types/game";
import SmartPicture from "@/components/SmartPicture";
import { SteamIcon, XboxIcon, PlayStationIcon } from "@/components/BrandIcons";

export default function ScreenshotGallery({
  screenshots,
  gameTitle,
}: {
  screenshots: GameScreenshot[];
  gameTitle: string;
}) {
  const realScreenshots = screenshots.filter((s) => !s.placeholder && s.src);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIdx((prev) => (prev === null ? null : (prev + 1) % realScreenshots.length));
      } else if (e.key === "ArrowLeft") {
        setActiveIdx((prev) =>
          prev === null ? null : (prev - 1 + realScreenshots.length) % realScreenshots.length,
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIdx, realScreenshots.length]);

  const currentImage = activeIdx !== null ? realScreenshots[activeIdx] : null;

  return (
    <section aria-labelledby="gallery-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2
          id="gallery-heading"
          className="fc-title-hover font-display-fc text-4xl leading-none text-[#e8e3ce] cursor-default"
        >
          Galeria de <span className="fc-highlight-red">Capturas</span>
        </h2>
        <span className="text-xs font-medium text-[#e8e3ce]/60">
          {realScreenshots.length > 0
            ? "Clique em uma imagem para ampliar"
            : "Capturas em atualização"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {screenshots.map((shot, idx) => {
          if (shot.placeholder || !shot.src) {
            return (
              <div
                key={`placeholder-${idx}`}
                className="fc-cut flex aspect-video flex-col items-center justify-center gap-2 border border-dashed border-[#f9a62a]/30 bg-[#1c1c1c]/80 p-6 text-center"
              >
                <ImageIcon className="h-8 w-8 text-[#f9a62a]/50" aria-hidden="true" />
                <p className="font-display-fc text-lg tracking-wider text-[#e8e3ce]/80">
                  Placeholder — {gameTitle}
                </p>
                <p className="max-w-xs text-[11px] text-[#e8e3ce]/55">
                  {shot.caption ?? "Captura em 1920×1080 será adicionada em breve."}
                </p>
              </div>
            );
          }

          const realIndex = realScreenshots.findIndex((r) => r.src === shot.src);

          return (
            <button
              key={shot.src}
              type="button"
              onClick={() => setActiveIdx(realIndex)}
              className={`fc-cut group relative aspect-video overflow-hidden border-2 border-[#e8e3ce]/15 bg-[#1c1c1c] text-left shadow-xl transition-all duration-300 hover:-translate-y-1 hover:rotate-0 hover:border-[#f9a62a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a62a] ${
                idx % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]"
              }`}
            >
              <SmartPicture
                src={shot.src}
                alt={shot.alt}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/85 via-black/15 to-transparent p-3.5 opacity-90 transition-opacity group-hover:opacity-100">
                <span className="line-clamp-1 text-xs font-medium text-fc-cream/90">
                  {shot.caption ?? shot.alt}
                </span>
                <span className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/70 text-fc-cream transition-colors group-hover:bg-[var(--game-accent)] group-hover:text-fc-bg">
                  <MagnifyingGlassPlus className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Accessible Lightbox Modal */}
      <Dialog.Root open={activeIdx !== null} onOpenChange={(o) => !o && setActiveIdx(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md" />
          <Dialog.Content className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 focus:outline-none">
            <Dialog.Title className="sr-only">
              {currentImage?.alt ?? `Galeria de ${gameTitle}`}
            </Dialog.Title>

            {currentImage?.src && (
              <div className="relative flex max-h-[90vh] w-full max-w-6xl flex-col items-center">
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  aria-label="Fechar visualização ampliada"
                  className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-fc-cream/20 bg-fc-surface text-fc-cream hover:border-fc-yellow hover:text-fc-yellow"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="relative flex w-full items-center justify-center">
                  {realScreenshots.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx(
                          (prev) =>
                            ((prev ?? 0) - 1 + realScreenshots.length) % realScreenshots.length,
                        )
                      }
                      aria-label="Captura anterior"
                      className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-fc-cream transition-colors hover:bg-fc-yellow hover:text-fc-bg"
                    >
                      <CaretLeft weight="bold" className="h-5 w-5" aria-hidden="true" />
                    </button>
                  )}

                  <SmartPicture
                    src={currentImage.src}
                    alt={currentImage.alt}
                    loading="eager"
                    className="max-h-[75vh] w-auto"
                    imgClassName="max-h-[75vh] w-auto rounded-xl border border-fc-cream/15 object-contain shadow-2xl"
                  />

                  {realScreenshots.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx((prev) => ((prev ?? 0) + 1) % realScreenshots.length)
                      }
                      aria-label="Próxima captura"
                      className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-fc-cream transition-colors hover:bg-fc-yellow hover:text-fc-bg"
                    >
                      <CaretRight weight="bold" className="h-5 w-5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {/* Legenda + Créditos (somente na visualização ampliada) */}
                <div className="mt-4 flex flex-col items-center gap-2 text-center">
                  <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-fc-cream/90">
                    <span>{currentImage.caption ?? currentImage.alt}</span>
                    <span className="text-xs text-fc-muted">
                      ({(activeIdx ?? 0) + 1} / {realScreenshots.length})
                    </span>
                  </div>

                  {currentImage.credit && (
                    <a
                      href={currentImage.credit.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#e8e3ce]/20 bg-[#1c1c1c]/90 px-3.5 py-1.5 text-xs font-semibold text-[#e8e3ce]/85 transition-colors hover:border-[#f9a62a] hover:text-[#f9a62a]"
                    >
                      {currentImage.credit.platform === "Xbox" ? (
                        <XboxIcon className="h-3.5 w-3.5 text-[#52b043]" />
                      ) : currentImage.credit.platform === "PlayStation" ? (
                        <PlayStationIcon className="h-3.5 w-3.5 text-[#3b82f6]" />
                      ) : (
                        <SteamIcon className="h-3.5 w-3.5 text-[#66c0f4]" />
                      )}
                      <span>
                        Captura por <strong className="text-white">{currentImage.credit.author}</strong>{" "}
                        {currentImage.credit.platform === "Xbox"
                          ? "(Xbox)"
                          : currentImage.credit.platform === "PlayStation"
                            ? "(PlayStation)"
                            : `no ${currentImage.credit.platform ?? "Steam"}`}
                      </span>
                      <ArrowUpRight weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
