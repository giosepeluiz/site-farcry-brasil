import React from "react";
import { ArrowUpRight, Info, ShoppingBag, Sparkle } from "@phosphor-icons/react/dist/ssr";
import type { GameAvailability, StoreProvider } from "@/types/game";
import {
  PlayStationIcon,
  SteamIcon,
  UbisoftIcon,
  XboxIcon,
} from "@/components/BrandIcons";

const storeMeta: Record<
  StoreProvider,
  { icon: React.ComponentType<{ className?: string }>; hoverClass: string }
> = {
  steam: {
    icon: SteamIcon,
    hoverClass: "hover:border-[#66c0f4] hover:bg-[#1b2838]/80",
  },
  ubisoft: {
    icon: UbisoftIcon,
    hoverClass: "hover:border-[#0070ff] hover:bg-[#0070ff]/20",
  },
  playstation: {
    icon: PlayStationIcon,
    hoverClass: "hover:border-[#006fcd] hover:bg-[#006fcd]/20",
  },
  xbox: {
    icon: XboxIcon,
    hoverClass: "hover:border-[#107c10] hover:bg-[#107c10]/25",
  },
};

export default function StoreSection({ availability }: { availability: GameAvailability }) {
  return (
    <section
      id="onde-comprar"
      aria-labelledby="onde-comprar-heading"
      style={{ borderLeftColor: "var(--game-accent)" }}
      className="fc-cut scroll-mt-24 border-l-4 bg-[#1c1c1c] p-5 shadow-xl sm:p-6"
    >
      <div className="mb-4 flex items-center gap-3">
        <span
          className="fc-cut-sm flex h-10 w-10 items-center justify-center text-[#141414]"
          style={{ backgroundColor: "var(--game-accent)" }}
        >
          <ShoppingBag weight="fill" className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2
            id="onde-comprar-heading"
            className="font-display-fc text-3xl leading-none text-[#e8e3ce]"
          >
            Onde Comprar
          </h2>
          <p className="mt-0.5 text-xs text-[#e8e3ce]/60">Lojas digitais oficiais (Brasil)</p>
        </div>
      </div>

      {availability.stores.length > 0 ? (
        <div className="space-y-2.5">
          {availability.stores.map((store) => {
            const meta = storeMeta[store.provider];
            const Icon = meta.icon;
            return (
              <a
                key={`${store.provider}-${store.label}`}
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`fc-cut-sm flex min-h-[42px] items-center justify-between gap-3 border border-[#e8e3ce]/15 bg-[#141414] px-3.5 py-2 text-xs font-bold text-[#e8e3ce] transition-all hover:-translate-y-0.5 sm:min-h-[48px] sm:px-4 sm:py-3 sm:text-sm ${meta.hoverClass}`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 shrink-0 text-[#f9a62a]" />
                  <div>
                    <span className="block leading-tight">{store.label}</span>
                    {store.editionNote && (
                      <span className="block text-[11px] font-normal text-[#e8e3ce]/60">
                        {store.editionNote}
                      </span>
                    )}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#f9a62a]" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      ) : (
        <div className="fc-cut-sm border border-[#e8e3ce]/15 bg-[#141414] p-4 text-sm text-[#e8e3ce]/80">
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#f9a62a]" aria-hidden="true" />
            <div>
              <p className="font-bold text-[#e8e3ce]">
                {availability.status === "arcade"
                  ? "Exclusivo de Arcade (Fliperama)"
                  : availability.status === "vr-venue"
                    ? "Experiência Presencial em VR"
                    : "Título Clássico / Fora de Catálogo Digital"}
              </p>
              {availability.note && (
                <p className="mt-1 text-xs leading-relaxed text-[#e8e3ce]/65">
                  {availability.note}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {availability.note && availability.stores.length > 0 && (
        <p className="mt-3 text-xs leading-relaxed text-[#e8e3ce]/65">{availability.note}</p>
      )}

      {availability.subscriptions && availability.subscriptions.length > 0 && (
        <div className="mt-4 border-t border-[#e8e3ce]/12 pt-4">
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#f9a62a]">
            <Sparkle weight="fill" className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Também incluso em assinaturas</span>
          </p>
          <div className="flex flex-wrap gap-1.5">
            {availability.subscriptions.map((sub) => (
              <span
                key={sub}
                className="border border-[#f9a62a]/35 bg-[#f9a62a]/10 px-2.5 py-1 text-[11px] font-bold text-[#e8e3ce]"
              >
                {sub}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
