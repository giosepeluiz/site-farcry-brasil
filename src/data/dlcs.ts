export type DlcKind = "expansion" | "dlc" | "crossover";

export interface DlcItem {
  /** Slug único usado como âncora na página do jogo pai: /game/<parentGameUid>#<id> */
  id: string;
  title: string;
  shortTitle: string;
  parentGameUid: string;
  parentGameTitle: string;
  parentGameCover: string;
  /** Jogos adicionais (ex.: Remasters) que também incluem este conteúdo na sua página */
  alsoInGameUids?: string[];
  year: number;
  release: string;
  /** Chave ISO para ordenação cronológica exata junto aos jogos na Linha do Tempo */
  sortDate: string;
  kind: DlcKind;
  cover: string;
  smallCover: string;
  includedIn: string;
  setting: string;
  protagonist: string;
  synopsis: string;
  missions: string[];
  highlights: string[];
}

export const dlcKindMeta: Record<
  DlcKind,
  { label: string; shortLabel: string; badgeBg: string; badgeText: string; borderColor: string }
> = {
  expansion: {
    label: "Expansão de História",
    shortLabel: "Expansão",
    badgeBg: "#ed0000",
    badgeText: "#ffffff",
    borderColor: "#ed0000",
  },
  dlc: {
    label: "DLC de Missões",
    shortLabel: "DLC",
    badgeBg: "#f9a62a",
    badgeText: "#141414",
    borderColor: "#f9a62a",
  },
  crossover: {
    label: "Crossover Gratuito",
    shortLabel: "Crossover",
    badgeBg: "#06b6d4",
    badgeText: "#0a0a0a",
    borderColor: "#06b6d4",
  },
};

export const dlcs: DlcItem[] = [
  // ======================== FAR CRY 3 ========================
  {
    id: "fc3-monkey-business",
    title: "Far Cry 3: Monkey Business",
    shortTitle: "Monkey Business",
    parentGameUid: "farcry-3",
    parentGameTitle: "Far Cry 3",
    parentGameCover: "farcry-3",
    alsoInGameUids: ["fc3-classic"],
    year: 2012,
    release: "29 de novembro de 2012",
    sortDate: "2012-11-29.1",
    kind: "dlc",
    cover: "/images/dlcs/fc3-monkey-business.jpg",
    smallCover: "/images/dlcs/small/fc3-monkey-business.jpg",
    includedIn: "Deluxe Bundle / Insane Edition / Classic Edition",
    setting: "Ilhas Rook (bases piratas e ruínas costeiras)",
    protagonist: "Jason Brody (ao lado de Hurk Drubman Jr.)",
    synopsis:
      "A estreia icônica de Hurk Drubman Jr. na franquia Far Cry. Ao longo de quatro missões explosivas e caóticas nas Ilhas Rook, Jason Brody precisa ajudar o excêntrico mercenário a resgatar seus macacos treinados com C4 e sabotar operações dos piratas de Vaas.",
    missions: [
      "4 missões exclusivas estreladas por Hurk Drubman Jr. (~1 hora de gameplay).",
      "Objetivo de explodir depósitos de suprimentos e embarcações usando os macacos-bomba de Hurk.",
    ],
    highlights: [
      "Marcou a primeira aparição de Hurk, que viraria personagem recorrente em Far Cry 4, Primal (Urki), 5, New Dawn e Lost on Mars.",
      "Originalmente bônus de pré-venda e da Insane Edition, depois liberado no Deluxe Bundle e incluído de fábrica em Far Cry 3: Classic Edition.",
    ],
  },
  {
    id: "fc3-lost-expeditions",
    title: "Far Cry 3: The Lost Expeditions",
    shortTitle: "The Lost Expeditions",
    parentGameUid: "farcry-3",
    parentGameTitle: "Far Cry 3",
    parentGameCover: "farcry-3",
    alsoInGameUids: ["fc3-classic"],
    year: 2012,
    release: "29 de novembro de 2012",
    sortDate: "2012-11-29.2",
    kind: "dlc",
    cover: "/images/dlcs/fc3-lost-expeditions.jpg",
    smallCover: "/images/dlcs/small/fc3-lost-expeditions.jpg",
    includedIn: "Deluxe Bundle / Insane Edition / Classic Edition",
    setting: "Bunkers e instalações subterrâneas da 2ª Guerra Mundial nas Ilhas Rook",
    protagonist: "Jason Brody",
    synopsis:
      "Duas missões tensas de ação e suspense que levam Jason Brody às profundezas de bunkers militares abandonados da Segunda Guerra Mundial escondidos nas Ilhas Rook, revelando segredos obscuros do passado bélico do arquipélago.",
    missions: [
      "Ignition in the Deep — infiltração em uma base japonesa abandonada tomada por piratas e armadilhas explosivas.",
      "The Forgotten Experiment — exploração de um laboratório subterrâneo sombrio cercado por emboscadas.",
    ],
    highlights: [
      "Adiciona cerca de 40 minutos extras de campanha em ambientes fechados que contrastam com o mundo aberto tropical.",
      "Originalmente desbloqueava também a pistola sinalizadora Type 10 no modo multiplayer.",
    ],
  },
  {
    id: "fc3-high-tides",
    title: "Far Cry 3: High Tides",
    shortTitle: "High Tides",
    parentGameUid: "farcry-3",
    parentGameTitle: "Far Cry 3",
    parentGameCover: "farcry-3",
    year: 2013,
    release: "15 de janeiro de 2013",
    sortDate: "2013-01-15",
    kind: "dlc",
    cover: "/images/dlcs/fc3-high-tides.jpg",
    smallCover: "/images/dlcs/small/fc3-high-tides.jpg",
    includedIn: "DLC gratuito (lançado inicialmente no PS3 e depois no PC)",
    setting: "Ilhas Rook (campanha cooperativa)",
    protagonist: "Callum, Leonard, Mikhail e Tisha",
    synopsis:
      "O encerramento definitivo da campanha cooperativa de Far Cry 3. Retomando exatamente de onde os seis capítulos originais pararam, o quarteto de sobreviventes traiçoeiros enfrenta seus desafios finais para escapar com vida das Ilhas Rook.",
    missions: [
      "Jailbreak — fuga desesperada sob fogo pesado com novos trechos de ação coordenada.",
      "Redemption — o capítulo conclusivo da saga cooperativa, com emboscadas de longa distância e veículos.",
    ],
    highlights: [
      "Incluiu quatro skins exclusivas (trajes de prisão e uniformes táticos) para o quarteto cooperativo.",
      "Ficou famoso por ter sido lançado como exclusivo gratuito de PlayStation 3 antes de chegar ao PC via Uplay/Steam.",
    ],
  },

  // ======================== FAR CRY 4 ========================
  {
    id: "fc4-escape-from-durgesh-prison",
    title: "Far Cry 4: Escape from Durgesh Prison",
    shortTitle: "Escape from Durgesh Prison",
    parentGameUid: "farcry-4",
    parentGameTitle: "Far Cry 4",
    parentGameCover: "farcry-4",
    year: 2015,
    release: "13 de janeiro de 2015",
    sortDate: "2015-01-13",
    kind: "dlc",
    cover: "/images/dlcs/fc4-escape-from-durgesh-prison.jpg",
    smallCover: "/images/dlcs/small/fc4-escape-from-durgesh-prison.jpg",
    includedIn: "Season Pass / Gold Edition / Avulso",
    setting: "Norte de Kyrat e Prisão de Durgesh",
    protagonist: "Ajay Ghale (solo ou co-op com Hurk)",
    synopsis:
      "Ajay acorda sem armas, ferido e abandonado nos arredores da brutal Prisão de Durgesh após ser torturado por Yuma. Com um cronômetro implacável correndo, é preciso completar missões de Pagan Min para recuperar equipamentos, sobreviver em modo permadeath e chegar ao ponto de extração.",
    missions: [
      "Corrida contra o relógio de 30 minutos pelo norte de Kyrat para alcançar o helicóptero de resgate.",
      "Missões secundárias de Pagan Min que liberam armas pesadas, habilidades e pontos de defesa para a onda final.",
    ],
    highlights: [
      "Introduziu uma estrutura quase roguelike/arcade: se morrer, a tentativa reinicia do zero (mantendo apenas habilidades desbloqueadas).",
      "Pode ser jogado inteiro em modo cooperativo online para dois jogadores.",
    ],
  },
  {
    id: "fc4-hurk-deluxe-pack",
    title: "Far Cry 4: Hurk Deluxe Pack",
    shortTitle: "Hurk Deluxe Pack",
    parentGameUid: "farcry-4",
    parentGameTitle: "Far Cry 4",
    parentGameCover: "farcry-4",
    year: 2015,
    release: "27 de janeiro de 2015",
    sortDate: "2015-01-27",
    kind: "dlc",
    cover: "/images/dlcs/fc4-hurk-deluxe-pack.jpg",
    smallCover: "/images/dlcs/small/fc4-hurk-deluxe-pack.jpg",
    includedIn: "Season Pass / Gold Edition / Avulso",
    setting: "Kyrat (templos, fazendas de ópio e fortalezas)",
    protagonist: "Ajay Ghale",
    synopsis:
      "Pacote recheado com cinco missões extras de história e combate em Kyrat, reunindo o retorno triunfal de Hurk em três missões inéditas, além dos contratos Yak Farm e Blood Ruby originalmente restritos à pré-venda.",
    missions: [
      "Hurk's Redemption (3 missões) — ajude Hurk a recuperar estátuas douradas de macaco e enfrentar o Exército Real.",
      "Yak Farm — proteja uma fazenda estratégica das forças de Pagan Min.",
      "Blood Ruby — ataque uma mina fortemente armada para tomar um rubi valioso.",
    ],
    highlights: [
      "Desbloqueia 5 armas exclusivas, incluindo o icônico Arpão 'O Empalador' (The Impaler) de Hurk.",
      "Reuniu todo o conteúdo de missões bônus de pré-venda de Far Cry 4 em um único pacote oficial.",
    ],
  },
  {
    id: "fc4-valley-of-the-yetis",
    title: "Far Cry 4: Valley of the Yetis",
    shortTitle: "Valley of the Yetis",
    parentGameUid: "farcry-4",
    parentGameTitle: "Far Cry 4",
    parentGameCover: "farcry-4",
    year: 2015,
    release: "10 de março de 2015",
    sortDate: "2015-03-10",
    kind: "expansion",
    cover: "/images/dlcs/fc4-valley-of-the-yetis.jpg",
    smallCover: "/images/dlcs/small/fc4-valley-of-the-yetis.jpg",
    includedIn: "Season Pass / Gold Edition / Avulso",
    setting: "Vale isolado e congelado no topo do Himalaia",
    protagonist: "Ajay Ghale (solo ou co-op)",
    synopsis:
      "A maior expansão de Far Cry 4. Após seu helicóptero cair em uma cordilheira gelada e inexplorada do Himalaia, Ajay precisa capturar e fortificar uma estação de rádio, sobreviver a ataques noturnos de um culto misterioso e encarar a lenda viva dos Yetis.",
    missions: [
      "Nova região de mundo aberto nevado inteiramente explorável, com ciclo de defesa de base a cada noite.",
      "Campanha investigativa sobre o culto dos Despertos e a origem sobrenatural da relíquia dos Yetis.",
    ],
    highlights: [
      "Os Yetis são inimigos colossais e aterrorizantes que exigem táticas específicas, explosivos e posicionamento.",
      "Amplamente considerada pelos fãs uma das melhores expansões clássicas da série pelo clima de terror e sobrevivência.",
    ],
  },

  // ======================== FAR CRY PRIMAL ========================
  {
    id: "fcprimal-legend-of-the-mammoth",
    title: "Far Cry Primal: Legend of the Mammoth",
    shortTitle: "Legend of the Mammoth",
    parentGameUid: "fc-primal",
    parentGameTitle: "Far Cry Primal",
    parentGameCover: "fc-primal",
    year: 2016,
    release: "23 de fevereiro de 2016",
    sortDate: "2016-02-23.1",
    kind: "dlc",
    cover: "/images/dlcs/fcprimal-legend-of-the-mammoth.jpg",
    smallCover: "/images/dlcs/small/fcprimal-legend-of-the-mammoth.jpg",
    includedIn: "Apex Edition / Wenja Pack / Avulso",
    setting: "Visões espirituais em Oros (10.000 a.C.)",
    protagonist: "Mamute gigante (visão xamânica de Takkar)",
    synopsis:
      "Ao beber da taça do xamã Tensay, Takkar transcende o corpo humano e assume o controle direto de um mamute colossal da Era do Gelo. Em três missões inéditas, você esmaga caçadores rivais, enfrenta rinocerontes lanosos e defende sua manada.",
    missions: [
      "Duel of Beasts — enfrente um espírito de rinoceronte gigante em combate brutal de presas.",
      "The Trapped Elder — invada um acampamento fortificado de caçadores para libertar o ancião da manada.",
      "Hunt the Hunters — lidere o estouro da manada para aniquilar os predadores humanos que ameaçam Oros.",
    ],
    highlights: [
      "Única DLC de missões já lançada para Far Cry Primal, trazendo gameplay exclusivo no controle de uma fera gigantesca.",
      "Garante cerca de 45 minutos extras de conteúdo integrado diretamente à vila dos Wenja.",
    ],
  },

  // ======================== FAR CRY 5 ========================
  {
    id: "fc5-hours-of-darkness",
    title: "Far Cry 5: Hours of Darkness",
    shortTitle: "Hours of Darkness",
    parentGameUid: "farcry-5",
    parentGameTitle: "Far Cry 5",
    parentGameCover: "farcry-5",
    year: 2018,
    release: "5 de junho de 2018",
    sortDate: "2018-06-05",
    kind: "expansion",
    cover: "/images/dlcs/fc5-hours-of-darkness.jpg",
    smallCover: "/images/dlcs/small/fc5-hours-of-darkness.jpg",
    includedIn: "Season Pass / Gold Edition / Avulso",
    setting: "Selvas do Vietnã durante a Guerra do Vietnã",
    protagonist: "Wendell Redler (veterano de Hope County)",
    synopsis:
      "A primeira grande expansão do Season Pass de Far Cry 5 transporta a ação de Montana para o inferno verde da Guerra do Vietnã. No papel de Wendell Redler, você precisa atravessar território inimigo, resgatar companheiros capturados e alcançar a zona de extração.",
    missions: [
      "Mapa inédito repleto de arrozais, trincheiras, campos de prisioneiros e baterias antiaéreas.",
      "Sistema inédito de Instinto de Sobrevivência (bônus cumulativos de furtividade) e ataques aéreos de bombardeiros.",
    ],
    highlights: [
      "Desbloqueia dois modos extras após zerar: Survivor Mode (muito mais realista e punitivo) e Action Movie Mode (explosivo e exagerado).",
      "Adiciona armas históricas da Guerra do Vietnã, como M16, SVD e M60, liberadas também na campanha principal de Far Cry 5.",
    ],
  },
  {
    id: "fc5-lost-on-mars",
    title: "Far Cry 5: Lost on Mars",
    shortTitle: "Lost on Mars",
    parentGameUid: "farcry-5",
    parentGameTitle: "Far Cry 5",
    parentGameCover: "farcry-5",
    year: 2018,
    release: "17 de julho de 2018",
    sortDate: "2018-07-17",
    kind: "expansion",
    cover: "/images/dlcs/fc5-lost-on-mars.jpg",
    smallCover: "/images/dlcs/small/fc5-lost-on-mars.jpg",
    includedIn: "Season Pass / Gold Edition / Avulso",
    setting: "Superfície de Marte (arenas e torres futuristas)",
    protagonist: "Nick Rye (com Hurk como um robô voador)",
    synopsis:
      "O piloto Nick Rye é teleportado para Marte para impedir uma invasão alienígena à Terra com a ajuda da IA ANNE — e de um Hurk cujo corpo foi despedaçado e a consciência transferida para um drone flutuante tagarela. Prepare o jetpack e as armas a laser contra hordas de aracnídeos marcianos.",
    missions: [
      "Exploração em baixa gravidade com propulsores espaciais para reativar torres de energia e recuperar as partes do corpo de Hurk.",
      "Batalhas contra rainhas aracnídeas gigantes em dunas vermelhas sensíveis a vibrações.",
    ],
    highlights: [
      "Traz um arsenal inteiro de armas sci-fi a laser (Blaster of Disaster, Hellfire, Morphinator) que também podem ser usadas em Hope County.",
      "Repleta de humor ácido, referências a Starship Troopers e diálogos impagáveis entre Nick Rye e o robô-Hurk.",
    ],
  },
  {
    id: "fc5-dead-living-zombies",
    title: "Far Cry 5: Dead Living Zombies",
    shortTitle: "Dead Living Zombies",
    parentGameUid: "farcry-5",
    parentGameTitle: "Far Cry 5",
    parentGameCover: "farcry-5",
    year: 2018,
    release: "28 de agosto de 2018",
    sortDate: "2018-08-28",
    kind: "expansion",
    cover: "/images/dlcs/fc5-dead-living-zombies.jpg",
    smallCover: "/images/dlcs/small/fc5-dead-living-zombies.jpg",
    includedIn: "Season Pass / Gold Edition / Avulso",
    setting: "7 roteiros de filmes B narrados por Guy Marvel",
    protagonist: "Heróis dos roteiros cinematográficos de Guy Marvel",
    synopsis:
      "O excêntrico cineasta Guy Marvel tenta vender sete roteiros absurdos de filmes de zumbi para produtores de Hollywood — e você joga cada um deles enquanto ele muda as regras da história ao vivo em narração hilária.",
    missions: [
      "7 cenários lineares de ação arcade: Fields of Terror, Burned Bridges, Undying Love, Escape from the Rooftop, Killer Climate, The Fast and the Fiendish e Laboratory of the Dead.",
      "Modo Score Attack com metas de pontuação (1 a 3 estrelas) e ranking solo ou cooperativo.",
    ],
    highlights: [
      "Cada fase tem estética de pôster de filme trash dos anos 80, com zumbis velozes, animais infectados e behemoths blindados.",
      "Todos os novos objetos e inimigos zumbis também foram liberados no editor Far Cry Arcade.",
    ],
  },

  // ======================== FAR CRY 6 ========================
  {
    id: "fc6-vaas-insanity",
    title: "Far Cry 6: Vaas: Insanity",
    shortTitle: "Vaas: Insanity",
    parentGameUid: "farcry-6",
    parentGameTitle: "Far Cry 6",
    parentGameCover: "farcry-6",
    year: 2021,
    release: "16 de novembro de 2021",
    sortDate: "2021-11-16",
    kind: "expansion",
    cover: "/images/dlcs/fc6-vaas-insanity.jpg",
    smallCover: "/images/dlcs/small/fc6-vaas-insanity.jpg",
    includedIn: "Season Pass / Gold & GOTY Edition / Avulso",
    setting: "Mente fragmentada de Vaas Montenegro (versão surreal das Ilhas Rook)",
    protagonist: "Vaas Montenegro",
    synopsis:
      "Pela primeira vez na história da franquia, você controla o lendário Vaas Montenegro (novamente interpretado por Michael Mando). Preso em uma recriação distorcida e psicodélica das Ilhas Rook dentro de sua própria mente, Vaas precisa reunir três peças da Lâmina Silver Dragon enquanto enfrenta traumas com Citra e Jason Brody.",
    missions: [
      "Estrutura roguelite em mundo aberto surreal com 5 níveis de dificuldade (Mind Levels) e upgrades permanentes.",
      "Memórias jogáveis que mergulham na origem da loucura de Vaas e em sua relação abusiva com Citra.",
    ],
    highlights: [
      "Traz uma cena pós-créditos secreta (no Mind Level 5) que conecta Vaas diretamente ao universo de Far Cry 6.",
      "Inclui desafios de combate, provas do vulcão e colecionáveis de diário que expandem profundamente a lore de Far Cry 3.",
    ],
  },
  {
    id: "fc6-danny-and-dani-vs-everybody",
    title: "Far Cry 6: Danny & Dani vs. Everybody",
    shortTitle: "Danny & Dani vs. Everybody",
    parentGameUid: "farcry-6",
    parentGameTitle: "Far Cry 6",
    parentGameCover: "farcry-6",
    year: 2021,
    release: "16 de dezembro de 2021",
    sortDate: "2021-12-16",
    kind: "crossover",
    cover: "/images/dlcs/fc6-danny-and-dani-vs-everybody.jpg",
    smallCover: "/images/dlcs/small/fc6-danny-and-dani-vs-everybody.jpg",
    includedIn: "Atualização Gratuita de Far Cry 6",
    setting: "Yara (Acampamento de tacos e estradas de Madrugada)",
    protagonist: "Dani Rojas (ao lado de Danny Trejo)",
    synopsis:
      "Em um crossover explosivo em clima de filme grindhouse, o astro Danny Trejo chega a Yara com uma missão nobre: preparar seus famosos tacos para alimentar a população faminta — até as tropas de Antón Castillo tentarem arruinar a receita.",
    missions: [
      "Dani & Danny vs. Everybody — colete ingredientes especiais em Yara e defenda o food truck de Danny Trejo de ondas do exército de Castillo.",
      "Operação Especial Malagua — missão extra de alta tensão protegendo tacos explosivos sob o calor escaldante de Yara.",
    ],
    highlights: [
      "Recompensa o jogador com a moto customizada com metralhadora lateral de Danny Trejo.",
      "Vazou brevemente antes do lançamento oficial em novembro de 2021 antes de estrear oficialmente em dezembro.",
    ],
  },
  {
    id: "fc6-pagan-control",
    title: "Far Cry 6: Pagan: Control",
    shortTitle: "Pagan: Control",
    parentGameUid: "farcry-6",
    parentGameTitle: "Far Cry 6",
    parentGameCover: "farcry-6",
    year: 2022,
    release: "11 de janeiro de 2022",
    sortDate: "2022-01-11",
    kind: "expansion",
    cover: "/images/dlcs/fc6-pagan-control.jpg",
    smallCover: "/images/dlcs/small/fc6-pagan-control.jpg",
    includedIn: "Season Pass / Gold & GOTY Edition / Avulso",
    setting: "Mente opulenta e despedaçada de Pagan Min (Kyrat surreal)",
    protagonist: "Pagan Min",
    synopsis:
      "O segundo episódio do Season Pass coloca você no terno rosa de Pagan Min (com o retorno de Troy Baker na voz). Navegando por uma versão flutuante, dourada e assombrada de Kyrat, o tirano precisa recuperar três peças de sua Máscara Dourada enquanto confronta sua culpa pela morte da filha Lakshmana e o fantasma de Mohan Ghale.",
    missions: [
      "Aventura roguelite em uma Kyrat distorcida com estátuas colossais, palácios suspensos e ilusões de Ishwari e Ajay.",
      "Visões biográficas que revelam como Pagan ascendeu ao poder e o preço pessoal de sua obsessão por controle.",
    ],
    highlights: [
      "O final secreto no Mind Level 5 traz uma revelação bombástica ligando Pagan Min aos mísseis nucleares que mudam o destino de Montana.",
      "Mantém o charme sarcástico e teatral de Pagan Min com comentários ácidos sobre cada arma e inimigo.",
    ],
  },
  {
    id: "fc6-rambo-all-the-blood",
    title: "Far Cry 6: Rambo: All the Blood",
    shortTitle: "Rambo: All the Blood",
    parentGameUid: "farcry-6",
    parentGameTitle: "Far Cry 6",
    parentGameCover: "farcry-6",
    year: 2022,
    release: "1 de fevereiro de 2022",
    sortDate: "2022-02-01",
    kind: "crossover",
    cover: "/images/dlcs/fc6-rambo-all-the-blood.jpg",
    smallCover: "/images/dlcs/small/fc6-rambo-all-the-blood.jpg",
    includedIn: "Atualização Gratuita de Far Cry 6",
    setting: "Yara (acampamentos militares e selvas de Valle de Oro)",
    protagonist: "Dani Rojas",
    synopsis:
      "Uma homenagem exagerada e explosiva aos filmes clássicos de ação dos anos 80. Dani Rojas une forças com um superfã obsessivo de John Rambo para se infiltrar em bases militares, resgatar reféns e destruir helicópteros no melhor estilo exército de um homem só.",
    missions: [
      "All the Blood — missão especial com furtividade na selva, emboscadas com arco explosivo e combate contra blindados e helicópteros.",
    ],
    highlights: [
      "Ao concluir a missão, desbloqueia gratuitamente o icônico Arco da Vingança (Vengeance Bow) com flechas explosivas para usar em toda Yara.",
      "Repleta de falas parodiando First Blood e Rambo II, além de um pacote cosmético temático opcional.",
    ],
  },
  {
    id: "fc6-joseph-collapse",
    title: "Far Cry 6: Joseph: Collapse",
    shortTitle: "Joseph: Collapse",
    parentGameUid: "farcry-6",
    parentGameTitle: "Far Cry 6",
    parentGameCover: "farcry-6",
    year: 2022,
    release: "8 de fevereiro de 2022",
    sortDate: "2022-02-08",
    kind: "expansion",
    cover: "/images/dlcs/fc6-joseph-collapse.jpg",
    smallCover: "/images/dlcs/small/fc6-joseph-collapse.jpg",
    includedIn: "Season Pass / Gold & GOTY Edition / Avulso",
    setting: "Mente atormentada de Joseph Seed (Hope County em colapso)",
    protagonist: "Joseph Seed (O Pai)",
    synopsis:
      "O capítulo final da trilogia dos vilões mergulha na psique destruída de Joseph Seed (novamente interpretado por Greg Bryk). Em uma Hope County rachada pelo apocalipse e pelo fanatismo, o Pai precisa recompor sua cruz quebrada enfrentando seus próprios irmãos — John, Jacob e Faith — e sua fé abalada.",
    missions: [
      "Jornada roguelite por igrejas em chamas, bunkers inundados e visões da Bliss em Hope County.",
      "Confrontos psicológicos contra os Arautos do Éden que expõem as origens trágicas da família Seed.",
    ],
    highlights: [
      "Aprofunda a história de Faith (Rachel Jessop), John e Jacob Seed muito além do que foi visto em Far Cry 5.",
      "Encerra a trilogia de vilões com uma atmosfera sombria, religiosa e opressiva elogiada pela atuação de Greg Bryk.",
    ],
  },
  {
    id: "fc6-the-vanishing",
    title: "Far Cry 6: The Vanishing",
    shortTitle: "The Vanishing (Stranger Things)",
    parentGameUid: "farcry-6",
    parentGameTitle: "Far Cry 6",
    parentGameCover: "farcry-6",
    year: 2022,
    release: "24 de março de 2022",
    sortDate: "2022-03-24",
    kind: "crossover",
    cover: "/images/dlcs/fc6-the-vanishing.jpg",
    smallCover: "/images/dlcs/small/fc6-the-vanishing.jpg",
    includedIn: "Atualização Gratuita de Far Cry 6 (Crossover Stranger Things)",
    setting: "Yara e o Mundo Invertido (Shadow Place)",
    protagonist: "Dani Rojas (em busca de Chorizo)",
    synopsis:
      "O crossover oficial entre Far Cry 6 e Stranger Things. Quando moradores de Yara — e o inseparável cachorrinho Chorizo — desaparecem misteriosamente, Dani Rojas descobre um bunker soviético secreto que abre um portal direto para uma versão aterrorizante de Yara no Mundo Invertido, patrulhada por um Demogorgon.",
    missions: [
      "The Vanishing — aventura atmosférica de terror e sobrevivência com lanterna, escassez de munição e perseguição do Demogorgon.",
      "Exploração de um bunker sombrio e ruas enevoadas infestadas de vinhas e esporos para resgatar Chorizo.",
    ],
    highlights: [
      "Considerada pelos jogadores a melhor missão gratuita de Far Cry 6 pela mudança radical de ritmo para survival horror.",
      "Recompensa Dani com o rifle Comrad e a escopeta Coup de Grâce com visual inspirado no Mundo Invertido.",
    ],
  },
  {
    id: "fc6-lost-between-worlds",
    title: "Far Cry 6: Lost Between Worlds",
    shortTitle: "Lost Between Worlds",
    parentGameUid: "farcry-6",
    parentGameTitle: "Far Cry 6",
    parentGameCover: "farcry-6",
    year: 2022,
    release: "6 de dezembro de 2022",
    sortDate: "2022-12-06",
    kind: "expansion",
    cover: "/images/dlcs/fc6-lost-between-worlds.jpg",
    smallCover: "/images/dlcs/small/fc6-lost-between-worlds.jpg",
    includedIn: "GOTY Upgrade Pass / Avulso (fora do Season Pass original)",
    setting: "Fendas cristalinas de uma Yara fraturada no multiverso",
    protagonist: "Dani Rojas (guiado pela entidade Fai)",
    synopsis:
      "A grande expansão surreal de encerramento de Far Cry 6. Após investigar a queda de um meteorito misterioso em Yara, Dani fica preso entre dimensões ao lado da entidade extraterrestre Fai e precisa conquistar 15 Fendas mortais para coletar cinco estilhaços e consertar a nave que pode trazê-lo de volta.",
    missions: [
      "15 Fendas (Rifts) desafiadoras com física alterada: fortalezas submersas, Esperanza flutuando no céu, labirintos de raios e escuridão total.",
      "Combate tático por cores contra inimigos cristalinos (Shardfaces) usando munição vermelha e azul.",
    ],
    highlights: [
      "Estrutura não-linear com múltiplos caminhos, atalhos secretos e finais alternativos conforme a decisão de Dani.",
      "Desbloqueia o equipamento lendário de Fai para levar de volta à campanha principal de Far Cry 6.",
    ],
  },
];

export function getDlcsByGameUid(uid: string): DlcItem[] {
  return dlcs.filter(
    (d) => d.parentGameUid === uid || (d.alsoInGameUids?.includes(uid) ?? false),
  );
}
