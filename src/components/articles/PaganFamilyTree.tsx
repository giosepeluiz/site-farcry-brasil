"use client";

import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  Skull,
  Heart,
  LinkSimple,
  MagnifyingGlassPlus,
  X,
  Info,
} from "@phosphor-icons/react";
import SmartPicture from "@/components/SmartPicture";
import { cn } from "@/lib/utils";

interface LightboxPortrait {
  src: string;
  name: string;
  role: string;
  aiNotice?: string;
}

interface TreeNodeProps {
  name: string;
  role: string;
  initials: string;
  avatar?: string;
  aiNotice?: string;
  relationTag?: string;
  note: string;
  accent?: "gold" | "red" | "cream" | "pink" | "cyan";
  highlight?: boolean;
  fateBadge?: string;
  onOpenLightbox?: (portrait: LightboxPortrait) => void;
}

const accentStyles: Record<
  NonNullable<TreeNodeProps["accent"]>,
  { border: string; ring: string; tagBg: string; tagText: string; badgeText: string }
> = {
  gold: {
    border: "border-[#f9a62a]/60",
    ring: "border-[#f9a62a]",
    tagBg: "bg-[#f9a62a]",
    tagText: "text-[#141414]",
    badgeText: "text-[#f9a62a]",
  },
  red: {
    border: "border-[#ed0000]/65",
    ring: "border-[#ed0000]",
    tagBg: "bg-[#ed0000]",
    tagText: "text-white",
    badgeText: "text-[#ff6b6b]",
  },
  pink: {
    border: "border-[#ec4899]/65",
    ring: "border-[#ec4899]",
    tagBg: "bg-[#ec4899]",
    tagText: "text-white",
    badgeText: "text-[#f472b6]",
  },
  cyan: {
    border: "border-[#06b6d4]/55",
    ring: "border-[#06b6d4]",
    tagBg: "bg-[#06b6d4]",
    tagText: "text-[#0a0a0a]",
    badgeText: "text-[#22d3ee]",
  },
  cream: {
    border: "border-[#e8e3ce]/30",
    ring: "border-[#e8e3ce]/70",
    tagBg: "bg-[#e8e3ce]",
    tagText: "text-[#141414]",
    badgeText: "text-[#e8e3ce]/85",
  },
};

function TreeNodeCard({
  name,
  role,
  initials,
  avatar,
  aiNotice,
  relationTag,
  note,
  accent = "cream",
  highlight = false,
  fateBadge,
  onOpenLightbox,
}: TreeNodeProps) {
  const s = accentStyles[accent];

  return (
    <div
      className={cn(
        "fc-cut-sm relative flex h-full flex-col items-center border bg-[#161618] p-4 text-center shadow-lg transition-transform duration-200 hover:-translate-y-0.5",
        s.border,
        highlight && "ring-1 ring-[#f9a62a]/40 shadow-[0_0_24px_rgba(249,166,42,0.12)]",
      )}
    >
      {relationTag && (
        <span
          className={cn(
            "mb-2.5 inline-block -rotate-1 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-widest",
            s.tagBg,
            s.tagText,
          )}
        >
          {relationTag}
        </span>
      )}

      {/* Portrait Circle (Clickable Lightbox when avatar exists, or Tactical Placeholder) */}
      {avatar ? (
        <button
          type="button"
          onClick={() =>
            onOpenLightbox?.({
              src: avatar,
              name,
              role,
              aiNotice,
            })
          }
          aria-label={`Ampliar retrato de ${name}`}
          className={cn(
            "group relative flex h-16 w-16 shrink-0 cursor-zoom-in items-center justify-center overflow-hidden rounded-full border-2 bg-[#101012] shadow-md transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a62a] sm:h-[72px] sm:w-[72px]",
            s.ring,
          )}
        >
          <SmartPicture
            src={avatar}
            alt={name}
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-110"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/55 text-[#f9a62a] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            <MagnifyingGlassPlus weight="bold" className="h-5 w-5" />
          </span>
        </button>
      ) : (
        <div
          className={cn(
            "relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 bg-[#101012] shadow-md sm:h-[72px] sm:w-[72px]",
            s.ring,
          )}
        >
          <div className="flex flex-col items-center justify-center text-center">
            <span className={cn("font-display-fc text-xl leading-none tracking-wider", s.badgeText)}>
              {initials}
            </span>
            <span className="mt-0.5 text-[8px] font-bold uppercase tracking-widest text-[#e8e3ce]/35">
              Foto
            </span>
          </div>
        </div>
      )}

      <h4 className="font-display-fc mt-2.5 text-xl leading-none tracking-wide text-[#e8e3ce] sm:text-2xl">
        {name}
      </h4>
      <span className={cn("mt-1 text-[10px] font-extrabold uppercase tracking-wider", s.badgeText)}>
        {role}
      </span>

      <p className="mt-2 flex-1 text-xs leading-relaxed text-[#e8e3ce]/75">{note}</p>

      {fateBadge && (
        <span className="mt-3 inline-flex items-center gap-1 border border-[#ed0000]/40 bg-[#ed0000]/12 px-2 py-0.5 text-[10px] font-bold text-[#ff8b8b]">
          <Skull weight="fill" className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>{fateBadge}</span>
        </span>
      )}
    </div>
  );
}

export default function PaganFamilyTree() {
  const [lightbox, setLightbox] = useState<LightboxPortrait | null>(null);

  return (
    <section
      aria-label="Árvore Genealógica de Pagan Min e Família Ghale"
      className="fc-cut relative overflow-hidden border-2 border-[#f9a62a]/40 bg-[#111113] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.75)] sm:p-6 lg:p-8"
    >
      {/* Subtle Tactical Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(#f9a62a 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 space-y-8">
        {/* Clean Header */}
        <div className="border-b border-[#e8e3ce]/12 pb-4">
          <h3 className="font-display-fc text-3xl leading-none text-[#e8e3ce] sm:text-4xl">
            Linhagem <span className="text-[#f9a62a]">Min &amp; Ghale</span>
          </h3>
        </div>

        {/* ==================== GERAÇÃO 1: ORIGEM EM HONG KONG ==================== */}
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <span className="shrink-0 whitespace-nowrap bg-[#f9a62a] px-2 py-0.5 font-display-fc text-sm tracking-wider text-[#141414]">
              GERAÇÃO 1
            </span>
            <span className="min-w-0 flex-1 text-[11px] font-extrabold uppercase leading-snug tracking-wider text-[#e8e3ce]/65 sm:text-xs sm:tracking-widest">
              Origem nas Tríades de Hong Kong
            </span>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="min-w-0">
              <TreeNodeCard
                name="Gang Min"
                initials="GM"
                avatar="/images/articles/pagan-min/portraits/gang-min.jpg"
                role="Chefe da Tríade • Triângulo Dourado"
                relationTag="Pai de Pagan Min"
                accent="cream"
                onOpenLightbox={setLightbox}
                note="Líder criminoso tradicional em Hong Kong. Desprezava a vaidade do filho e também acolheu a órfã Yuma Lau após a morte dos pais dela."
                fateBadge="Assassinado pelo próprio filho, Pagan Min"
              />
            </div>

            {/* Marriage / Union Connector (desktop/tablet only) */}
            <div className="hidden md:flex md:flex-col md:items-center md:justify-center md:gap-1 md:self-center md:py-1">
              <div className="h-0.5 w-8 bg-[#f9a62a]/70" aria-hidden="true" />
              <span className="inline-flex items-center gap-1 border border-[#f9a62a]/40 bg-[#19191b] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#f9a62a]">
                <LinkSimple weight="bold" className="h-3 w-3" aria-hidden="true" />
                Pais
              </span>
            </div>

            <div className="min-w-0">
              <TreeNodeCard
                name="Mãe de Pagan Min"
                initials="UK"
                avatar="/images/articles/pagan-min/portraits/mae-pagan-min.jpg"
                role="Expatriada Britânica em Hong Kong"
                relationTag="Mãe Biológica"
                accent="pink"
                aiNotice="Não existe imagem oficial desta personagem no cânone da franquia. Esta arte foi gerada por IA com base na descrição histórica de Far Cry 4 e Far Cry 6: Pagan: Control."
                onOpenLightbox={setLightbox}
                note="Mulher britânica de nome não revelado no cânone. Pagan era muito apegado a ela; seu famoso terno rosa é uma homenagem direta à mãe."
              />
            </div>
          </div>

          {/* Dead-center downward stem directly beneath the Pais connector (desktop/tablet only) */}
          <div className="hidden md:flex md:flex-col md:items-center">
            <div className="h-5 w-0.5 bg-gradient-to-b from-[#f9a62a] to-[#ec4899]" aria-hidden="true" />
            <span className="border border-[#f9a62a]/40 bg-[#1a1a1d] px-3 py-1 text-center text-[10px] font-extrabold uppercase tracking-wider text-[#f9a62a]">
              ↓ Filho biológico: Pagan Min
            </span>
            <div className="h-5 w-0.5 bg-gradient-to-b from-[#ec4899] to-[#ec4899]/60" aria-hidden="true" />
          </div>
        </div>

        {/* ==================== GERAÇÃO 2: O CONFLITO EM KYRAT ==================== */}
        <div className="space-y-4 border-t border-[#e8e3ce]/12 pt-6 md:border-t-0 md:pt-0">
          <div className="flex items-center gap-2.5">
            <span className="shrink-0 whitespace-nowrap bg-[#ed0000] px-2 py-0.5 font-display-fc text-sm tracking-wider text-white">
              GERAÇÃO 2
            </span>
            <span className="min-w-0 flex-1 text-[11px] font-extrabold uppercase leading-snug tracking-wider text-[#e8e3ce]/65 sm:text-xs sm:tracking-widest">
              O Triângulo em Kyrat
            </span>
          </div>

          {/* Main 3-Card Row: Mohan Ghale — Ishwari Ghale — Pagan Min */}
          <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-2">
            <div className="min-w-0">
              <TreeNodeCard
                name="Mohan Ghale"
                initials="MG"
                avatar="/images/articles/pagan-min/portraits/mohan-ghale.jpg"
                role="Fundador do Caminho Dourado"
                relationTag="Pai de Ajay"
                accent="gold"
                onOpenLightbox={setLightbox}
                note="Casou-se com Ishwari em 1981 (casamento arranjado) e a enviou como espiã ao palácio de Pagan. Ao descobrir a traição, assassinou a bebê Lakshmana."
                fateBadge="Morto por Ishwari em retaliação"
              />
            </div>

            {/* Connector Mohan <-> Ishwari (desktop/tablet only) */}
            <div className="hidden md:flex md:flex-col md:items-center md:justify-center md:gap-1 md:self-center md:py-1">
              <span className="text-center text-[9px] font-extrabold uppercase tracking-wider text-[#f9a62a]">
                Casados (1981)
              </span>
              <div className="h-0.5 w-12 bg-[#f9a62a]" aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <TreeNodeCard
                name="Ishwari Ghale"
                initials="IG"
                avatar="/images/articles/pagan-min/portraits/ishwari-ghale.jpg"
                role="Ex-Tarun Matara • Mãe de Ajay & Lakshmana"
                relationTag="Eixo Central"
                accent="gold"
                highlight
                onOpenLightbox={setLightbox}
                note="Enviada como espiã por Mohan, apaixonou-se por Pagan Min. Após Mohan matar Lakshmana, matou o marido e fugiu para os EUA com Ajay aos 3 anos."
                fateBadge="Morreu de câncer nos EUA (pediu retorno a Lakshmana)"
              />
            </div>

            {/* Connector Ishwari <-> Pagan (desktop/tablet only) */}
            <div className="hidden md:flex md:flex-col md:items-center md:justify-center md:gap-1 md:self-center md:py-1">
              <span className="inline-flex flex-col items-center gap-0.5 text-center text-[9px] font-extrabold uppercase tracking-wider text-[#f472b6]">
                <Heart weight="fill" className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Romance</span>
              </span>
              <div className="h-0.5 w-12 bg-[#ec4899]" aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <TreeNodeCard
                name="Pagan Min"
                initials="PM"
                avatar="/images/articles/pagan-min/portraits/pagan-min.jpg"
                role="Rei Autoproclamado de Kyrat"
                relationTag="Pai de Lakshmana"
                accent="pink"
                highlight
                onOpenLightbox={setLightbox}
                note="Amava Ishwari e Lakshmana. A perda das duas moldou seu reinado brutal e sua relação paternal e ambígua com Ajay."
              />
            </div>
          </div>

          {/* Descending Connectors to Generation 3 — desktop/tablet only */}
          <div className="hidden md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-3 md:pt-1">
            <div className="flex flex-col items-center">
              <div className="h-5 w-0.5 bg-[#f9a62a]" aria-hidden="true" />
              <span className="border border-[#f9a62a]/40 bg-[#1a1a1d] px-2.5 py-0.5 text-center text-[10px] font-extrabold uppercase tracking-wider text-[#f9a62a]">
                ↓ Filho de Mohan + Ishwari
              </span>
              <div className="h-4 w-0.5 bg-[#f9a62a]" aria-hidden="true" />
            </div>

            <div
              className="flex flex-col items-center justify-center invisible"
              aria-hidden="true"
            >
              <span className="px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider">
                Meio-irmãos
              </span>
            </div>

            <div className="flex flex-col items-center">
              <div className="h-5 w-0.5 bg-[#ec4899]" aria-hidden="true" />
              <span className="border border-[#ec4899]/40 bg-[#1a1a1d] px-2.5 py-0.5 text-center text-[10px] font-extrabold uppercase tracking-wider text-[#f472b6]">
                ↓ Filha de Ishwari + Pagan
              </span>
              <div className="h-4 w-0.5 bg-[#ec4899]" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* ==================== GERAÇÃO 3: OS FILHOS (MEIO-IRMÃOS) ==================== */}
        <div className="space-y-3 border-t border-[#e8e3ce]/12 pt-6 md:border-t-0 md:pt-0">
          <div className="flex items-center gap-2.5">
            <span className="shrink-0 whitespace-nowrap bg-[#e8e3ce] px-2 py-0.5 font-display-fc text-sm tracking-wider text-[#141414]">
              GERAÇÃO 3
            </span>
            <span className="min-w-0 flex-1 text-[11px] font-extrabold uppercase leading-snug tracking-wider text-[#e8e3ce]/65 sm:text-xs sm:tracking-widest">
              Os Filhos de Ishwari Ghale
            </span>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="min-w-0">
              <TreeNodeCard
                name="Ajay Ghale"
                initials="AG"
                avatar="/images/articles/pagan-min/portraits/ajay-ghale.jpg"
                role="Protagonista de Far Cry 4"
                relationTag="Filho Legítimo (Ghale)"
                accent="gold"
                highlight
                onOpenLightbox={setLightbox}
                note='Fugiu com a mãe para os EUA aos 3 anos. Retorna adulto a Kyrat para cumprir o desejo final de Ishwari, achando que "Lakshmana" era um local.'
              />
            </div>

            {/* Sibling Connector (desktop/tablet only) */}
            <div className="hidden md:flex md:flex-col md:items-center md:justify-center md:gap-1 md:self-center md:py-1">
              <div
                className="h-0.5 w-10 border-t-2 border-dashed border-[#06b6d4]"
                aria-hidden="true"
              />
              <span className="border border-[#06b6d4]/50 bg-[#06b6d4]/15 px-2.5 py-0.5 text-center text-[9px] font-extrabold uppercase tracking-wider text-[#22d3ee]">
                Meio-irmãos
              </span>
            </div>

            <div className="min-w-0">
              <TreeNodeCard
                name="Lakshmana Min"
                initials="LM"
                avatar="/images/articles/pagan-min/portraits/lakshmana-min.jpg"
                role="Bebê Filha de Ishwari & Pagan"
                relationTag="Santuário no Palácio Real"
                accent="pink"
                onOpenLightbox={setLightbox}
                note="Cerca de 1 ano de idade quando a tragédia aconteceu. Suas cinzas descansam em um santuário reservado, exatamente onde Ajay deve deixar as de Ishwari."
                fateBadge="Morta ainda bebê por Mohan Ghale"
              />
            </div>
          </div>
        </div>

        {/* Companion Cards: Yuma Lau (Adoptive Sister) & Bhadra (Tarun Matara) */}
        <div className="space-y-3 border-t border-[#e8e3ce]/12 pt-6 md:border-t-0 md:pt-0">
          {/* Yuma Lau Card */}
          <div className="fc-cut-sm space-y-2.5 border border-[#06b6d4]/40 border-l-4 border-l-[#06b6d4] bg-[#18181b] p-4 sm:p-5">
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: "/images/articles/pagan-min/portraits/yuma-lau.jpg",
                    name: "Yuma Lau",
                    role: "General da Guarda Real • Irmã Adotiva de Pagan Min",
                  })
                }
                aria-label="Ampliar retrato de Yuma Lau"
                className="group relative h-14 w-14 shrink-0 cursor-zoom-in overflow-hidden rounded-full border-2 border-[#06b6d4] bg-[#101012] shadow-md transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a62a] sm:h-16 sm:w-16"
              >
                <SmartPicture
                  src="/images/articles/pagan-min/portraits/yuma-lau.jpg"
                  alt="Yuma Lau"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-110"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/55 text-[#f9a62a] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <MagnifyingGlassPlus weight="bold" className="h-5 w-5" />
                </span>
              </button>
              <div>
                <span className="block text-[10px] font-extrabold uppercase tracking-widest text-[#22d3ee]/85">
                  Vínculo Adotivo • Hong Kong &amp; Kyrat
                </span>
                <h4 className="font-display-fc text-2xl leading-none tracking-wide text-[#22d3ee]">
                  Yuma Lau (Irmã Adotiva de Pagan Min)
                </h4>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#e8e3ce]/85 sm:text-sm">
              Após seus pais (ligados às Tríades de Hong Kong) serem mortos em uma operação
              policial, <strong className="text-[#e8e3ce]">Gang Min</strong> a acolheu por uma
              dívida de honra. Yuma cresceu ao lado de <strong className="text-[#e8e3ce]">Pagan Min</strong>{" "}
              como irmã de criação, tornou-se general da Guarda Real em Kyrat e nutria rancor profundo
              por <strong className="text-[#e8e3ce]">Ishwari</strong> por &quot;amolecer&quot; o irmão.
            </p>
          </div>

          {/* Cultural Connection Card: Bhadra / Tarun Matara */}
          <div className="fc-cut-sm space-y-2.5 border border-[#f9a62a]/35 border-l-4 border-l-[#f9a62a] bg-[#18181b] p-4 sm:p-5">
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: "/images/articles/pagan-min/portraits/bhadra.jpg",
                    name: "Bhadra",
                    role: "Tarun Matara • Ligação Espiritual em Kyrat",
                  })
                }
                aria-label="Ampliar retrato de Bhadra"
                className="group relative h-14 w-14 shrink-0 cursor-zoom-in overflow-hidden rounded-full border-2 border-[#f9a62a] bg-[#101012] shadow-md transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a62a] sm:h-16 sm:w-16"
              >
                <SmartPicture
                  src="/images/articles/pagan-min/portraits/bhadra.jpg"
                  alt="Bhadra"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-110"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/55 text-[#f9a62a] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <MagnifyingGlassPlus weight="bold" className="h-5 w-5" />
                </span>
              </button>
              <div>
                <span className="block text-[10px] font-extrabold uppercase tracking-widest text-[#f9a62a]/80">
                  Ligação Espiritual • Kyrat
                </span>
                <h4 className="font-display-fc text-2xl leading-none tracking-wide text-[#f9a62a]">
                  Bhadra &amp; a Linhagem Tarun Matara
                </h4>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#e8e3ce]/85 sm:text-sm">
              Bhadra não possui parentesco sanguíneo direto com a família Ghale, mas ocupa em{" "}
              <strong className="text-[#e8e3ce]">Far Cry 4</strong> o mesmo título místico que{" "}
              <strong className="text-[#e8e3ce]">Ishwari</strong> teve na juventude: a{" "}
              <em>Tarun Matara</em> (encarnação viva da deusa Kyra), centro da disputa moral entre{" "}
              <strong className="text-[#e8e3ce]">Sabal</strong> e{" "}
              <strong className="text-[#e8e3ce]">Amita</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Accessible Portrait Lightbox Modal */}
      <Dialog.Root open={lightbox !== null} onOpenChange={(o) => !o && setLightbox(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md" />
          <Dialog.Content className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 focus:outline-none">
            <Dialog.Title className="sr-only">
              {lightbox?.name ?? "Retrato ampliado"}
            </Dialog.Title>

            {lightbox && (
              <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col items-center">
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Fechar retrato ampliado"
                  className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e8e3ce]/25 bg-[#1c1c1c] text-[#e8e3ce] transition-colors hover:border-[#f9a62a] hover:text-[#f9a62a]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>

                <SmartPicture
                  src={lightbox.src}
                  alt={lightbox.name}
                  loading="eager"
                  className="max-h-[70vh] w-auto"
                  imgClassName="max-h-[70vh] w-auto rounded-xl border border-[#f9a62a]/35 object-contain shadow-2xl"
                />

                <div className="mt-4 flex max-w-lg flex-col items-center gap-1.5 text-center">
                  <h4 className="font-display-fc text-2xl leading-none text-[#e8e3ce] sm:text-3xl">
                    {lightbox.name}
                  </h4>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#f9a62a]">
                    {lightbox.role}
                  </span>

                  {lightbox.aiNotice && (
                    <div className="mt-2 inline-flex items-start gap-2 rounded-lg border border-[#ec4899]/40 bg-[#ec4899]/10 px-3.5 py-2 text-left text-xs leading-relaxed text-[#e8e3ce]/90">
                      <Info weight="fill" className="mt-0.5 h-4 w-4 shrink-0 text-[#f472b6]" aria-hidden="true" />
                      <span>{lightbox.aiNotice}</span>
                    </div>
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
