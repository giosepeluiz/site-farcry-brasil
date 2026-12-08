"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ArrowUpRight } from "@phosphor-icons/react";
import { FacebookIcon } from "@/components/BrandIcons";

export default function Footer() {
  const [petChorizo, setPetChorizo] = useState(false);

  return (
    <footer className="relative mt-12 border-t border-[#e8e3ce]/10 bg-[#0e0e0e]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:items-center">
          {/* Brand & Community */}
          <div className="space-y-4">
            <img
              src="/images/community-logo.svg"
              alt="Comunidade Oficial Far Cry Brasil"
              className="h-10 w-auto"
            />
            <p className="max-w-sm text-sm leading-relaxed text-fc-muted">
              Portal mantido pela Comunidade Oficial de Far Cry Brasil reunindo a cronologia
              completa dos 17 jogos da franquia, trilhas sonoras oficiais e onde jogar.
            </p>
            <a
              href="https://www.facebook.com/groups/farcrybrasil"
              target="_blank"
              rel="noopener noreferrer"
              className="fc-cut-sm group inline-flex -rotate-[1.2deg] items-center gap-2 border border-[#f9a62a]/70 bg-[#1c1c1c] px-4 py-2 font-display-fc text-lg uppercase tracking-wider text-[#f9a62a] shadow-[3px_3px_0_0_#ed0000] transition-all duration-200 hover:rotate-[0.8deg] hover:-translate-y-0.5 hover:border-[#ed0000] hover:bg-[#f9a62a] hover:text-[#141414] hover:shadow-[3px_3px_0_0_#e8e3ce]"
            >
              <FacebookIcon className="h-4 w-4 text-[#f9a62a] transition-colors group-hover:text-[#141414]" />
              <span>Grupo Oficial no Facebook</span>
              <ArrowUpRight weight="bold" className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-2.5 text-sm md:items-center">
            <span className="font-display-fc text-lg tracking-wider text-fc-yellow">Navegação</span>
            <Link href="/" className="text-fc-cream/80 transition-colors hover:text-fc-yellow">
              Início
            </Link>
            <Link
              href="/#timeline"
              className="text-fc-cream/80 transition-colors hover:text-fc-yellow"
            >
              Linha do Tempo
            </Link>
            <Link
              href="/musicas"
              className="text-fc-cream/80 transition-colors hover:text-fc-yellow"
            >
              Trilhas Sonoras Oficiais
            </Link>
            <Link
              href="/biblioteca"
              className="text-fc-cream/80 transition-colors hover:text-fc-yellow"
            >
              Biblioteca (Livros, HQs &amp; Guias)
            </Link>
            <Link
              href="/artigos"
              className="text-fc-cream/80 transition-colors hover:text-fc-yellow"
            >
              Artigos &amp; Curiosidades
            </Link>
          </div>

          {/* Chorizo Easter Egg */}
          <div className="flex flex-col items-start md:items-end">
            <button
              type="button"
              onClick={() => setPetChorizo((prev) => !prev)}
              aria-label="Fazer carinho no Chorizo"
              className="fc-cut group relative flex rotate-[1.6deg] flex-col items-center border border-[#f9a62a]/40 bg-[#1c1c1c] px-5 py-2.5 shadow-[4px_4px_0_0_#ed0000] transition-all duration-200 hover:-rotate-[1deg] hover:-translate-y-0.5 hover:border-[#f9a62a] hover:shadow-[4px_4px_0_0_#f9a62a]"
            >
              <div
                className={`chorizo-sprite scale-75 -my-4 ${petChorizo ? "is-active" : ""}`}
                aria-hidden="true"
              />
              <span
                className={`font-display-fc text-sm uppercase tracking-wider transition-colors ${
                  petChorizo ? "text-[#f9a62a]" : "text-[#e8e3ce]/75 group-hover:text-[#f9a62a]"
                }`}
              >
                {petChorizo ? "Chorizo ficou feliz!" : "Passe o mouse ou clique no Chorizo"}
              </span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-fc-cream/10 pt-6 text-xs text-fc-muted sm:flex-row">
          <p className="flex items-center gap-1.5">
            <span>Desenvolvido com</span>
            <Heart weight="fill" className="h-3.5 w-3.5 text-fc-red" aria-hidden="true" />
            <span>
              por <strong className="text-fc-cream">Giosepe Luiz</strong> • Comunidade Far Cry Brasil
            </span>
          </p>
          <p>Far Cry® é marca registrada da Ubisoft Entertainment. Projeto feito de fãs para fãs.</p>
        </div>
      </div>
    </footer>
  );
}
