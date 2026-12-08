import type { Metadata } from "next";
import ArticlesHub from "@/components/articles/ArticlesHub";

export const metadata: Metadata = {
  title: "Artigos & Curiosidades",
  description:
    "Artigos especiais, árvores genealógicas, lore detalhada, notícias e curiosidades verificadas nas fontes oficiais da franquia Far Cry.",
};

export default function ArtigosPage() {
  return <ArticlesHub />;
}
