# 🔥 FAR CRY BRASIL — Comunidade Oficial (`farcry.arqueirover.de`)

Portal oficial da **Comunidade de Far Cry Brasil** (grupo oficial no Facebook), totalmente repaginado em **2026** com estética editorial cinematográfica inspirada no caos da franquia, reunindo a linha do tempo completa dos **17 jogos**, dossiês de personagens, trilhas sonoras oficiais e links diretos de onde comprar cada capítulo.

---

## ✨ Funcionalidades Principais

- **🎬 Landing Page Cinematográfica & Parallax:**
  - Hero dinâmico com alternância automática entre 9 títulos icônicos da franquia (*Far Cry, FC2, FC3, Blood Dragon, FC4, Primal, FC5, New Dawn e FC6*) com efeito parallax no scroll.
  - Vitrine **Os Rostos da Loucura** destacando os 6 vilões principais em 4K (carrossel horizontal com snap no mobile).
  - Animações fluidas de entrada/saída (`ScrollReveal`) e micro-interações tipográficas inspiradas na identidade visual da Ubisoft.
- **🗓️ Linha do Tempo Interativa (17 Jogos | 2004–2021):**
  - Cronologia completa incluindo **Far Cry 3: Classic Edition** e **Far Cry VR: Dive into Insanity**.
  - Filtros por categoria (*Todos, Série Principal, Spin-offs e Remasters*) e busca instantânea por jogo, ano, vilão, ambientação ou plataforma.
- **🎮 Páginas Individuais de Jogos (`/game/[uid]`) com Tema Dinâmico:**
  - Cada título aplica automaticamente sua **paleta de cores oficial** (ou o padrão Far Cry Brasil `#f9a62a` / `#ed0000` quando não há cor primária distinta).
  - **Onde Comprar:** links oficiais para **Steam, Ubisoft Connect, PlayStation Store e Xbox Store**, além de selos de assinatura (*Ubisoft+*, *Xbox Game Pass*, *PS Plus Extra*).
  - **Personagens Principais:** biografias detalhadas (baseadas na Far Cry Wiki e nas HQs oficiais *Far Cry: Rite of Passage #1–#3*) acompanhadas por **18 vídeos em loop suave** dos personagens caminhando.
  - **Trailer Local + Galeria Lightbox:** player de trailer otimizado em **WebM (VP9 + Opus)** com fallback em MP4, e galeria de capturas ampliável por teclado/toque.
  - **Capa Oficial + Ficha Técnica + Curiosidades, Finais Secretos e DLCs.**
- **🎵 Hub de Trilhas Sonoras Oficiais (`/musicas`):**
  - Seletor visual de jogos e cards organizados por categoria (*Trilha Oficial, Rádio & Licenciadas, Regiões, DLCs, Faixas em Destaque*) com acesso direto ao **Spotify, Deezer, YouTube e Apple Music**.
- **⚡ Otimização Moderna de Mídia & Mobile-First:**
  - **133 imagens convertidas para JPEG XL (`.jxl`)** (`128,3 MB → 19,7 MB`, **-84,7%**) servidas via `<picture>` com **fallback automático para JPEG/PNG**.
  - **16 trailers convertidos para WebM (VP9 + Opus)** com fallback em MP4 e **18 vídeos de personagens** leves em WebM.
  - Experiência adaptada a fundo para telas mobile (375px+) e respeito a `prefers-reduced-motion`.

---

## 🛠️ Tecnologias Utilizadas

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router) + [React 19](https://react.dev/) + [TypeScript 5](https://www.typescriptlang.org/)
- **Estilização & UI:** [Tailwind CSS](https://tailwindcss.com/) + [Radix UI](https://www.radix-ui.com/) + [Phosphor Icons](https://phosphoricons.com/)
- **Tipografia:** `TitlingGothicFB Comp` (display) + `Inter` (leitura)
- **Mídia Otimizada:** JPEG XL (`.jxl`) com backup `.jpg`/`.png` e WebM (VP9/Opus) com backup `.mp4`

---

## 🚀 Como Rodar Localmente

```bash
# Instalar dependências
yarn install

# Rodar servidor de desenvolvimento
yarn dev

# Verificar tipagem TypeScript
yarn typecheck

# Build de produção
yarn build
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

---

## 🤝 Comunidade & Contato

- **Grupo Oficial no Facebook:** [facebook.com/groups/farcrybrasil](https://www.facebook.com/groups/farcrybrasil)
- **Sugestões e contribuições:** **farcry@arqueirover.de**

> *Desenvolvido com ❤️ por **Giosepe Luiz** para a Comunidade Oficial de Far Cry Brasil. Far Cry® é marca registrada da Ubisoft Entertainment.*
