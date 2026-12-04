import type { Metadata } from "next";
import LibraryHub from "@/components/books/LibraryHub";

export const metadata: Metadata = {
  title: "Biblioteca Far Cry — Livros, HQs, Mangá, Artbooks e Guias Oficiais",
  description:
    "Acervo completo das publicações oficiais da franquia Far Cry: romances, quadrinhos (Rite of Passage, Esperanza's Tears, Cull the Herd), artbooks, itens de colecionador e guias estratégicos.",
};

export default function BibliotecaPage() {
  return <LibraryHub />;
}
