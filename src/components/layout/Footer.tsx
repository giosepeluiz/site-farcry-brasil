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
              className="inline-flex items-center gap-2 rounded-md border border-fc-cream/15 bg-fc-surface px-3.5 py-2 text-xs font-semibold text-fc-cream transition-colors hover:border-fc-yellow/60 hover:text-fc-yellow"
            >
              <FacebookIcon className="h-4 w-4 text-[#3b82f6]" />
              <span>Grupo Oficial no Facebook</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
          </div>

          {/* Chorizo Easter Egg */}
          <div className="flex flex-col items-start md:items-end">
            <button
              type="button"
              onClick={() => setPetChorizo((prev) => !prev)}
              aria-label="Fazer carinho no Chorizo"
              className="group relative flex flex-col items-center rounded-xl border border-fc-cream/10 bg-fc-surface/60 px-4 py-2 transition-colors hover:border-fc-yellow/40"
            >
              <div
                className={`chorizo-sprite scale-75 -my-4 ${petChorizo ? "is-active" : ""}`}
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium text-fc-muted group-hover:text-fc-yellow">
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
