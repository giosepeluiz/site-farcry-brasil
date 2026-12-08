export type ArticleCategory = "lore" | "curiosidade" | "noticia" | "especial";

export type ArticleSourceType =
  | "jogo"
  | "colecionavel"
  | "dlc"
  | "hq-livro"
  | "externo";

export interface ArticleSource {
  type: ArticleSourceType;
  title: string;
  summary: string;
  whereToFind: string;
  internalHref?: string;
  internalLabel?: string;
}

export interface ArticleMedia {
  src?: string;
  alt: string;
  caption: string;
  placeholderTitle: string;
  placeholderSuggestion: string;
  aspectLabel?: string;
  afterParagraph?: number;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  media?: ArticleMedia;
  bullets?: {
    title: string;
    detail: string;
  }[];
  callout?: {
    label: string;
    text: string;
  };
}

export interface ArticleItem {
  id: string;
  title: string;
  subtitle: string;
  category: ArticleCategory;
  date: string;
  author: string;
  readTime: string;
  gameTag: string;
  relatedGameUids: string[];
  hasFamilyTree?: boolean;
  coverMedia?: ArticleMedia;
  intro: string[];
  sections: ArticleSection[];
  sources: ArticleSource[];
}

export const articleCategoryMeta: Record<
  ArticleCategory,
  {
    label: string;
    badgeBg: string;
    badgeText: string;
    borderColor: string;
  }
> = {
  lore: {
    label: "Lore & História",
    badgeBg: "#f9a62a",
    badgeText: "#141414",
    borderColor: "#f9a62a",
  },
  curiosidade: {
    label: "Curiosidade",
    badgeBg: "#ed0000",
    badgeText: "#ffffff",
    borderColor: "#ed0000",
  },
  noticia: {
    label: "Notícia",
    badgeBg: "#06b6d4",
    badgeText: "#0a0a0a",
    borderColor: "#06b6d4",
  },
  especial: {
    label: "Especial",
    badgeBg: "#e8e3ce",
    badgeText: "#141414",
    borderColor: "#e8e3ce",
  },
};

export const sourceTypeMeta: Record<
  ArticleSourceType,
  { label: string; bg: string; text: string }
> = {
  jogo: { label: "Campanha do Jogo", bg: "#f9a62a", text: "#141414" },
  colecionavel: { label: "Colecionável no Jogo", bg: "#ed0000", text: "#ffffff" },
  dlc: { label: "DLC / Expansão", bg: "#06b6d4", text: "#0a0a0a" },
  "hq-livro": { label: "HQ / Livro Oficial", bg: "#e8e3ce", text: "#141414" },
  externo: { label: "Referência Cultural", bg: "#262626", text: "#e8e3ce" },
};

export const articles: ArticleItem[] = [
  {
    id: "arvore-genealogica-pagan-min",
    title: "Árvore Genealógica de Pagan Min e a Família Ghale",
    subtitle:
      "Quem é quem em Far Cry 4: das Tríades de Hong Kong à tragédia de Lakshmana, o ritual da Tarun Matara e os segredos ocultos nos diários de Kyrat",
    category: "lore",
    date: "8 de dezembro de 2026",
    author: "Giosepe Luiz",
    readTime: "6 min de leitura",
    gameTag: "Far Cry 4",
    relatedGameUids: ["farcry-4", "farcry-6"],
    hasFamilyTree: true,
    coverMedia: {
      src: "/images/articles/pagan-min/quadro-familia-min-ghale.jpg",
      alt: "Quadro de família da linhagem Min e Ghale em Kyrat (Far Cry 4)",
      caption:
        "Quadro de família da linhagem Min & Ghale em Kyrat: os cinco personagens envoltos em aura dourada etérea faleceram antes dos eventos principais de Far Cry 4 (Gang Min, Mãe de Pagan Min, Mohan Ghale, Ishwari Ghale e Lakshmana Min).",
      placeholderTitle: "Quadro de Família Min & Ghale",
      placeholderSuggestion: "",
      aspectLabel: "16:9 • 1600×900",
    },
    intro: [
      "Volta e meia aparece alguém que jogou Far Cry 4, mas ainda ficou confuso sobre o peso real do passado de Ajay Ghale. Isso acontece principalmente porque grande parte da história da família não é mastigada nas cutscenes principais, sendo revelada aos poucos em diários colecionáveis, falas de rádio de Pagan Min e, anos depois, na DLC Pagan: Control de Far Cry 6.",
      "Para deixar claro \"quem é o quê de quem\", desde as origens criminosas de Pagan em Hong Kong até o destino trágico de Lakshmana, reunimos abaixo a árvore genealógica completa em 3 gerações, com todas as relações verificadas no cânone oficial.",
    ],
    sections: [
      {
        heading: "Da Espionagem à Tragédia: Mohan, Ishwari e Pagan Min",
        paragraphs: [
          "Tudo começa antes mesmo da queda da monarquia em Kyrat. Mohan Ghale foi o fundador original do Caminho Dourado (Golden Path), movimento criado inicialmente contra o golpe e, mais tarde, contra a ditadura de Pagan Min. Em 1981, Mohan se casou com Ishwari por meio de um casamento arranjado tradicional.",
          "Como a guerra civil se arrastava, o próprio Mohan teve a ideia de enviar Ishwari infiltrada como espiã no palácio real de Pagan Min para conseguir informações estratégicas. O plano saiu completamente do controle: em vez de apenas espionar o tirano, Ishwari e Pagan se apaixonaram de verdade e desse romance nasceu uma menina chamada Lakshmana.",
          "Quando Mohan descobriu a traição e o nascimento da criança, seus diários mostram que o ciúme e o fanatismo falaram mais alto: ele assassinou Lakshmana ainda bebê (com cerca de 1 ano de idade) e quase matou Ishwari. Em retaliação e desespero pela morte da filha, Ishwari matou Mohan e fugiu imediatamente para os Estados Unidos levando Ajay, que na época tinha apenas três anos de idade.",
        ],
        media: {
          src: "/images/articles/pagan-min/santuario-lakshmana.jpg",
          afterParagraph: 0,
          alt: "Santuário de Lakshmana no Palácio Real em Far Cry 4",
          caption:
            "O santuário reservado no Palácio Real de Kyrat, onde repousam as cinzas de Lakshmana e onde Ajay descobre o verdadeiro significado do pedido de sua mãe.",
          placeholderTitle: "Imagem 1: O Santuário de Lakshmana",
          placeholderSuggestion:
            "Sugestão: captura do santuário de Lakshmana no Palácio Real ou da urna com as cinzas de Ishwari sobre o altar dourado em Far Cry 4.",
          aspectLabel: "16:9 • 1280×720",
        },
        bullets: [
          {
            title: "Por que Ajay volta para Kyrat?",
            detail:
              "Ajay cresceu como norte-americano sem jamais saber da guerra ou dos crimes dos pais. Já nos EUA, Ishwari adoeceu gravemente (câncer) e morreu de causas naturais deixando um único pedido final: \"Me leve de volta para Lakshmana\". Sem saber que era o nome de sua meia-irmã, Ajay acredita tratar-se de um lugar em Kyrat.",
          },
          {
            title: "Meio-irmãos de sangues opostos",
            detail:
              "Ajay Ghale (filho de Mohan + Ishwari) e Lakshmana Min (filha de Ishwari + Pagan Min) são meio-irmãos maternos, o que explica o tratamento quase paternal e desconcertante que Pagan dedica a Ajay durante todo o jogo.",
          },
        ],
      },
      {
        heading: "Acima de Pagan Min: Hong Kong, Gang Min e Yuma Lau",
        paragraphs: [
          "A árvore não começa em Kyrat: antes de se autoproclamar rei nos arredores do Himalaia, Pagan Min nasceu em Hong Kong com o nome de nascimento de um herdeiro das Tríades. Seu pai, Gang Min, era um poderoso chefe do narcotráfico no Triângulo Dourado que desprezava a vaidade e as ideias ambiciosas do filho. Os dois viveram em conflito constante até Pagan matá-lo para assumir seus negócios.",
          "Já a mãe de Pagan era uma expatriada britânica em Hong Kong (seu nome próprio nunca foi revelado no cânone). Pagan era profundamente apegado a ela, e o icônico terno rosa-choque que ele veste em Far Cry 4 é uma homenagem direta ao estilo da mãe.",
          "Nessa mesma geração aparece Yuma Lau, braço direito de Pagan e general da Guarda Real em Kyrat. Quando os pais de Yuma (também ligados às Tríades) foram mortos em uma operação policial em Hong Kong, Gang Min a acolheu para pagar uma dívida de honra. Yuma cresceu ao lado de Pagan como irmã adotiva, o que explica por que ela odiava Ishwari com todas as forças, culpando-a por \"amolecer\" e destruir o foco de Pagan.",
        ],
        media: {
          src: "/images/articles/pagan-min/hong-kong-yuma-gang-min.jpg",
          afterParagraph: 0,
          alt: "Pagan Min em Hong Kong e Yuma Lau",
          caption:
            "As origens de Pagan Min nas Tríades de Hong Kong e sua parceria com Yuma Lau ganham detalhes essenciais na HQ Rite of Passage #2 e na DLC Pagan: Control.",
          placeholderTitle: "Imagem 2: Origem em Hong Kong e Yuma Lau",
          placeholderSuggestion:
            "Sugestão: quadro da HQ Far Cry: Rite of Passage #2 com Pagan em Hong Kong ou cena de Yuma Lau e das memórias de Gang Min na DLC Pagan: Control.",
          aspectLabel: "16:9 • 1280×720",
        },
      },
      {
        heading: "Tarun Matara: Ishwari, Bhadra e o Embate entre Sabal e Amita",
        paragraphs: [
          "Outro ponto fundamental para entender o conflito interno do Caminho Dourado é o título de Tarun Matara (inspirado na tradição real das Kumari do Nepal). Na mitologia religiosa de Kyrat, acredita-se que uma jovem garota seja escolhida como a reencarnação viva da deusa Kyra, passando a ser idolatrada por todo o país.",
          "Assim como a própria Ishwari Ghale havia sido escolhida como Tarun Matara na juventude (e casada muito jovem, por volta dos 13 ou 14 anos, em um casamento arranjado com Mohan), a pequena Bhadra é apontada pelos tradicionalistas como a nova encarnação da deusa.",
          "Na prática, esse papel tirava a infância, a autonomia e a liberdade pessoal da escolhida, prendendo-a a casamentos arranjados e rituais rígidos usados por homens poderosos. É exatamente por isso que Sabal e Amita entram em choque direto durante a campanha: Sabal defende o ritual por considerá-lo sagrado e essencial à identidade cultural de Kyrat, enquanto Amita o rejeita com firmeza por acreditar que meninas e mulheres devem ser livres para viver sem serem reduzidas a símbolos religiosos. Ainda assim, o jogo mostra o lado implacável de ambos caso cheguem ao poder.",
        ],
        media: {
          src: "/images/articles/pagan-min/bhadra-tarun-matara.jpg",
          afterParagraph: 0,
          alt: "Bhadra como Tarun Matara no Templo de Jalendu em Far Cry 4",
          caption:
            "Bhadra no centro do impasse entre tradição e ruptura dentro do Caminho Dourado, dividindo Sabal e Amita durante a campanha.",
          placeholderTitle: "Imagem 3: Bhadra e o Ritual da Tarun Matara",
          placeholderSuggestion:
            "Sugestão: captura de Bhadra ao lado de Sabal e Amita ou da cerimônia no templo de Jalendu em Far Cry 4.",
          aspectLabel: "16:9 • 1280×720",
        },
        callout: {
          label: "Curiosidade • Final Secreto de 15 Minutos",
          text: "No prólogo do jogo, se Ajay realmente esperar cerca de 13 a 15 minutos na sala de jantar de Pagan Min sem fugir com o Caminho Dourado, Pagan volta normalmente, leva Ajay direto ao santuário de Lakshmana para depositar as cinzas de Ishwari ao lado da meia-irmã e ainda encerra dizendo: \"Agora vamos atirar em umas armas\", resolvendo o mistério da família sem disparar um único tiro.",
        },
      },
    ],
    sources: [
      {
        type: "jogo",
        title: "Far Cry 4: Campanha Principal",
        summary:
          "Estabelece a viagem de Ajay com as cinzas de Ishwari, a disputa ideológica entre Sabal e Amita sobre Bhadra e o ritual da Tarun Matara, além da revelação completa no santuário de Lakshmana.",
        whereToFind:
          "No jogo: Prólogo no Palácio Real (inclusive aguardando ~15 min à mesa para o final secreto), missões de escolha \"A Cultural Exchange\" / \"The Protector's Arrival\", cenas finais em Jalendu ou Tirtha e a missão final \"Dinner with Pagan\".",
        internalHref: "/game/farcry-4",
        internalLabel: "Abrir dossiê de Far Cry 4",
      },
      {
        type: "colecionavel",
        title: "Diários de Mohan Ghale (20 entradas)",
        summary:
          "Crônica escrita pelo próprio pai de Ajay detalhando o casamento arranjado de 1981 com Ishwari (ex-Tarun Matara), a aliança inicial com Pagan, o envio de Ishwari como espiã e a espiral de fúria que terminou na morte de Lakshmana.",
        whereToFind:
          "No jogo: 20 notas espalhadas por casas seguras, templos e cabanas do Sul e Norte de Kyrat, como na Casa Segura de Banapur (X: 216, Y: 425), Khilana Bazaar (X: 299, Y: 425) e Aeroporto Internacional de Kyrat (X: 273, Y: 606). Dica: compre os Mapas de Diários em qualquer posto de troca (4 entradas também desbloqueiam a escopeta \"87\").",
      },
      {
        type: "dlc",
        title: "Far Cry 6: DLC Pagan: Control",
        summary:
          "Mergulha dentro da mente de Pagan Min e aprofunda sua relação conturbada com Gang Min, sua mãe britânica, o rancor de Yuma Lau, o amor genuíno por Ishwari e o trauma permanente pela morte de Lakshmana.",
        whereToFind:
          "No jogo (Far Cry 6): Menu de DLCs / Tela de Título → \"Pagan: Control\". Procure pelas 16 Visões espectrais (especialmente #6 First Sight, #7 Cold Feet, #8 Change of Heart, #11 Patriarch e #12 Daddy Issues) e pelas 7 páginas do diário \"Early Drafts\".",
        internalHref: "/game/farcry-6#fc6-pagan-control",
        internalLabel: "Ver DLC Pagan: Control",
      },
      {
        type: "hq-livro",
        title: "HQ Oficial Far Cry: Rite of Passage #2",
        summary:
          "Segunda edição da minissérie oficial da Dark Horse Comics, onde Antón Castillo narra para o jovem Diego a trajetória de Pagan Min em Hong Kong, sua relação turbulenta com o pai Gang Min e a origem do império.",
        whereToFind:
          "HQ oficial publicada pela Dark Horse Comics (edição #2 dedicada a Pagan Min), catalogada completa na Biblioteca do portal.",
        internalHref: "/biblioteca#far-cry-rite-of-passage",
        internalLabel: "Ver na Biblioteca",
      },
      {
        type: "hq-livro",
        title: "Kyrat Travel Journal (Edição de Colecionador)",
        summary:
          "Livreto físico oficial da Kyrat Edition de Far Cry 4 com anotações de campo sobre a cultura, geografia e crenças de Kyrat, incluindo a adoração à deusa Kyra.",
        whereToFind:
          "Material impresso incluído na Far Cry 4 Kyrat Collector's Edition, também catalogado na nossa Biblioteca.",
        internalHref: "/biblioteca#fc4-kyrat-travel-journal",
        internalLabel: "Ver na Biblioteca",
      },
    ],
  },
];
