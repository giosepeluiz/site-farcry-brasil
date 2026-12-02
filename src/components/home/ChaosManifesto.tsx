"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MusicNotes } from "@phosphor-icons/react";
import { FacebookIcon } from "@/components/BrandIcons";
import SmartPicture from "@/components/SmartPicture";
import ParallaxLayer from "@/components/motion/ParallaxSection";
import ScrollReveal from "@/components/motion/ScrollReveal";
import YellowChaosHighlight from "@/components/motion/YellowChaosHighlight";

export default function ChaosManifesto() {
  const [titleHovered, setTitleHovered] = React.useState(false);
  const [sweepOrigin, setSweepOrigin] = React.useState<"left center" | "right center">("left center");

  const handleTitleEnter = () => {
    setSweepOrigin(Math.random() < 0.5 ? "left center" : "right center");
    setTitleHovered(true);
  };

  return (
    <section
      aria-labelledby="manifesto-heading"
      className="relative overflow-hidden border-t border-[#e8e3ce]/10 bg-[#1c1c1c]"
    >
      {/* Full-bleed Parallax Chaos Backdrop */}
      <div className="relative overflow-hidden py-24 sm:py-32">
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
                  className="mt-1"
                >
                  MUNDOS IMPLACÁVEIS.
                </YellowChaosHighlight>
              </h2>

              <p className="max-w-xl text-base leading-relaxed text-[#e8e3ce]/85 sm:text-lg">
                Desde 2004, Far Cry entrega o que nenhum outro FPS ousa fazer: jogar você no olho
                do furacão sem regras, cercado por vilões lendários, natureza selvagem e pura
                destruição criativa. Tudo isso embalado por trilhas sonoras inesquecíveis.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  href="/musicas"
                  className="fc-cut inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#ed0000] px-6 py-3 font-display-fc text-2xl tracking-wider text-[#e8e3ce] transition-transform hover:-translate-y-0.5 hover:bg-[#ff1a1a] sm:w-auto"
                >
                  <MusicNotes weight="fill" className="h-5 w-5 text-[#f9a62a]" aria-hidden="true" />
                  <span>Ouvir Trilhas Oficiais</span>
                  <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href="https://www.facebook.com/groups/farcrybrasil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fc-cut inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border-2 border-[#f9a62a] bg-[#1c1c1c]/80 px-6 py-3 font-display-fc text-2xl tracking-wider text-[#f9a62a] transition-all hover:-translate-y-0.5 hover:bg-[#f9a62a] hover:text-[#1c1c1c] sm:w-auto"
                >
                  <FacebookIcon className="h-5 w-5" />
                  <span>Entrar na Comunidade</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Chaotic Layered Visual Collage (Ubisoft Style) */}
            <ScrollReveal direction="right" delay={120} className="relative lg:col-span-6">
              <div className="relative mx-auto h-[270px] max-w-lg sm:h-[420px]">
                {/* Back tilted shot: FC4 */}
                <div className="absolute left-0 top-4 w-[68%] -rotate-3 overflow-hidden border-2 border-[#f9a62a]/70 bg-[#1c1c1c] shadow-2xl transition-transform duration-500 hover:rotate-0 hover:z-30">
                  <SmartPicture
                    src="/images/screenshots/fc4-001.jpg"
                    alt="Kyrat em Far Cry 4"
                    className="aspect-video w-full"
                  />
                  <div className="bg-[#1c1c1c] px-3 py-1.5 font-display-fc text-sm tracking-wider text-[#f9a62a]">
                    Kyrat • Far Cry 4
                  </div>
                </div>

                {/* Middle tilted shot: FC3 */}
                <div className="absolute right-0 top-16 z-10 w-[64%] rotate-3 overflow-hidden border-2 border-[#ed0000] bg-[#1c1c1c] shadow-2xl transition-transform duration-500 hover:rotate-0 hover:z-30">
                  <SmartPicture
                    src="/images/screenshots/fc3-002.jpg"
                    alt="Ilhas Rook em Far Cry 3"
                    className="aspect-video w-full"
                  />
                  <div className="bg-[#ed0000] px-3 py-1.5 font-display-fc text-sm tracking-wider text-[#e8e3ce]">
                    Ilhas Rook • Far Cry 3
                  </div>
                </div>

                {/* Front bold shot: FC5 */}
                <div className="absolute bottom-2 left-8 z-20 w-[72%] -rotate-1 overflow-hidden border-2 border-[#e8e3ce]/80 bg-[#1c1c1c] shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:rotate-0">
                  <SmartPicture
                    src="/images/screenshots/fc5-001.jpg"
                    alt="Hope County em Far Cry 5"
                    className="aspect-video w-full"
                  />
                  <div className="flex items-center justify-between bg-[#1c1c1c] px-3 py-1.5">
                    <span className="font-display-fc text-sm tracking-wider text-[#e8e3ce]">
                      Hope County • Far Cry 5
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#ed0000]" aria-hidden="true" />
                  </div>
                </div>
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
