"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, MusicNotes, Shuffle, HandGrabbing } from "@phosphor-icons/react";
import { FacebookIcon } from "@/components/BrandIcons";
import SmartPicture from "@/components/SmartPicture";
import ParallaxLayer from "@/components/motion/ParallaxSection";
import ScrollReveal from "@/components/motion/ScrollReveal";
import YellowChaosHighlight from "@/components/motion/YellowChaosHighlight";
import { curatedScreenshotsByCover } from "@/data/screenshots";
import { games } from "@/data/games";

interface DraggablePhoto {
  id: string;
  src: string;
  label: string;
  caption: string;
  borderColor: string;
  barBg: string;
  barText: string;
  x: number;
  y: number;
  rotate: number;
  z: number;
}

const SLOTS = [
  { x: 0, y: 0, rotate: -3.2, borderColor: "#f9a62a", barBg: "#1c1c1c", barText: "#f9a62a" },
  { x: 118, y: 26, rotate: 3.5, borderColor: "#ed0000", barBg: "#ed0000", barText: "#e8e3ce" },
  { x: 24, y: 150, rotate: -1.8, borderColor: "#e8e3ce", barBg: "#1c1c1c", barText: "#e8e3ce" },
  { x: 136, y: 182, rotate: 2.2, borderColor: "#f9a62a", barBg: "#f9a62a", barText: "#141414" },
];

const UNIQUE_GAME_COVERS = [
  "fc1",
  "fc2",
  "fc3",
  "fcbd",
  "fc4",
  "fcprimal",
  "fc5",
  "fcnd",
  "fc6",
];

function getHudlessShots(cover: string) {
  return (curatedScreenshotsByCover[cover] ?? []).filter(
    (s) => s.src && s.src.includes("-com-"),
  );
}

function pickFourUniquePhotos(): DraggablePhoto[] {
  const pool = UNIQUE_GAME_COVERS.filter((cover) => getHudlessShots(cover).length > 0);
  // Fisher-Yates shuffle of unique games
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const selectedCovers = shuffled.slice(0, 4);

  return selectedCovers.map((cover, idx) => {
    const shots = getHudlessShots(cover);
    const shot = shots[Math.floor(Math.random() * shots.length)];
    const game = games.find((g) => g.cover === cover);
    const slot = SLOTS[idx];
    return {
      id: `${cover}-${idx}-${shot?.src ?? idx}`,
      src: shot?.src ?? `/images/assets/landscapes/bg-${cover}.jpg`,
      label: game ? `${game.specs.setting.split("(")[0].trim()} • ${game.title}` : cover.toUpperCase(),
      caption: shot?.caption ?? game?.title ?? "",
      borderColor: slot.borderColor,
      barBg: slot.barBg,
      barText: slot.barText,
      x: slot.x,
      y: slot.y,
      rotate: slot.rotate,
      z: 10 + idx,
    };
  });
}

// Deterministic initial 4 photos for SSR hydration, randomized immediately on client mount
const INITIAL_PHOTOS: DraggablePhoto[] = [
  {
    id: "init-fc4",
    src: curatedScreenshotsByCover.fc4?.[0]?.src ?? "/images/screenshots/fc4-001.jpg",
    label: "Kyrat • Far Cry 4",
    caption: curatedScreenshotsByCover.fc4?.[0]?.caption ?? "Far Cry 4",
    ...SLOTS[0],
    z: 10,
  },
  {
    id: "init-fc3",
    src: curatedScreenshotsByCover.fc3?.[2]?.src ?? "/images/screenshots/fc3-002.jpg",
    label: "Ilhas Rook • Far Cry 3",
    caption: curatedScreenshotsByCover.fc3?.[2]?.caption ?? "Far Cry 3",
    ...SLOTS[1],
    z: 11,
  },
  {
    id: "init-fc5",
    src: curatedScreenshotsByCover.fc5?.[0]?.src ?? "/images/screenshots/fc5-001.jpg",
    label: "Hope County • Far Cry 5",
    caption: curatedScreenshotsByCover.fc5?.[0]?.caption ?? "Far Cry 5",
    ...SLOTS[2],
    z: 12,
  },
  {
    id: "init-fc6",
    src: curatedScreenshotsByCover.fc6?.[0]?.src ?? "/images/screenshots/fc6-001.jpg",
    label: "Yara • Far Cry 6",
    caption: curatedScreenshotsByCover.fc6?.[0]?.caption ?? "Far Cry 6",
    ...SLOTS[3],
    z: 13,
  },
];

export default function ChaosManifesto() {
  const [titleHovered, setTitleHovered] = useState(false);
  const [sweepOrigin, setSweepOrigin] = useState<"left center" | "right center">("left center");
  const [photos, setPhotos] = useState<DraggablePhoto[]>(INITIAL_PHOTOS);
  const [topZ, setTopZ] = useState(20);
  const [deckHovered, setDeckHovered] = useState(false);
  const [deckPhase, setDeckPhase] = useState<"idle" | "exiting" | "entering-start" | "entering-end">(
    "idle",
  );
  const [dragState, setDragState] = useState<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  useEffect(() => {
    setPhotos(pickFourUniquePhotos());
  }, []);

  const handleTitleEnter = () => {
    setSweepOrigin(Math.random() < 0.5 ? "left center" : "right center");
    setTitleHovered(true);
  };

  const handleShuffle = () => {
    if (deckPhase !== "idle") return;
    setDragState(null);
    setDeckPhase("exiting");

    window.setTimeout(() => {
      setPhotos(pickFourUniquePhotos());
      setTopZ(20);
      setDeckPhase("entering-start");

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setDeckPhase("entering-end");
          window.setTimeout(() => {
            setDeckPhase("idle");
          }, 680);
        });
      });
    }, 320);
  };

  const bringToFront = (id: string) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, z: nextZ } : p)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>, photo: DraggablePhoto) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    bringToFront(photo.id);
    setDragState({
      id: photo.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: photo.x,
      origY: photo.y,
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState) return;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    setPhotos((prev) =>
      prev.map((p) =>
        p.id === dragState.id ? { ...p, x: dragState.origX + dx, y: dragState.origY + dy } : p,
      ),
    );
  };

  const handlePointerUp = () => {
    setDragState(null);
  };

  return (
    <section
      aria-labelledby="manifesto-heading"
      className="relative overflow-hidden border-t border-[#e8e3ce]/10 bg-[#1c1c1c]"
    >
      {/* Full-bleed Parallax Chaos Backdrop */}
      <div className="relative overflow-hidden py-20 sm:py-28">
        <ParallaxLayer speed={0.35} className="pointer-events-none absolute inset-0">
          <SmartPicture
            src="/images/home-bg.jpg"
            alt="Fumaça revolucionária e fogo de Far Cry"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
        </ParallaxLayer>

        {/* High-contrast fiery dark overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(105deg, rgba(20,20,20,0.95) 0%, rgba(28,28,28,0.82) 55%, rgba(237,0,0,0.28) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Giant Oversized Watermark */}
        <div
          className="pointer-events-none absolute -left-8 top-1/2 z-10 -translate-y-1/2 select-none font-display-fc text-[14rem] leading-none text-[#f9a62a]/[0.05] sm:text-[22rem]"
          aria-hidden="true"
        >
          INSANIDADE
        </div>

        <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            {/* Editorial Manifesto Column */}
            <ScrollReveal direction="left" className="space-y-6 lg:col-span-6">
              <div className="inline-block -rotate-1 bg-[#f9a62a] px-3.5 py-1 font-display-fc text-lg tracking-widest text-[#1c1c1c]">
                A Definição de Insanidade
              </div>

              <h2
                id="manifesto-heading"
                onMouseEnter={handleTitleEnter}
                onMouseLeave={() => setTitleHovered(false)}
                className="font-display-fc text-5xl leading-[0.95] text-[#e8e3ce] sm:text-6xl lg:text-7xl cursor-default"
              >
                LIBERDADE BRUTAL.{" "}
                <YellowChaosHighlight
                  active={titleHovered}
                  origin={sweepOrigin}
                  className="mt-1 -ml-[0.14em]"
                >
                  MUNDOS IMPLACÁVEIS.
                </YellowChaosHighlight>
              </h2>

              <p className="max-w-xl text-base leading-relaxed text-[#e8e3ce]/85 sm:text-lg">
                Desde 2004, Far Cry entrega o que nenhum outro FPS ousa fazer: jogar você no olho
                do furacão sem regras, cercado por vilões lendários, natureza selvagem e pura
                destruição criativa. Tudo isso embalado por trilhas sonoras inesquecíveis.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-4 sm:pt-2">
                <Link
                  href="/musicas"
                  className="fc-cut inline-flex min-h-[40px] items-center justify-center gap-2 bg-[#ed0000] px-4 py-2 font-display-fc text-lg tracking-wider text-[#e8e3ce] transition-transform hover:-translate-y-0.5 hover:bg-[#ff1a1a] sm:min-h-[48px] sm:gap-2.5 sm:px-6 sm:py-3 sm:text-2xl"
                >
                  <MusicNotes weight="fill" className="h-4 w-4 text-[#f9a62a] sm:h-5 sm:w-5" aria-hidden="true" />
                  <span>Ouvir Trilhas Oficiais</span>
                  <ArrowRight weight="bold" className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Link>

                <a
                  href="https://www.facebook.com/groups/farcrybrasil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fc-cut inline-flex min-h-[40px] items-center justify-center gap-2 border-2 border-[#f9a62a] bg-[#1c1c1c]/80 px-4 py-2 font-display-fc text-lg tracking-wider text-[#f9a62a] transition-all hover:-translate-y-0.5 hover:bg-[#f9a62a] hover:text-[#1c1c1c] sm:min-h-[48px] sm:gap-2.5 sm:px-6 sm:py-3 sm:text-2xl"
                >
                  <FacebookIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span>Entrar na Comunidade</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Interactive 4-Photo Draggable Random Collage */}
            <ScrollReveal direction="right" delay={120} className="relative lg:col-span-6">
              <div className="mb-3 flex items-center justify-between text-xs text-[#e8e3ce]/70">
                <span
                  className={`inline-flex items-center gap-1.5 transition-all duration-200 ${
                    deckHovered
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-1 opacity-0"
                  }`}
                >
                  <HandGrabbing className="h-4 w-4 text-[#f9a62a]" aria-hidden="true" />
                  <span>Arraste ou clique nas fotos para reorganizar</span>
                </span>
                <button
                  type="button"
                  onClick={handleShuffle}
                  disabled={deckPhase !== "idle"}
                  className="fc-cut-sm inline-flex items-center gap-1.5 border border-[#f9a62a]/40 bg-[#1c1c1c]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#f9a62a] transition-colors hover:bg-[#f9a62a] hover:text-[#141414] disabled:opacity-60"
                >
                  <Shuffle weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sortear mais</span>
                </button>
              </div>

              <div
                onMouseEnter={() => setDeckHovered(true)}
                onMouseLeave={() => setDeckHovered(false)}
                className="relative mx-auto h-[340px] w-full max-w-[520px] sm:h-[430px]"
              >
                {photos.map((photo, idx) => {
                  const isDragging = dragState?.id === photo.id;
                  const dir = idx % 2 === 0 ? -1 : 1;

                  let transform = `translate3d(${photo.x}px, ${photo.y}px, 0) rotate(${
                    isDragging ? 0 : photo.rotate
                  }deg) scale(${isDragging ? 1.04 : 1})`;
                  let opacity = 1;
                  let transition = isDragging
                    ? "box-shadow 180ms ease"
                    : "transform 220ms cubic-bezier(0.22,1,0.36,1), box-shadow 220ms ease, opacity 220ms ease";
                  let transitionDelay = "0ms";

                  if (deckPhase === "exiting") {
                    transform = `translate3d(${photo.x + dir * 150}px, ${photo.y + 95}px, 0) rotate(${
                      photo.rotate + dir * 20
                    }deg) scale(0.84)`;
                    opacity = 0;
                    transition =
                      "transform 260ms cubic-bezier(0.4,0,1,1), opacity 220ms ease-in";
                    transitionDelay = `${idx * 45}ms`;
                  } else if (deckPhase === "entering-start") {
                    transform = `translate3d(${photo.x + dir * 80}px, ${photo.y - 135}px, 0) rotate(${
                      photo.rotate + dir * 16
                    }deg) scale(1.16)`;
                    opacity = 0;
                    transition = "none";
                    transitionDelay = "0ms";
                  } else if (deckPhase === "entering-end") {
                    transform = `translate3d(${photo.x}px, ${photo.y}px, 0) rotate(${photo.rotate}deg) scale(1)`;
                    opacity = 1;
                    transition =
                      "transform 420ms cubic-bezier(0.22,1,0.36,1), opacity 260ms ease-out";
                    transitionDelay = `${idx * 85}ms`;
                  }

                  return (
                    <div
                      key={photo.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Arrastar foto: ${photo.label}`}
                      onPointerDown={(e) => handlePointerDown(e, photo)}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerCancel={handlePointerUp}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          bringToFront(photo.id);
                        }
                      }}
                      style={{
                        zIndex: photo.z,
                        borderColor: photo.borderColor,
                        transform,
                        opacity,
                        transition,
                        transitionDelay,
                      }}
                      className={`absolute left-0 top-0 w-[64%] touch-none select-none overflow-hidden border-2 bg-[#1c1c1c] shadow-[0_20px_45px_rgba(0,0,0,0.85)] sm:w-[66%] ${
                        isDragging
                          ? "cursor-grabbing shadow-[0_28px_60px_rgba(249,166,42,0.28)]"
                          : "cursor-grab"
                      }`}
                    >
                      <SmartPicture
                        src={photo.src}
                        alt={photo.caption}
                        className="pointer-events-none aspect-video w-full"
                      />
                      <div
                        style={{ backgroundColor: photo.barBg, color: photo.barText }}
                        className="pointer-events-none flex items-center justify-between gap-2 px-3 py-1.5"
                      >
                        <span className="truncate font-display-fc text-sm tracking-wider">
                          {photo.label}
                        </span>
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#ed0000]" aria-hidden="true" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Bottom Ripped Black Grunge Edge */}
      <div className="ripped-black-top relative z-20 -mt-3" aria-hidden="true" />
    </section>
  );
}
