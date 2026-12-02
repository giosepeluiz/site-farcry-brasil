import type { Metadata } from "next";
import { games, getGameByUid } from "@/data/games";
import SoundtracksHub from "@/components/songs/SoundtracksHub";

export function generateStaticParams() {
  return games
    .filter((g) => g.hasSongs && !g.songsGameId)
    .map((g) => ({ slug: g.uid }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameByUid(slug);
  if (!game) return { title: "Trilhas Sonoras Oficiais" };
  return {
    title: `Trilha Sonora — ${game.title}`,
    description: `Ouça a trilha sonora oficial, rádios e DLCs de ${game.title} no Spotify, Deezer, YouTube e Apple Music.`,
  };
}

export default async function MusicasByGamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <SoundtracksHub initialSlug={slug} />;
}
