"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import {
  List,
  X,
  MusicNotes,
  ClockCounterClockwise,
  House,
  BookOpenText,
  ArrowUpRight,
  Newspaper,
} from "@phosphor-icons/react";
import { FacebookIcon } from "@/components/BrandIcons";
import { cn } from "@/lib/utils";

const navItems = [
  {
    label: "Início",
    href: "/",
    icon: House,
    chaosClass: "-rotate-[1.4deg] -translate-y-[1px] hover:rotate-[0.6deg]",
  },
  {
    label: "Linha do Tempo",
    href: "/#timeline",
    icon: ClockCounterClockwise,
    chaosClass: "rotate-[1.2deg] translate-y-[1px] hover:-rotate-[0.6deg]",
  },
  {
    label: "Trilhas Sonoras",
    href: "/musicas",
    icon: MusicNotes,
    chaosClass: "-rotate-[0.9deg] -translate-y-[1px] hover:rotate-[0.8deg]",
  },
  {
    label: "Biblioteca",
    href: "/biblioteca",
    icon: BookOpenText,
    chaosClass: "rotate-[1.1deg] translate-y-[1px] hover:-rotate-[0.7deg]",
  },
  {
    label: "Artigos",
    href: "/artigos",
    icon: Newspaper,
    chaosClass: "-rotate-[1.1deg] -translate-y-[1px] hover:rotate-[0.7deg]",
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-[#f9a62a]/25 bg-[#141414]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-yellow rounded-md"
          aria-label="Far Cry Brasil — Página Inicial"
        >
          <img
            src="/images/community-logo.svg"
            alt="Comunidade Oficial Far Cry Brasil"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop & Intermediate Nav — Estética Caótica Far Cry */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-2 xl:gap-2.5">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : item.href.startsWith("/musicas")
                  ? pathname.startsWith("/musicas")
                  : item.href.startsWith("/biblioteca")
                    ? pathname.startsWith("/biblioteca")
                    : item.href.startsWith("/artigos") && pathname.startsWith("/artigos");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.label}
                aria-label={item.label}
                className={cn(
                  "fc-cut-sm group relative flex items-center gap-2 whitespace-nowrap border px-2.5 py-2 xl:px-3.5 xl:py-1.5 font-display-fc text-lg uppercase tracking-wider transition-all duration-200",
                  item.chaosClass,
                  isActive
                    ? "border-[#f9a62a] bg-[#f9a62a]/15 text-[#f9a62a] shadow-[3px_3px_0_0_rgba(237,0,0,0.65)]"
                    : "border-[#e8e3ce]/15 bg-[#1c1c1c]/80 text-[#e8e3ce]/85 hover:border-[#ed0000] hover:bg-[#ed0000]/15 hover:text-[#e8e3ce] hover:shadow-[3px_3px_0_0_rgba(249,166,42,0.5)]",
                )}
              >
                <Icon
                  weight={isActive ? "fill" : "bold"}
                  className={cn(
                    "h-5 w-5 xl:h-4 xl:w-4 transition-colors",
                    isActive
                      ? "text-[#f9a62a]"
                      : "text-[#e8e3ce]/85 group-hover:text-[#f9a62a] xl:text-[#ed0000] xl:group-hover:text-[#f9a62a]",
                  )}
                  aria-hidden="true"
                />
                <span className="hidden xl:inline">{item.label}</span>
              </Link>
            );
          })}

          <span
            className="mx-1 select-none font-display-fc text-2xl leading-none text-[#ed0000] rotate-6"
            aria-hidden="true"
          >
            /
          </span>

          <a
            href="https://www.facebook.com/groups/farcrybrasil"
            target="_blank"
            rel="noopener noreferrer"
            title="Comunidade Oficial no Facebook"
            aria-label="Comunidade Oficial no Facebook"
            className="fc-cut-sm inline-flex rotate-[1.4deg] items-center gap-2 whitespace-nowrap bg-[#f9a62a] px-2.5 py-2 xl:px-4 xl:py-1.5 font-display-fc text-lg uppercase tracking-wider text-[#141414] shadow-[3px_3px_0_0_#ed0000] transition-all duration-200 hover:-rotate-[0.8deg] hover:-translate-y-0.5 hover:bg-[#ed0000] hover:text-white hover:shadow-[3px_3px_0_0_#f9a62a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a62a]"
          >
            <FacebookIcon className="h-5 w-5 xl:h-4 xl:w-4" />
            <span className="hidden xl:inline">Comunidade</span>
            <ArrowUpRight weight="bold" className="hidden h-4 w-4 xl:inline-block" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile Drawer */}
        <div className="md:hidden">
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Abrir menu de navegação"
                className="fc-cut-sm inline-flex h-11 w-11 -rotate-1 items-center justify-center border border-[#f9a62a]/40 bg-[#1c1c1c] text-[#e8e3ce] transition-all hover:rotate-0 hover:border-[#f9a62a] hover:text-[#f9a62a]"
              >
                <List className="h-6 w-6" aria-hidden="true" />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm" />
              <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-72 max-w-[85vw] flex-col border-l-2 border-[#f9a62a]/30 bg-[#141414] p-6 shadow-2xl focus:outline-none">
                <div className="flex items-center justify-between border-b border-[#e8e3ce]/10 pb-4">
                  <Dialog.Title className="font-display-fc text-2xl uppercase tracking-wider text-[#f9a62a]">
                    Far Cry Brasil
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Fechar menu"
                      className="fc-cut-sm inline-flex h-10 w-10 items-center justify-center border border-[#e8e3ce]/15 bg-[#1c1c1c] text-[#e8e3ce]/80 hover:border-[#ed0000] hover:text-[#ed0000]"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <nav className="mt-6 flex flex-col gap-3" aria-label="Menu mobile">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "fc-cut-sm flex min-h-[40px] items-center gap-2.5 border border-[#e8e3ce]/15 bg-[#1c1c1c] px-3.5 py-2 font-display-fc text-lg uppercase tracking-wider text-[#e8e3ce]/90 transition-all hover:border-[#f9a62a] hover:text-[#f9a62a]",
                          item.chaosClass,
                        )}
                      >
                        <Icon className="h-4 w-4 text-[#f9a62a]" aria-hidden="true" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}

                  <a
                    href="https://www.facebook.com/groups/farcrybrasil"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="fc-cut-sm mt-3 flex min-h-[40px] rotate-1 items-center justify-center gap-2 bg-[#f9a62a] px-4 py-2 font-display-fc text-lg uppercase tracking-wider text-[#141414] shadow-[3px_3px_0_0_#ed0000] transition-colors hover:bg-[#ed0000] hover:text-white"
                  >
                    <FacebookIcon className="h-4 w-4" />
                    <span>Grupo Oficial no Facebook</span>
                  </a>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
