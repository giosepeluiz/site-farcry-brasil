import type { Metadata } from "next";
import SoundtracksHub from "@/components/songs/SoundtracksHub";

export const metadata: Metadata = {
  title: "Trilhas Sonoras Oficiais",
  description:
    "Ouça todas as trilhas sonoras oficiais, rádios e álbuns de DLCs da franquia Far Cry no Spotify, Deezer, YouTube e Apple Music.",
};

export default function MusicasPage() {
  return <SoundtracksHub />;
}
