export type BookCategory = "romance" | "hq" | "colecionador" | "guia";

export interface BookIssue {
  label: string;
  title: string;
  cover: string;
  year?: string;
  creators?: string;
  isbn?: string;
  synopsis?: string;
  highlights?: string[];
}

export interface BookItem {
  id: string;
  title: string;
  subtitle?: string;
  category: BookCategory;
  year: string;
  publisher: string;
  creators: string;
  language: string;
  isbn?: string;
  rarity?: string;
  isLandscape?: boolean;
  cover: string;
  issues?: BookIssue[];
  synopsis: string;
  highlights?: string[];
  relatedGameUids: string[];
  buyUrl?: string;
}

export const bookCategoryMeta: Record<
  BookCategory,
  { label: string; shortLabel: string; accent: string; badgeBg: string; badgeText: string }
> = {
  romance: {
    label: "Romances & Novels",
    shortLabel: "Romance",
    accent: "#f9a62a",
    badgeBg: "#f9a62a",
    badgeText: "#141414",
  },
  hq: {
    label: "HQs, Graphic Novels & Mangá",
    shortLabel: "HQ / Mangá",
    accent: "#ed0000",
    badgeBg: "#ed0000",
    badgeText: "#ffffff",
  },
  colecionador: {
    label: "Artbooks & Edições de Colecionador",
    shortLabel: "Colecionador",
    accent: "#f9a62a",
    badgeBg: "#2a2112",
    badgeText: "#f9a62a",
  },
  guia: {
    label: "Guias Oficiais de Estratégia",
    shortLabel: "Guia Oficial",
    accent: "#e8e3ce",
    badgeBg: "#e8e3ce",
    badgeText: "#141414",
  },
};

export const books: BookItem[] = [
  // ======================== ROMANCES / NOVELS ========================
  {
    id: "far-cry-absolution",
    title: "Far Cry: Absolution",
    subtitle: "O romance prelúdio oficial de Far Cry 5",
    category: "romance",
    year: "2018",
    publisher: "Titan Books / Ubisoft",
    creators: "Urban Waite",
    language: "Inglês (sem edição oficial no Brasil)",
    isbn: "978-1785659157",
    cover: "/images/books/livro-01-absolution.jpg",
    synopsis:
      "Ambientado em Hope County, Montana, antes da chegada do delegado em Far Cry 5, o romance acompanha Mary May Fairgrave investigando a morte suspeita de seu pai e o avanço sufocante do culto Projeto no Portão do Éden. Seu destino se cruza com o de William Boyd, um membro veterano da seita que decide arriscar tudo para escapar das garras de Joseph Seed.",
    highlights: [
      "Expande o passado de Mary May Fairgrave (bar Spread Eagle) e da resistência de Fall's End.",
      "Mostra como o culto tomou fazendas, rádios e estradas de Hope County antes dos eventos do jogo.",
    ],
    relatedGameUids: ["farcry-5"],
    buyUrl: "https://www.amazon.com.br/s?k=Far+Cry+Absolution+Urban+Waite",
  },
  {
    id: "far-cry-gotterdammerung",
    title: "Far Cry: Götterdämmerung",
    subtitle: "Romance alemão oficial ligado ao primeiro Far Cry",
    category: "romance",
    year: "2007",
    publisher: "Panini Books (Alemanha)",
    creators: "Michael T. Bhatty",
    language: "Alemão",
    isbn: "978-3833215681",
    rarity: "Edição Europeia Clássica",
    cover: "/images/books/livro-02-gotterdammerung.jpg",
    synopsis:
      "Publicado exclusivamente no mercado alemão como 'Crepúsculo dos Deuses', este thriller militar mergulha nos bastidores conspiratórios e nos experimentos genéticos do universo do primeiro Far Cry, levando o leitor de volta ao clima implacável das ilhas tropicais da Micronésia.",
    highlights: [
      "Primeiro romance oficial licenciado da história da franquia Far Cry.",
      "Escrito pelo autor e game designer alemão Michael T. Bhatty.",
    ],
    relatedGameUids: ["farcry", "fc-classic"],
    buyUrl: "https://www.amazon.com.br/s?k=Far+Cry+Gotterdammerung+Michael+Bhatty",
  },
  {
    id: "far-cry-2-blutige-diamanten",
    title: "Far Cry 2: Blutige Diamanten",
    subtitle: "Diamantes Sangrentos — romance paralelo de Far Cry 2",
    category: "romance",
    year: "2008",
    publisher: "Panini Books (Alemanha)",
    creators: "Michael T. Bhatty",
    language: "Alemão",
    isbn: "978-3833217425",
    rarity: "Edição Europeia Clássica",
    cover: "/images/books/livro-03-blutige-diamanten.jpg",
    synopsis:
      "Ambientado no território africano devastado pela guerra civil de Far Cry 2, 'Diamantes Sangrentos' narra uma trama brutal de mercenários, tráfico de armas, malária e traição no fogo cruzado entre a UFLL e a APR sob a sombra do misterioso traficante conhecido como O Chacal.",
    highlights: [
      "Lançado simultaneamente à estreia de Far Cry 2 em 2008.",
      "Retrata o tom seco, niilista e realista característico do segundo capítulo da série.",
    ],
    relatedGameUids: ["farcry-2"],
    buyUrl: "https://www.amazon.com.br/s?k=Far+Cry+2+Blutige+Diamanten",
  },

  // ======================== HQs, GRAPHIC NOVELS & MANGÁ ========================
  {
    id: "far-cry-rite-of-passage",
    title: "Far Cry: Rite of Passage",
    subtitle: "Minissérie em 3 edições + Encadernado Capa Dura",
    category: "hq",
    year: "2021",
    publisher: "Dark Horse Comics",
    creators: "Bryan Edward Hill (roteiro) • Geraldo Borges (arte — artista brasileiro!)",
    language: "Inglês (sem edição impressa oficial no Brasil)",
    isbn: "978-1506726298",
    rarity: "Primeira HQ Oficial da Franquia",
    cover: "/images/books/livro-04-rite-of-passage-hc.jpg",
    issues: [
      {
        label: "Capa Dura",
        title: "Edição Encadernada — Antón & Diego Castillo",
        cover: "/images/books/livro-04-rite-of-passage-hc.jpg",
        year: "2021",
        creators:
          "Bryan Edward Hill (roteiro) • Geraldo Borges (arte, artista brasileiro) • Michael Atiyeh (cores) • Matt Taylor (capa)",
        isbn: "978-1506726298",
        synopsis:
          "Volume encadernado em capa dura reunindo toda a minissérie de 3 edições. No aniversário de 13 anos de Diego, o ditador Antón Castillo conduz o filho por um rito de passagem sombrio: contar as histórias reais da ascensão e queda de Vaas Montenegro (Far Cry 3), Pagan Min (Far Cry 4) e Joseph Seed (Far Cry 5) como lições implacáveis sobre poder e controle.",
        highlights: [
          "Arte ilustrada pelo quadrinista brasileiro Geraldo Borges.",
          "Edição capa dura completa reunindo as três histórias da minissérie e galeria de capas.",
        ],
      },
      {
        label: "#1 Vaas",
        title: "Edição #1 — A Origem de Vaas Montenegro",
        cover: "/images/books/livro-04-rite-of-passage-01-vaas.jpg",
        year: "Mai/2021",
        creators:
          "Bryan Edward Hill (roteiro) • Geraldo Borges (arte, artista brasileiro) • Michael Atiyeh (cores) • Matt Taylor (capa)",
        synopsis:
          "Lançada em 19 de maio de 2021: ao completar 13 anos, Diego recebe de seu pai, Antón Castillo, a primeira lição sobre como dominar o caos. Antón narra a trajetória psicológica de Vaas Montenegro (Far Cry 3), mostrando sua juventude antes da queda definitiva nas Ilhas Rook.",
        highlights: [
          "Estreia oficial da primeira HQ licenciada da franquia Far Cry pela Dark Horse Comics.",
          "Revela a juventude de Vaas como guerreiro Rakyat antes de ser corrompido por Hoyt Volker.",
        ],
      },
      {
        label: "#2 Pagan",
        title: "Edição #2 — A Ascensão de Pagan Min",
        cover: "/images/books/livro-04-rite-of-passage-02-pagan.jpg",
        year: "Jun/2021",
        creators:
          "Bryan Edward Hill (roteiro) • Geraldo Borges (arte, artista brasileiro) • Michael Atiyeh (cores) • Matt Taylor (capa)",
        synopsis:
          "Lançada em 30 de junho de 2021: dando sequência aos ensinamentos de aniversário, Antón leva Diego para o passado de Pagan Min (Far Cry 4), desde sua vida brutal nas Tríades de Hong Kong até a conquista sangrenta do trono de Kyrat e o preço solitário do poder absoluto.",
        highlights: [
          "Explora a relação turbulenta de Pagan Min com seu pai Gang Min e sua irmã adotiva Yuma Lau em Hong Kong.",
          "Conecta-se diretamente aos eventos de Far Cry 4 e à DLC Pagan: Control de Far Cry 6.",
        ],
      },
      {
        label: "#3 Joseph",
        title: "Edição #3 — A Profecia de Joseph Seed",
        cover: "/images/books/livro-04-rite-of-passage-03-joseph.jpg",
        year: "Ago/2021",
        creators:
          "Bryan Edward Hill (roteiro) • Geraldo Borges (arte, artista brasileiro) • Michael Atiyeh (cores) • Matt Taylor (capa)",
        synopsis:
          "Lançada em 25 de agosto de 2021: no capítulo final da minissérie, Antón usa a história de Joseph Seed (Far Cry 5) e o colapso do Projeto no Portão do Éden em Hope County para alertar Diego sobre o perigo do fanatismo e da devoção cega.",
        highlights: [
          "Encerra a trilogia de lições de Antón Castillo conectando Far Cry 3, 4, 5 e 6.",
          "Aprofunda a visão de liderança, controle e destino que prepara o terreno para Far Cry 6.",
        ],
      },
    ],
    synopsis:
      "No aniversário de 13 anos de Diego, o ditador Antón Castillo conduz o filho por um rito de passagem sombrio: contar as histórias reais da ascensão e queda de três tiranos lendários — Vaas Montenegro (Far Cry 3), Pagan Min (Far Cry 4) e Joseph Seed (Far Cry 5) — como lições implacáveis sobre poder e controle.",
    highlights: [
      "Arte ilustrada pelo quadrinista brasileiro Geraldo Borges.",
      "Revela a juventude de Vaas como guerreiro Rakyat antes de ser corrompido por Hoyt Volker.",
      "Inclui capa principal encadernada (Antón & Diego) e as 3 capas individuais dos vilões.",
    ],
    relatedGameUids: ["farcry-6", "farcry-3", "fc3-classic", "farcry-4", "farcry-5"],
    buyUrl: "https://www.amazon.com.br/s?k=Far+Cry+Rite+of+Passage+Dark+Horse",
  },
  {
    id: "far-cry-esperanzas-tears",
    title: "Far Cry: Esperanza's Tears",
    subtitle: "Graphic Novel + Minissérie em 4 edições — A origem de Juan Cortez",
    category: "hq",
    year: "2021–2023",
    publisher: "Ablaze / Ubisoft",
    creators: "Mathieu Mariolle (roteiro) • Afif Khaled & Salaheddine Basti (arte)",
    language: "Inglês / Francês",
    isbn: "978-1684971107",
    cover: "/images/books/livro-05-esperanzas-tears.jpg",
    issues: [
      {
        label: "Encadernado",
        title: "Graphic Novel Completa — Esperanza's Tears",
        cover: "/images/books/livro-05-esperanzas-tears.jpg",
        year: "Mar/2023",
        creators: "Mathieu Mariolle (roteiro) • Afif Khaled & Salaheddine Basti (arte)",
        isbn: "978-1684971107",
        synopsis:
          "Volume completo reunindo as 4 edições da minissérie, galeria de capas e materiais extras. Antes de se tornar o mestre espião e mentor guerrilheiro de Libertad em Yara, Juan Cortez aceita um contrato explosivo em Santa Costa que desencadeia uma guerra de traições em torno do mineral Tântalo.",
        highlights: [
          "Prequel oficial focada no passado mercenário de Juan Cortez antes de Far Cry 6.",
          "Publicada originalmente em francês pela Glénat e reunida em inglês pela Ablaze com as 4 edições e extras.",
        ],
      },
      {
        label: "Edição #1",
        title: "Esperanza's Tears #1",
        cover: "/images/books/livro-05-esperanzas-tears-01.jpg",
        year: "Out/2022",
        creators: "Mathieu Mariolle (roteiro) • Afif Khaled & Salaheddine Basti (arte)",
        synopsis:
          "Lançada em 12 de outubro de 2022: Juan Cortez desembarca em Santa Costa, uma pequena nação sul-americana mergulhada no caos após a descoberta do raro mineral Tântalo. Dividido entre a junta militar do General Di Stefano, o partido burguês e os revolucionários de Max Purillo, Juan é contratado para assassinar o general.",
        highlights: [
          "Estreia da minissérie em inglês pela Ablaze apresentando o conflito geopolítico de Santa Costa.",
          "Mostra Juan Cortez tratando a guerra de guerrilha como vício e negócio de alto risco.",
        ],
      },
      {
        label: "Edição #2",
        title: "Esperanza's Tears #2",
        cover: "/images/books/livro-05-esperanzas-tears-02.jpg",
        year: "Nov/2022",
        creators: "Mathieu Mariolle (roteiro) • Afif Khaled & Salaheddine Basti (arte)",
        synopsis:
          "Lançada em 16 de novembro de 2022: a curta estadia de Juan em Santa Costa rapidamente sai dos trilhos. Ao se aproximar das principais lideranças políticas do país, ele acaba na mira de facções rivais e precisa navegar alianças instáveis para não perder o alvo nem o pagamento.",
        highlights: [
          "Expande o tabuleiro político entre os três grupos que disputam o Tântalo em Santa Costa.",
          "Destaca o improviso tático de Juan Cortez sob fogo cruzado.",
        ],
      },
      {
        label: "Edição #3",
        title: "Esperanza's Tears #3",
        cover: "/images/books/livro-05-esperanzas-tears-03.jpg",
        year: "Dez/2022",
        creators: "Mathieu Mariolle (roteiro) • Afif Khaled & Salaheddine Basti (arte)",
        synopsis:
          "Lançada em 14 de dezembro de 2022: imerso na guerra civil de Santa Costa, Juan executa manobras arriscadas para concluir seu ataque contra o regime militar, enquanto jogos duplos, forças externas e a imprevisibilidade da guerrilha local ameaçam destruir todo o plano.",
        highlights: [
          "Eleva a tensão antes do clímax em meio a emboscadas e traições internas.",
          "Mostra como o cinismo e a desconfiança moldam a filosofia \"Resolver\" que Juan levará para Yara.",
        ],
      },
      {
        label: "Edição #4",
        title: "Esperanza's Tears #4",
        cover: "/images/books/livro-05-esperanzas-tears-04.jpg",
        year: "Jan/2023",
        creators: "Mathieu Mariolle (roteiro) • Afif Khaled & Salaheddine Basti (arte)",
        synopsis:
          "Lançada em 11 de janeiro de 2023: no desfecho da minissérie, justamente quando Juan acredita ter concluído o trabalho e garantido sua recompensa, o tapete é puxado sob seus pés. Sem ninguém em quem confiar, sair vivo de Santa Costa se prova muito mais difícil do que o previsto.",
        highlights: [
          "Capítulo final da minissérie em 4 edições com reviravolta decisiva em Santa Costa.",
          "Fecha a ponte narrativa que leva Juan Cortez até a ilha de Yara em Far Cry 6.",
        ],
      },
    ],
    synopsis:
      "Antes de se tornar o mestre espião e mentor guerrilheiro de Libertad em Yara, Juan Cortez aceita um contrato explosivo na nação fictícia sul-americana de Santa Costa. Em meio à disputa sangrenta pelo mineral Tântalo, uma missão de assassinato desencadeia uma guerra de traições que moldará o código 'Resolver' de Juan.",
    highlights: [
      "Prequel oficial focada no passado de Juan Cortez de Far Cry 6.",
      "Navegue acima pelas capas do encadernado e das 4 edições individuais.",
    ],
    relatedGameUids: ["farcry-6"],
    buyUrl: "https://www.amazon.com.br/s?k=Far+Cry+Esperanzas+Tears",
  },
  {
    id: "far-cry-cull-the-herd",
    title: "Far Cry: Cull the Herd",
    subtitle: "Série completa em estilo Mangá (Piloto + Edições #1 a #10)",
    category: "hq",
    year: "2024–2026",
    publisher: "Tokyopop / Ubisoft",
    creators: "Ryan Nichols (roteiro) • Caterina Bacchelli (arte) • Elisa Bartolucci (cores)",
    language: "Inglês",
    isbn: "978-1427878137",
    rarity: "Série Mais Recente (Piloto + 10 Edições)",
    cover: "/images/books/livro-06-cull-the-herd.jpg",
    issues: [
      {
        label: "Piloto",
        title: "Special Pilot Edition (Free Comic Book Day 2024)",
        cover: "/images/books/livro-06-cull-the-herd.jpg",
        year: "2024",
        creators: "Ryan Nichols (roteiro) • A-Wan Lab (arte convidada) • Elisa Bartolucci (cores) • Yishan Li (capa)",
        isbn: "978-1427879202",
        synopsis:
          "Edição especial de estreia do Free Comic Book Day 2024: os jovens Antón Castillo e sua irmã Valeria tentam sobreviver nos campos de tabaco de Yara quando uma misteriosa explosão de chamas negras os arrasta diretamente para o domínio pré-histórico da sacerdotisa Batari.",
        highlights: [
          "Lançada gratuitamente em maio de 2024 como prévia oficial no Free Comic Book Day.",
          "Apresenta a juventude sofrida de Antón Castillo e sua irmã Valeria antes de sua ascensão em Yara.",
        ],
      },
      {
        label: "#1",
        title: "Far Cry: Cull the Herd #1",
        cover: "/images/books/livro-06-cull-the-herd-01.jpg",
        year: "2025",
        creators: "Ryan Nichols (roteiro) • Caterina Bacchelli (arte) • Elisa Bartolucci (cores)",
        isbn: "978-1427884411",
        synopsis:
          "Vilões icônicos da franquia Far Cry são arrancados de suas linhas do tempo pela implacável sacerdotisa Batari e jogados na pré-história, forçados a sobreviver juntos e confrontar seus próprios destinos antes de se tornarem tiranos.",
        highlights: [
          "Marca o início oficial da série regular publicada pela Tokyopop em estilo mangá.",
          "Estabelece a premissa central 'natureza vs. criação' reunindo os futuros antagonistas da franquia.",
        ],
      },
      {
        label: "#2",
        title: "Far Cry: Cull the Herd #2",
        cover: "/images/books/livro-06-cull-the-herd-02.jpg",
        year: "2025",
        creators: "Ryan Nichols (roteiro) • Caterina Bacchelli (arte) • Elisa Bartolucci (cores)",
        isbn: "978-1427884565",
        synopsis:
          "Presos no mundo selvagem de Batari, os futuros vilões enfrentam um dilema brutal de sobrevivência: unir forças contra os perigos primitivos, entrar em guerra uns contra os outros ou seguir sozinhos.",
        highlights: [
          "Explora as primeiras rachaduras de confiança e alianças instáveis dentro do grupo.",
          "Aprofunda a ameaça do domínio surreal e primitivo controlado pela sacerdotisa dos Izila.",
        ],
      },
      {
        label: "#3",
        title: "Far Cry: Cull the Herd #3",
        cover: "/images/books/livro-06-cull-the-herd-03.jpg",
        year: "2025",
        creators: "Ryan Nichols (roteiro) • Caterina Bacchelli (arte) • Elisa Bartolucci (cores)",
        isbn: "978-1427884572",
        synopsis:
          "Divididos entre lealdade e autopreservação, o grupo recebe a ordem impiedosa de Batari: caçar as lendárias Grandes Feras pré-históricas ou morrer tentando.",
        highlights: [
          "Resgata diretamente as caçadas às Grandes Feras de Far Cry Primal (10.000 a.C.).",
          "Coloca à prova o instinto de sobrevivência de cada personagem diante de predadores colossais.",
        ],
      },
      {
        label: "#4",
        title: "Far Cry: Cull the Herd #4",
        cover: "/images/books/livro-06-cull-the-herd-04.jpg",
        year: "2025",
        creators: "Ryan Nichols (roteiro) • Caterina Bacchelli (arte) • Elisa Bartolucci (cores)",
        isbn: "978-1427884589",
        synopsis:
          "Em meio a uma tempestade brutal, feridos e exaustos, o grupo precisa superar a astúcia do lendário tigre dente-de-sabre Bloodfang e tomar uma escolha impossível.",
        highlights: [
          "Participação especial de Bloodfang, o lendário tigre dente-de-sabre de Far Cry Primal.",
          "Traz um ponto de virada dramático que redefine o destino dos sobreviventes.",
        ],
      },
      {
        label: "#5",
        title: "Far Cry: Cull the Herd #5",
        cover: "/images/books/livro-06-cull-the-herd-05.jpg",
        year: "2025",
        creators: "Ryan Nichols (roteiro) • Caterina Bacchelli (arte) • Elisa Bartolucci (cores)",
        synopsis:
          "Após a morte de Yuma, o luto divide o grupo enquanto Valeria luta para salvar Antón Castillo e uma nova força sinistra exige submissão absoluta ou destruição.",
        highlights: [
          "Mostra o impacto devastador da perda de Yuma sobre o jovem Pagan Min.",
          "Introduz uma nova facção misteriosa que eleva ainda mais a tensão da trama.",
        ],
      },
      {
        label: "#6",
        title: "Far Cry: Cull the Herd #6",
        cover: "/images/books/livro-06-cull-the-herd-06.jpg",
        year: "2025",
        creators: "Ryan Nichols (roteiro) • Caterina Bacchelli (arte) • Elisa Bartolucci (cores)",
        synopsis:
          "Antón Castillo e Pagan Min são capturados por um culto misterioso, revelando segredos sombrios, traições e uma perigosa disputa pelo controle.",
        highlights: [
          "Inicia o arco sombrio ligando a narrativa diretamente ao universo fanático de Far Cry 5.",
          "Destaca o choque de personalidades entre a frieza calculista de Antón e o carisma imprevisível de Pagan.",
        ],
      },
      {
        label: "#7",
        title: "Far Cry: Cull the Herd #7",
        cover: "/images/books/livro-06-cull-the-herd-07.jpg",
        year: "2025",
        creators: "Ryan Nichols (roteiro) • Caterina Bacchelli (arte) • Elisa Bartolucci (cores)",
        synopsis:
          "Antón e Pagan enfrentam uma tensa luta de poder dentro do culto de Nova Éden, enquanto Joseph Seed explora a fé, a escuridão e a manipulação psicológica.",
        highlights: [
          "Capa estrelada por Joseph Seed — trazendo o profeta de Far Cry 5 / New Dawn para o centro do conflito.",
          "Explora os jogos mentais e sermões manipuladores característicos do Pai de Nova Éden.",
        ],
      },
      {
        label: "#8",
        title: "Far Cry: Cull the Herd #8",
        cover: "/images/books/livro-06-cull-the-herd-08.jpg",
        year: "2026",
        creators: "Ryan Nichols (roteiro) • Caterina Bacchelli (arte) • Elisa Bartolucci (cores)",
        synopsis:
          "Pagan Min manipula Nova Éden por dentro conforme a tensão cresce, enquanto a ligação de Antón com a Chama Negra ameaça romper as frágeis alianças do culto.",
        highlights: [
          "Revela mais sobre o mistério sobrenatural da Chama Negra que transportou os personagens.",
          "Mostra Pagan Min exercendo pela primeira vez sua habilidade política de manipular rivais nos bastidores.",
        ],
      },
      {
        label: "#9",
        title: "Far Cry: Cull the Herd #9",
        cover: "/images/books/livro-06-cull-the-herd-09.jpg",
        year: "2026",
        creators: "Ryan Nichols (roteiro) • Caterina Bacchelli (arte) • Elisa Bartolucci (cores)",
        synopsis:
          "Em um capítulo revelador, o jovem Pagan Min desafia seu pai implacável para resgatar Yuma, mas a misteriosa chama negra os transporta diretamente para o mundo sinistro de Batari.",
        highlights: [
          "Flashback essencial sobre o passado de Pagan Min e sua irmã adotiva Yuma Lau antes de Kyrat.",
          "Conecta as pontas soltas da chegada de Pagan ao domínio de Batari preparando o terreno para o final.",
        ],
      },
      {
        label: "#10",
        title: "Far Cry: Cull the Herd #10 (Final)",
        cover: "/images/books/livro-06-cull-the-herd-10.jpg",
        year: "2026",
        creators: "Ryan Nichols (roteiro) • Caterina Bacchelli (arte) • Elisa Bartolucci (cores)",
        isbn: "978-1427878137 (Encadernado)",
        synopsis:
          "No clímax da série, Pagan Min, Antón Castillo e os sobreviventes de Nova Éden enfrentam o abate brutal de Batari em um confronto final que explora a verdadeira natureza do mal.",
        highlights: [
          "Encerra o arco completo de 10 edições reunido no volume encadernado em formato mangá (out/2026).",
          "Clímax definitivo unindo os mundos de Far Cry Primal, Far Cry 4, Far Cry 5 e Far Cry 6.",
        ],
      },
    ],
    synopsis:
      "A implacável sacerdotisa Batari (de Far Cry Primal) arranca versões jovens de Vaas Montenegro, Pagan Min e Antón Castillo de suas linhas do tempo — pouco antes de cometerem seus piores crimes — e os lança em um domínio pré-histórico surreal. Em um jogo mortal de sobrevivência, os futuros tiranos precisam decidir se lutam juntos ou se sucumbem à própria natureza.",
    highlights: [
      "Crossover épico conectando Far Cry Primal, Far Cry 3, Far Cry 4 e Far Cry 6.",
      "Inclui o Piloto especial e todas as 10 capas individuais (#1 ao #10) publicadas pela Tokyopop.",
    ],
    relatedGameUids: ["fc-primal", "farcry-3", "fc3-classic", "farcry-4", "farcry-6"],
    buyUrl: "https://www.amazon.com.br/s?k=Far+Cry+Cull+the+Herd+Tokyopop",
  },

  // ======================== ARTBOOKS & EDIÇÕES DE COLECIONADOR ========================
  {
    id: "the-book-of-joseph",
    title: "The Book of Joseph",
    subtitle: "O livro sagrado físico escrito 'por Joseph Seed'",
    category: "colecionador",
    year: "2018",
    publisher: "Ubisoft / Mondo Edition",
    creators: "Ubisoft Montreal (Artefato In-Universe)",
    language: "Inglês",
    rarity: "Raríssimo (~2.000 cópias no mundo)",
    cover: "/images/books/livro-09-book-of-joseph.jpg",
    synopsis:
      "Encadernado em couro preto texturizado com a cruz do Portão do Éden em relevo dourado, The Book of Joseph é o próprio livro de confissões, autobiografia e sermões de Joseph Seed materializado no mundo real. Distribuído em tiragem extremamente limitada na edição especial de colecionador Mondo de Far Cry 5, expande cada capítulo encontrado em fragmentos por Hope County.",
    highlights: [
      "Aproximadamente 2.000 unidades impressas em todo o planeta.",
      "Traz a história completa da infância traumática dos irmãos Seed e a fundação do culto.",
    ],
    relatedGameUids: ["farcry-5", "fc-new-dawn"],
  },
  {
    id: "the-art-of-far-cry-6",
    title: "The Art of Far Cry 6",
    subtitle: "Artbook oficial capa dura de luxo (+200 páginas)",
    category: "colecionador",
    year: "2021",
    publisher: "Dark Horse Books / Ubisoft",
    creators: "Ubisoft Toronto",
    language: "Inglês",
    isbn: "978-1506724348",
    cover: "/images/books/livro-07-art-of-far-cry-6.jpg",
    synopsis:
      "Um mergulho visual de mais de 200 páginas coloridas na criação de Yara — desde os estudos de personagem de Dani Rojas, Antón e Diego Castillo até os projetos das armas artesanais Resolver, carros clássicos adaptados, arquitetura caribenha de Esperanza e bastidores da revolução de Libertad.",
    highlights: [
      "Edição capa dura de grande formato publicada pela Dark Horse Books.",
      "Comentários exclusivos da equipe de direção de arte da Ubisoft Toronto.",
    ],
    relatedGameUids: ["farcry-6"],
    buyUrl: "https://www.amazon.com.br/s?k=The+Art+of+Far+Cry+6+Dark+Horse",
  },
  {
    id: "official-far-cry-survival-manual",
    title: "The Official Far Cry Survival Manual",
    subtitle: "Manual de sobrevivência in-universe por toda a franquia",
    category: "colecionador",
    year: "2021",
    publisher: "Insight Editions / Titan Books",
    creators: "Josh Parker",
    language: "Inglês",
    isbn: "978-1647221508",
    cover: "/images/books/livro-08-survival-manual.jpg",
    synopsis:
      "Conceituado como o diário de campo de um jornalista intrépido que atravessou as Ilhas Rook, Kyrat, Oros e Hope County, este manual mistura técnicas reais de sobrevivência na selva e montanha com notas manuscritas, mapas, easter eggs e alertas sobre os perigos e facções de toda a franquia.",
    highlights: [
      "Acabamento estilizado em couro com os símbolos icônicos da franquia na capa.",
      "Referências diretas a Far Cry 3, Far Cry 4, Primal, Far Cry 5 e Far Cry 6.",
    ],
    relatedGameUids: ["farcry-3", "fc3-classic", "farcry-4", "fc-primal", "farcry-5", "farcry-6"],
    buyUrl: "https://www.amazon.com.br/s?k=Official+Far+Cry+Survival+Manual",
  },
  {
    id: "the-art-of-far-cry-2",
    title: "The Art of Far Cry 2",
    subtitle: "Artbook impresso exclusivo da Edição de Colecionador",
    category: "colecionador",
    year: "2008",
    publisher: "Ubisoft Montreal (Collector's Edition)",
    creators: "Equipe de Arte de Far Cry 2",
    language: "Inglês",
    rarity: "Exclusivo Collector's Edition (2008)",
    isLandscape: true,
    cover: "/images/books/colecionador-01-art-of-far-cry-2.jpg",
    synopsis:
      "Incluído na clássica caixa de madeira da Edição de Colecionador de Far Cry 2, este artbook em formato paisagem reúne artes conceituais raras da savana africana, rios, vilarejos em guerra, mercenários jogáveis e os estudos iniciais do motor gráfico Dunia Engine.",
    highlights: [
      "Formato horizontal de colecionador original de 2008.",
      "Documenta a criação visual realista e poeirenta da África de Far Cry 2.",
    ],
    relatedGameUids: ["farcry-2"],
  },
  {
    id: "far-cry-3-insane-survival-guide",
    title: "Far Cry 3: Face Your Insanity Guide",
    subtitle: "Livreto de sobrevivência da Insane Edition",
    category: "colecionador",
    year: "2012",
    publisher: "Ubisoft (Insane Edition)",
    creators: "Ubisoft Montreal",
    language: "Inglês / Multi-idiomas",
    rarity: "Exclusivo Insane Edition (2012)",
    cover: "/images/books/colecionador-02-fc3-insane-survival-guide.jpg",
    synopsis:
      "Guardado dentro da bolsa tática de lona da famosa Insane Edition de Far Cry 3 (ao lado do boneco Vaas Wahine), este livreto preto com a espiral hipnótica das Ilhas Rook traz dicas de sobrevivência, notas sobre a fauna mortal, tribos Rakyat e perfis dos piratas de Vaas.",
    highlights: [
      "Arte minimalista com a icônica espiral tropical de Far Cry 3.",
      "Item físico colecionável fora de catálogo desde 2012.",
    ],
    relatedGameUids: ["farcry-3", "fc3-classic"],
  },
  {
    id: "far-cry-4-kyrat-travel-journal",
    title: "Far Cry 4: Kyrat Travel Journal",
    subtitle: "Diário de viagem em couro da Kyrat Edition",
    category: "colecionador",
    year: "2014",
    publisher: "Ubisoft (Kyrat Edition)",
    creators: "Ubisoft Montreal",
    language: "Artefato Físico",
    rarity: "Exclusivo Kyrat Edition (2014)",
    cover: "/images/books/colecionador-03-fc4-kyrat-travel-journal.jpg",
    synopsis:
      "Peça de colecionador da Kyrat Edition de Far Cry 4: um caderno de viagem em couro marrom com fechamento por cordão e o brasão do elefante com kukris cruzadas gravado em baixo-relevo, inspirado diretamente nos diários perdidos de Mohan Ghale espalhados pelo Himalaia.",
    highlights: [
      "Acompanhava a estatueta de Pagan Min e o mapa físico de Kyrat.",
      "Inspirado nos manuscritos originais do Caminho Dourado dentro do jogo.",
    ],
    relatedGameUids: ["farcry-4"],
  },
  {
    id: "far-cry-primal-wenja-phrasebook",
    title: "Far Cry Primal: Easy Wenja Phrasebook",
    subtitle: "Dicionário físico oficial do idioma pré-histórico Wenja",
    category: "colecionador",
    year: "2016",
    publisher: "Ubisoft (Collector's Edition)",
    creators: "Ubisoft Montreal & Linguistas da Univ. de Kentucky",
    language: "Wenja / Inglês / Francês / Alemão",
    rarity: "Exclusivo Collector's Edition (2016)",
    cover: "/images/books/colecionador-04-primal-wenja-phrasebook.jpg",
    synopsis:
      "Um dos livros mais inusitados já feitos para um videogame: desenvolvido em parceria com linguistas especializados em Proto-Indo-Europeu, este livreto da Collector's Edition de Far Cry Primal ensina vocabulário, gramática e expressões reais do idioma Wenja falado em Oros em 10.000 a.C.",
    highlights: [
      "Glossário completo de expressões das tribos Wenja, Udam e Izila.",
      "Capa com pintura rupestre de caça ao mamute em pergaminho envelhecido.",
    ],
    relatedGameUids: ["fc-primal"],
  },

  // ======================== GUIAS OFICIAIS DE ESTRATÉGIA ========================
  {
    id: "guia-oficial-far-cry-1",
    title: "Far Cry: Official Strategy Guide",
    subtitle: "Guia oficial completo ilustrado da estreia de 2004",
    category: "guia",
    year: "2004",
    publisher: "BradyGames",
    creators: "Tim Bogenn",
    language: "Inglês",
    isbn: "978-0744002928",
    cover: "/images/books/guia-01-far-cry-1.jpg",
    synopsis:
      "O clássico guia colorido da BradyGames para o Far Cry original de PC, trazendo mapas detalhados de cada fase do arquipélago, táticas contra mercenários e Trigens, ficha de todas as armas e veículos, além de dicas para o editor de mapas Sandbox da CryEngine.",
    relatedGameUids: ["farcry", "fc-classic"],
  },
  {
    id: "guia-oficial-far-cry-2",
    title: "Far Cry 2: Prima Official Game Guide",
    subtitle: "Detonado completo, mapas de diamantes e armas",
    category: "guia",
    year: "2008",
    publisher: "Prima Games",
    creators: "David Hodgson & Fernando Bueno",
    language: "Inglês",
    cover: "/images/books/guia-02-far-cry-2.jpg",
    synopsis:
      "Guia oficial da Prima Games mapeando cada setor do norte e sul de Far Cry 2 — localização de todas as 221 maletas de diamantes, fitas do Chacal, casas seguras, missões de parceiros e estratégias de sobrevivência contra a degradação de armas e fogo dinâmico.",
    relatedGameUids: ["farcry-2"],
  },
  {
    id: "guia-oficial-far-cry-3",
    title: "Far Cry 3: Prima Official Game Guide",
    subtitle: "Guia completo das Ilhas Rook, relíquias e criação",
    category: "guia",
    year: "2012",
    publisher: "Prima Games",
    creators: "David Knight & Nick von Esmarch",
    language: "Inglês",
    cover: "/images/books/guia-03-far-cry-3.jpg",
    synopsis:
      "O guia oficial definitivo das Ilhas Rook: detonado completo da campanha contra Vaas e Hoyt, mapa de todas as 120 relíquias, cartas perdidas, torres de rádio, postos avançados em modo furtivo e receitas de criação com peles de animais raros.",
    relatedGameUids: ["farcry-3", "fc3-classic"],
  },
  {
    id: "guia-oficial-far-cry-4",
    title: "Far Cry 4: Collector's Edition Guide",
    subtitle: "Edição capa dura mandala de Kyrat (Prima Games)",
    category: "guia",
    year: "2014",
    publisher: "Prima Games",
    creators: "David Knight & Rick Barba",
    language: "Inglês",
    rarity: "Capa Dura de Colecionador",
    cover: "/images/books/guia-04-far-cry-4.jpg",
    synopsis:
      "Uma das capas mais belas da história dos guias de jogos — estampada com a mandala vibrante do elefante de Kyrat. Traz todos os caminhos decisórios do Caminho Dourado (Amita vs. Sabal), colecionáveis de Shangri-La, máscaras de Yalung e segredos do Himalaia.",
    relatedGameUids: ["farcry-4"],
  },
  {
    id: "guia-oficial-far-cry-primal",
    title: "Far Cry Primal: Collector's Edition Guide",
    subtitle: "Guia capa dura de Oros, feras lendárias e tribos",
    category: "guia",
    year: "2016",
    publisher: "Prima Games",
    creators: "Prima Games",
    language: "Inglês",
    rarity: "Capa Dura de Colecionador",
    cover: "/images/books/guia-05-far-cry-primal.jpg",
    synopsis:
      "Edição capa dura focada na sobrevivência pré-histórica em Oros: guia completo de domesticação de feras (incluindo os chefes Dente-de-Sabre, Urso e Mamute), mapas de recursos raros, evolução da aldeia Wenja e estratégias contra os Udam e Izila.",
    relatedGameUids: ["fc-primal"],
  },
  {
    id: "guia-oficial-far-cry-5",
    title: "Far Cry 5: Collector's Edition Guide",
    subtitle: "Guia capa dura de Hope County (Prima Games)",
    category: "guia",
    year: "2018",
    publisher: "Prima Games",
    creators: "Prima Games",
    language: "Inglês",
    isbn: "978-0744018592",
    rarity: "Capa Dura de Colecionador",
    cover: "/images/books/guia-06-far-cry-5.jpg",
    synopsis:
      "Guia de colecionador capa dura com a arte completa da Última Ceia da Família Seed. Detalha todas as missões de Holland Valley, Henbane River e Whitetail Mountains, esconderijos de preparadores, Especialistas (incluindo Boomer, Cheeseburger e Peaches) e finais alternativos.",
    relatedGameUids: ["farcry-5"],
  },
];

export function getBooksByGameUid(uid: string): BookItem[] {
  return books.filter((book) => book.relatedGameUids.includes(uid));
}
