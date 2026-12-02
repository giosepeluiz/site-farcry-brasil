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
  ArrowUpRight,
} from "@phosphor-icons/react";
import { FacebookIcon } from "@/components/BrandIcons";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Início", href: "/", icon: House },
  { label: "Linha do Tempo", href: "/#timeline", icon: ClockCounterClockwise },
  { label: "Trilhas Sonoras", href: "/musicas", icon: MusicNotes },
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

        {/* Desktop Nav */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : item.href.startsWith("/musicas") && pathname.startsWith("/musicas");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-fc-yellow/15 text-fc-yellow"
                    : "text-fc-cream/80 hover:bg-white/5 hover:text-fc-cream",
                )}
              >
                <Icon weight={isActive ? "fill" : "regular"} className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="mx-2 h-5 w-px bg-fc-cream/15" aria-hidden="true" />

          <a
            href="https://www.facebook.com/groups/farcrybrasil"
            target="_blank"
            rel="noopener noreferrer"
            className="fc-cut-sm inline-flex items-center gap-2 bg-[#f9a62a] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#1c1c1c] transition-colors hover:bg-[#ed0000] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a62a]"
          >
            <FacebookIcon className="h-4 w-4" />
            <span>Comunidade</span>
            <ArrowUpRight weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile Drawer */}
        <div className="md:hidden">
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Abrir menu de navegação"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-fc-cream/15 bg-fc-surface text-fc-cream transition-colors hover:border-fc-yellow/50 hover:text-fc-yellow"
              >
                <List className="h-6 w-6" aria-hidden="true" />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm" />
              <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-72 max-w-[85vw] flex-col border-l border-fc-cream/10 bg-fc-surface p-6 shadow-2xl focus:outline-none">
                <div className="flex items-center justify-between border-b border-fc-cream/10 pb-4">
                  <Dialog.Title className="font-display-fc text-2xl text-fc-yellow">
                    Far Cry Brasil
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Fechar menu"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-md text-fc-cream/80 hover:bg-white/10 hover:text-fc-cream"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <nav className="mt-6 flex flex-col gap-2" aria-label="Menu mobile">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[44px] items-center gap-3 rounded-lg px-3.5 py-2.5 text-base font-medium text-fc-cream/90 hover:bg-white/5 hover:text-fc-yellow"
                      >
                        <Icon className="h-5 w-5 text-fc-yellow" aria-hidden="true" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}

                  <a
                    href="https://www.facebook.com/groups/farcrybrasil"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="mt-4 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-fc-yellow px-4 py-3 text-sm font-bold text-fc-bg transition-colors hover:bg-[#ffba4d]"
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
