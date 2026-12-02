import type { GameCharacter } from "@/types/game";

/**
 * Dossiês de personagens por jogo (uid), baseados na Far Cry Wiki (Fandom)
 * e na minissérie oficial em quadrinhos "Far Cry: Rite of Passage" (#1–#3).
 */
export const charactersByGame: Record<string, GameCharacter[]> = {
  farcry: [
    {
      name: "Jack Carver",
      role: "Protagonista",
      quote: "Eu só queria um trabalho tranquilo levando turistas de barco.",
      bio: "Ex-integrante das Forças Especiais que tentou deixar o passado para trás alugando barcos particulares na Micronésia. Com sua inconfundível camisa havaiana vermelha, Jack é forçado a retomar suas habilidades táticas quando seu barco é destruído e Valerie desaparece nas ilhas controladas por mercenários.",
      videoSlug: "jack-carver",
    },
    {
      name: "Dr. Krieger",
      role: "Antagonista Principal",
      quote: "A evolução não espera pelos fracos, Sr. Carver.",
      bio: "Cientista brilhante e megalomaníaco que fundou a Krieger Corporation em um arquipélago isolado para conduzir experimentos proibidos de manipulação genética. Criador dos temidos Trigens, ele acredita estar moldando o próximo degrau da evolução humana — mesmo que isso transforme a ilha em um matadouro.",
      videoSlug: "dr-krieger",
    },
    {
      name: "Valerie Constantine",
      role: "Aliada • Agente da CIA",
      bio: "Disfarçada como jornalista ao contratar o barco de Jack Carver, Valerie na verdade é uma agente infiltrada da CIA investigando os projetos secretos de armas biológicas do Dr. Krieger ao lado do informante Doyle.",
    },
  ],
  "fc-instincts": [
    {
      name: "Jack Carver",
      role: "Protagonista",
      bio: "Nesta reimaginação para consoles, Jack é um ex-fuzileiro naval exilado na Micronésia. Capturado por Krieger e injetado com o soro mutagênico, ele desperta habilidades ferais sobre-humanas — velocidade extrema, visão noturna e força brutal — que o tornam um predador na selva de Jacutan.",
      videoSlug: "jack-carver",
    },
    {
      name: "Dr. Krieger",
      role: "Antagonista Principal",
      bio: "Mente por trás do soro feral em Jacutan, Krieger enxerga Jack Carver como sua cobaia definitiva e usa o Coronel Richard Crowe e um exército de mercenários para proteger seu laboratório secreto.",
      videoSlug: "dr-krieger",
    },
  ],
  "fc-evolution": [
    {
      name: "Jack Carver",
      role: "Protagonista",
      bio: "Meses após escapar de Jacutan, Jack continua lidando com as consequências dos poderes ferais enquanto tenta sobreviver como freelancer na Micronésia — até se envolver em uma guerra entre piratas e rebeldes nativos.",
      videoSlug: "jack-carver",
    },
    {
      name: "Semeru",
      role: "Antagonista Principal",
      bio: "Chefe guerreiro nativo que comanda rebeldes de elite equipados com as mesmas habilidades ferais de Jack. Ao contrário de Carver, Semeru abraça totalmente sua natureza selvagem e despreza Jack por considerá-lo indigno dos poderes que carrega.",
    },
  ],
  "fc-predator": [
    {
      name: "Jack Carver",
      role: "Protagonista",
      bio: "Reúne toda a trajetória feral de Jack Carver em alta definição — desde a infecção pelo soro do Dr. Krieger em Jacutan até o duelo final contra Semeru.",
      videoSlug: "jack-carver",
    },
    {
      name: "Dr. Krieger",
      role: "Antagonista",
      bio: "O cientista obcecado por engenharia genética responsável por despertar o lado predador de Jack Carver.",
      videoSlug: "dr-krieger",
    },
  ],
  "fc-vengeance": [
    {
      name: "Jack Carver",
      role: "Protagonista",
      bio: "Na adaptação de Evolution para o Nintendo Wii, Jack enfrenta novamente a traição de Kade, os mercenários e os guerreiros ferais de Semeru usando controles por movimento.",
      videoSlug: "jack-carver",
    },
  ],
  "fc-paradise-lost": [
    {
      name: "Jack Carver",
      role: "Protagonista",
      bio: "Ao lado de um parceiro de combate em modo cooperativo arcade, Jack abre caminho sob fogo pesado pelas cinco fases de Jacutan até enfrentar o Coronel Crowe mutante.",
      videoSlug: "jack-carver",
    },
  ],
  "farcry-2": [
    {
      name: "Mercenário (Protagonista)",
      role: "Protagonista",
      bio: "Em Far Cry 2, o jogador escolhe entre nove mercenários de diferentes nacionalidades (como o brasileiro Marty Alencar, Warren Clyde ou Josip Idromeno). Enviado para eliminar O Chacal, o protagonista contrai malária e acaba preso no fogo cruzado entre a UFLL e a APR.",
      videoSlug: "fc2-merc",
      videoPosition: "50% 48%",
      videoScale: 1.24,
    },
    {
      name: "O Chacal (The Jackal)",
      role: "Antagonista Principal",
      quote: "Você não pode quebrar um homem do jeito que quebra um cachorro ou um cavalo.",
      bio: "Traficante de armas filosófico, niilista e implacável que alimenta ambos os lados da guerra civil africana. Suas fitas cassete espalhadas pelo mapa revelam uma mente lúcida e perturbadora — e anos depois, o diretor Clint Hocking confirmou que a intenção original era que ele fosse um Jack Carver envelhecido.",
      videoSlug: "the-jackal",
      videoPlaybackRate: 1.35,
    },
  ],
  "farcry-3": [
    {
      name: "Jason Brody",
      role: "Protagonista",
      bio: "Jovem californiano em busca de adrenalina que viaja às Ilhas Rook com seus amigos e irmãos. Após testemunhar o assassinato de seu irmão Grant nas mãos de Vaas, Jason abandona a inocência e abraça as tatuagens tribais (Tatau) dos guerreiros Rakyat, correndo o risco de se tornar tão violento quanto seus inimigos.",
      videoSlug: "jason-brody",
      videoPosition: "50% 14%",
    },
    {
      name: "Vaas Montenegro",
      role: "Antagonista Icônico",
      quote: "Eu já te contei qual é a definição de insanidade?",
      bio: "Um dos vilões mais marcantes da história dos videogames. Como revela a HQ oficial 'Far Cry: Rite of Passage #1', Vaas era originalmente um jovem guerreiro Rakyat devoto à irmã Citra, mas foi corrompido pelo trauma do primeiro assassinato forçado, pelas drogas e pela manipulação de Hoyt Volker — mergulhando em uma espiral de carisma explosivo e loucura pura.",
      videoSlug: "vaas-montenegro",
    },
    {
      name: "Citra Talugmai & Hoyt Volker",
      role: "Aliada / Antagonista",
      bio: "Citra é a líder mística dos guerreiros Rakyat e irmã de Vaas, que enxerga em Jason o guerreiro profetizado para libertar a ilha. Já Hoyt Volker é o frio senhor do tráfico humano e de drogas que comanda a Ilha Sul e manipula Vaas nos bastidores.",
    },
  ],
  "fc-blood-dragon": [
    {
      name: 'Sargento Rex "Power" Colt',
      role: "Protagonista • Ciborgue Mark IV",
      quote: "A única coisa que me deixa mais furioso do que terroristas... é tutorial.",
      bio: "Meio homem, meio máquina e 100% herói de filme de ação dos anos 1980. Dublado por Michael Biehn, Rex é um ciborgue americano enviado para deter seu antigo comandante traidor, o Coronel Ike Sloan, enfrentando cibersoldados e Dragões de Sangue com sarcasmo impagável.",
      videoSlug: "rex-power-colt",
    },
  ],
  "fc-classic": [
    {
      name: "Jack Carver",
      role: "Protagonista",
      bio: "O lendário protagonista da estreia da franquia retorna em alta definição nos consoles revivendo a campanha original de 2004 contra mercenários e Trigens.",
      videoSlug: "jack-carver",
    },
    {
      name: "Dr. Krieger",
      role: "Antagonista Principal",
      bio: "O cientista responsável pelo projeto mutagênico secreto que transformou o arquipélago paradisíaco em zona de guerra.",
      videoSlug: "dr-krieger",
    },
  ],
  "farcry-4": [
    {
      name: "Ajay Ghale",
      role: "Protagonista",
      bio: "Nascido em Kyrat e criado nos Estados Unidos, Ajay retorna à terra natal apenas para cumprir o último desejo de sua mãe Ishwari: levar suas cinzas a Lakshmana. Rapidamente descobre o peso do sobrenome Ghale e se vê no centro da guerra civil entre o Exército Real e o Caminho Dourado.",
      videoSlug: "ajay-ghale",
      videoPosition: "48% 55%",
      videoScale: 1.18,
    },
    {
      name: "Pagan Min",
      role: "Antagonista Principal • Rei de Kyrat",
      quote: "Fique aqui, aproveite o caranguejo. Eu volto já.",
      bio: "Excêntrico, refinado e brutalmente imprevisível. Conforme aprofundado na HQ oficial 'Far Cry: Rite of Passage #2', Gang Min era filho de um chefe da tríade em Hong Kong que adotou o nome Pagan Min, conquistou Kyrat em um golpe sangrento e manteve uma paixão obsessiva por Ishwari — tratando Ajay com uma mistura desconcertante de afeto paternal e tirania.",
      videoSlug: "pagan-min",
    },
    {
      name: "Sabal & Amita",
      role: "Líderes do Caminho Dourado",
      bio: "Os dois rostos da resistência em Kyrat representam visões irreconciliáveis: Sabal defende as tradições religiosas e culturais a qualquer custo, enquanto Amita busca modernizar o país mesmo recorrendo a métodos autoritários e ao comércio de ópio.",
    },
  ],
  "fc-primal": [
    {
      name: "Takkar",
      role: "Protagonista • Mestre das Feras",
      bio: "Caçador resiliente da tribo Wenja que chega ao vale pré-histórico de Oros após perder todo o seu grupo. Ao despertar o dom espiritual de domar predadores como tigres dentes-de-sabre, lobos e ursos, Takkar se torna o líder que reúne e protege o povo Wenja.",
      videoSlug: "takkar",
      videoPosition: "50% 42%",
    },
    {
      name: "Ull",
      role: "Antagonista • Líder dos Udam",
      bio: "Guerreiro colossal e brutal que comanda a tribo canibal Udam nas montanhas geladas do norte. Apesar da ferocidade implacável, Ull luta desesperadamente contra a doença genética ('fogo na cabeça') que está levando seu povo à extinção.",
      videoSlug: "ull",
      videoPosition: "50% 56%",
      videoScale: 1.24,
    },
    {
      name: "Batari",
      role: "Antagonista • Sacerdotisa Izila",
      bio: "Líder fanática da tribo avançada Izila, venerada como a filha da deusa do sol Suxli. Ela escraviza os Wenja para construir templos e queima vivos todos os que desafiam seu domínio do fogo.",
    },
  ],
  "farcry-5": [
    {
      name: "Joseph Seed (O Pai)",
      role: "Antagonista Principal • Profeta",
      quote: "Ninguém virá salvar você.",
      bio: "Líder carismático e messiânico do culto Projeto Portão do Éden. Como retratado na HQ oficial 'Far Cry: Rite of Passage #3', Joseph cresceu em meio a abusos e tragédias pessoais até acreditar ouvir 'A Voz' anunciando o Colapso iminente — reunindo seus irmãos para 'salvar' Hope County pela fé ou pela força.",
      videoSlug: "joseph-seed",
    },
    {
      name: "John Seed",
      role: "Arauto do Éden • Holland Valley",
      quote: "O poder do SIM.",
      bio: "Advogado brilhante e o irmão mais novo da família Seed. Usa seu charme impecável e métodos brutais de 'confissão' — tatuando os pecados na pele das vítimas antes de arrancá-los — para expandir as terras do culto em Holland Valley.",
      videoSlug: "john-seed",
      videoPosition: "50% 30%",
      videoScale: 1,
    },
    {
      name: "Jacob Seed",
      role: "Arauto do Éden • Whitetail Mountains",
      quote: "Abater o rebanho.",
      bio: "Ex-atirador de elite do exército americano traumatizado pela Guerra do Golfo. Comanda o recrutamento militar do culto nas montanhas Whitetail, utilizando condicionamento psicológico com a música 'Only You' para transformar prisioneiros em armas vivas.",
      videoSlug: "jacob-seed",
      videoPosition: "50% 22%",
      videoScale: 1,
    },
    {
      name: "Faith Seed",
      role: "Arauto do Éden • Henbane River",
      quote: "Bem-vindo à Bênção.",
      bio: "Rachel Jessop foi acolhida por Joseph em um momento de vulnerabilidade e moldada para assumir o manto de 'Faith'. Controla a produção da droga alucinógena Bliss (Bênção) em Henbane River, mantendo os fiéis em um transe hipnótico.",
      videoSlug: "faith-seed",
      videoPosition: "50% 52%",
      videoScale: 1.15,
    },
  ],
  "fc3-classic": [
    {
      name: "Jason Brody",
      role: "Protagonista",
      bio: "Reviva nos consoles modernos a transformação completa de Jason Brody — de turista assustado ao guerreiro marcado pelo Tatau nas Ilhas Rook.",
      videoSlug: "jason-brody",
      videoPosition: "50% 14%",
    },
    {
      name: "Vaas Montenegro",
      role: "Antagonista Icônico",
      quote: "Eu já te contei qual é a definição de insanidade?",
      bio: "O inesquecível líder pirata interpretado por Michael Mando retorna com a campanha single-player completa de Far Cry 3 otimizada para PS4/PS5 e Xbox.",
      videoSlug: "vaas-montenegro",
    },
  ],
  "fc-new-dawn": [
    {
      name: "Mickey & Lou",
      role: "Antagonistas Principais • Os Saqueadores",
      quote: "Você é um solucionador de problemas ou é o problema?",
      bio: "Irmãs gêmeas impiedosas que lideram os Highwaymen (Saqueadores), uma gangue nômade que devasta assentamentos pelos EUA pós-apocalípticos. Mickey é a estrategista fria, enquanto Lou age com violência explosiva e imprevisível.",
      videoSlug: "mickey-lou",
    },
    {
      name: "Joseph Seed",
      role: "Líder de New Eden",
      bio: "Dezessete anos após o Colapso que ele mesmo profetizou, Joseph sobreviveu e fundou a comunidade isolada de New Eden ao norte de Hope County — agora assombrado pelo peso do passado e forçado a uma aliança improvável contra os Saqueadores.",
      videoSlug: "joseph-seed",
    },
  ],
  "fc-vr": [
    {
      name: "Vaas Montenegro",
      role: "Antagonista Principal",
      quote: "Bem-vindos de volta às minhas ilhas!",
      bio: "Em Far Cry VR: Dive into Insanity, Vaas captura o grupo de até 8 jogadores nas Ilhas Rook, colocando todos em uma perseguição visceral em realidade virtual livre.",
      videoSlug: "vaas-montenegro",
    },
  ],
  "farcry-6": [
    {
      name: "Dani Rojas",
      role: "Protagonista • Guerrilheiro(a) Libertad",
      quote: "Uma vez guerrilheiro, sempre guerrilheiro.",
      bio: "Órfão(ã) criado(a) em Yara e ex-militar que inicialmente sonhava apenas em fugir de barco para Miami. Após sobreviver ao massacre ordenado por Antón Castillo, Dani se junta à Libertad e se torna o coração da revolução contra a ditadura.",
      videoSlug: "dani-rojas",
    },
    {
      name: "Antón Castillo (El Presidente)",
      role: "Antagonista Principal • Ditador de Yara",
      quote: "Verdade ou mentira: Yara precisa de um leão, não de cordeiros.",
      bio: "Interpretado por Giancarlo Esposito, Antón é filho de um antigo ditador deposto em 1967 e passou décadas planejando retomar o poder. Na HQ oficial 'Far Cry: Rite of Passage', ele usa as histórias de Vaas, Pagan Min e Joseph Seed como lições cruéis para moldar seu filho de 13 anos, Diego, como o futuro herdeiro do regime.",
      videoSlug: "anton-castillo",
    },
    {
      name: "Clara García & Chorizo",
      role: "Aliados • Libertad",
      bio: "Clara García é a fundadora idealista da Libertad que recruta Dani para unir as facções rebeldes de Yara. E entre os 'Amigos' animais, nenhum rouba mais a cena do que Chorizo — o adorável dachshund em cadeira de rodas que distrai soldados e fareja recursos pela ilha.",
    },
  ],
};
