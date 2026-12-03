import type { GameItem } from "@/types/game";

export const games: GameItem[] = [
  {
    id: 0,
    uid: "farcry",
    title: "Far Cry",
    year: 2004,
    release: "23 de março de 2004",
    category: "main",
    cover: "fc1",
    hasAltLogo: false,
    villainImage: "/images/villains/villain-fc1.png",
    villainName: "Dr. Krieger",
    trailer: "trailer-fc1",
    platforms: ["PC"],
    hasSongs: false,
    theme: {
      accent: "#f9a62a",
      secondary: "#ed0000",
      glow: "rgba(249, 166, 42, 0.24)",
    },
    specs: {
      developer: "Crytek GmbH",
      publisher: "Ubisoft",
      engine: "CryEngine 1",
      setting: "Arquipélago da Micronésia",
      protagonist: "Jack Carver",
      antagonist: "Dr. Krieger",
      metacritic: "89 / 100",
    },
    availability: {
      status: "available",
      stores: [
        {
          provider: "steam",
          label: "Steam",
          url: "https://store.steampowered.com/app/13520/Far_Cry/",
        },
        {
          provider: "ubisoft",
          label: "Ubisoft Connect",
          url: "https://store.ubisoft.com/ofertas/far-cry/56c4947a88a7e300458b45de.html",
        },
      ],
      subscriptions: ["Ubisoft+"],
    },
    description:
      "Far Cry é o marco inaugural da franquia, desenvolvido pelo estúdio alemão Crytek e publicado pela Ubisoft em 2004 para PC. Combinando tiro em primeira pessoa tático, liberdade em ilhas tropicais vastas e elementos de ficção científica e terror, o jogo acompanha Jack Carver — ex-agente das Forças Especiais — tentando sobreviver em um paraíso transformado em pesadelo.",
    screenshots: [
      {
        src: "/images/screenshots/fc1-001.jpg",
        alt: "Far Cry (2004) — Combate nas ilhas tropicais",
        caption: "Ilhas tropicais abertas renderizadas pela pioneira CryEngine",
      },
      {
        alt: "Far Cry (2004) — Placeholder Screenshot 2",
        caption: "Espaço reservado para nova captura em alta definição",
        placeholder: true,
      },
      {
        alt: "Far Cry (2004) — Placeholder Screenshot 3",
        caption: "Espaço reservado para nova captura em alta definição",
        placeholder: true,
      },
    ],
    sections: [
      {
        title: "Origem",
        paragraphs: [
          "O primeiro Far Cry nasceu a partir de X-Isle: Dinosaur Island, uma demonstração técnica criada pela Crytek no ano 2000 para exibir o poder das placas gráficas da época e do motor gráfico CryEngine. O impacto visual da vegetação densa, da água realista e das longas distâncias de visão impressionou a Ubisoft, que fechou parceria para transformar o conceito em um jogo completo.",
          "Lançado em março de 2004, Far Cry vendeu mais de 730 mil cópias em apenas quatro meses e redefiniu os padrões técnicos dos jogos de tiro em primeira pessoa. Anos depois, a Crytek utilizaria a experiência adquirida na CryEngine para desenvolver Crysis (2007), enquanto a Ubisoft adquiriu os direitos definitivos da marca Far Cry.",
        ],
      },
      {
        title: "Jogabilidade, Inovações e Legado",
        paragraphs: [
          "O título destacou-se pela liberdade de abordagem em mapas amplos, combate tático contra mercenários com inteligência artificial avançada, uso de binóculos para marcar inimigos e condução de veículos terrestres, aquáticos e planadores — pilares que moldaram toda a identidade da série.",
          "Na segunda metade da campanha, Far Cry surpreende ao mudar o tom militar realista para um suspense de ficção científica com a chegada dos Trigens — criaturas geneticamente modificadas criadas pelo Dr. Krieger.",
          "No Metacritic, Far Cry conquistou média 89/100, recebendo aclamação universal por inaugurar uma nova era de mundos abertos em primeira pessoa.",
        ],
      },
      {
        title: "Curiosidades e Bastidores",
        list: [
          {
            title: "Editor Sandbox Pioneiro",
            content:
              "O jogo vinha acompanhado do CryEngine Sandbox, um editor em tempo real que permitia esculpir ilhas inteiras e testar instantaneamente — dando origem à tradição de editores de mapas na série.",
          },
          {
            title: "Dificuldade Lendária",
            content:
              "Famoso por sua IA implacável e inimigos capazes de flanquear à distância, o Far Cry original ainda é lembrado como um dos capítulos mais desafiadores de toda a franquia.",
          },
          {
            title: "Filme de 2008",
            content:
              "O sucesso do jogo inspirou uma adaptação cinematográfica lançada em 2008, dirigida por Uwe Boll e estrelada por Til Schweiger no papel de Jack Carver.",
          },
        ],
      },
    ],
  },
  {
    id: 1,
    uid: "fc-instincts",
    title: "Far Cry Instincts",
    year: 2005,
    release: "27 de setembro de 2005",
    category: "spinoff",
    cover: "fc1i",
    hasAltLogo: false,
    trailer: "trailer-fc1i",
    platforms: ["Xbox"],
    hasSongs: false,
    theme: {
      accent: "#f9a62a",
      secondary: "#ed0000",
      glow: "rgba(249, 166, 42, 0.24)",
    },
    specs: {
      developer: "Ubisoft Montreal",
      publisher: "Ubisoft",
      engine: "CryEngine (versão console)",
      setting: "Arquipélago de Jacutan",
      protagonist: "Jack Carver",
      antagonist: "Dr. Krieger & Coronel Crowe",
      metacritic: "85 / 100",
    },
    availability: {
      status: "legacy",
      note: "Exclusivo do Xbox original — atualmente fora de venda digital oficial.",
      stores: [],
    },
    description:
      "Desenvolvido pela Ubisoft Montreal para o Xbox original, Far Cry Instincts reimagina a aventura de Jack Carver para consoles, introduzindo os marcantes poderes ferais, armadilhas de selva, modos multiplayer online e um elogiado editor de mapas.",
    screenshots: [
      {
        src: "/images/screenshots/fc1i-001.jpg",
        alt: "Far Cry Instincts — Ação na selva",
        caption: "Combate intenso e habilidades ferais em Jacutan",
      },
      {
        alt: "Far Cry Instincts — Placeholder Screenshot 2",
        caption: "Espaço reservado para nova captura",
        placeholder: true,
      },
      {
        alt: "Far Cry Instincts — Placeholder Screenshot 3",
        caption: "Espaço reservado para nova captura",
        placeholder: true,
      },
    ],
    sections: [
      {
        title: "Enredo",
        isSpoiler: true,
        paragraphs: [
          "Jack Carver, ex-fuzileiro naval vivendo na Micronésia, aceita transportar Valerie Cortez até o remoto arquipélago de Jacutan. Ao chegar, seu barco é destruído por helicópteros armados e Jack se vê preso em uma ilha tomada por mercenários liderados pelo Coronel Richard Crowe a serviço do cientista Dr. Krieger.",
          "Guiado pelo agente Doyle, Jack é capturado e injetado com um soro experimental criado por Krieger para despertar instintos animais latentes. Ao escapar, Carver descobre que ganhou habilidades sobrenaturais — velocidade extrema, visão noturna e força brutal — que usa para sobreviver e expor os experimentos da ilha.",
        ],
      },
      {
        title: "Habilidades Ferais",
        paragraphs: [
          "O grande diferencial de Instincts em relação ao Far Cry de PC foi o medidor de adrenalina que libera poderes selvagens durante o combate:",
        ],
        list: [
          {
            title: "Faro Feral",
            content: "Permite rastrear inimigos através de uma névoa laranja de odor deixada por seres vivos.",
          },
          {
            title: "Salto e Velocidade Feral",
            content: "Aumenta drasticamente a corrida e permite saltos sobre-humanos por grandes distâncias.",
          },
          {
            title: "Ataque e Força Feral",
            content: "Golpes corpo a corpo devastadores e capacidade de arrancar metralhadoras montadas de seus suportes.",
          },
          {
            title: "Visão Noturna e Regeneração",
            content: "Enxerga inimigos no escuro e utiliza adrenalina para curar ferimentos em combate.",
          },
        ],
      },
      {
        title: "Recepção",
        paragraphs: [
          "Elogiado pelos gráficos impressionantes para o hardware do Xbox, pela criatividade das habilidades ferais e pelo robusto criador de mapas, Far Cry Instincts tornou-se um dos FPS mais bem recebidos do console.",
        ],
      },
    ],
  },
  {
    id: 2,
    uid: "fc-evolution",
    title: "Far Cry Instincts: Evolution",
    year: 2006,
    release: "27 de março de 2006",
    category: "spinoff",
    cover: "fc1e",
    hasAltLogo: false,
    trailer: "trailer-fc1e",
    platforms: ["Xbox"],
    hasSongs: false,
    theme: {
      accent: "#f9a62a",
      secondary: "#ed0000",
      glow: "rgba(249, 166, 42, 0.24)",
    },
    specs: {
      developer: "Ubisoft Montreal",
      publisher: "Ubisoft",
      engine: "CryEngine (versão console)",
      setting: "Ilhas da Micronésia",
      protagonist: "Jack Carver",
      antagonist: "Semeru",
      metacritic: "78 / 100",
    },
    availability: {
      status: "legacy",
      note: "Exclusivo do Xbox original (também incluído na coletânea Predator para Xbox 360) — fora de venda digital oficial.",
      stores: [],
    },
    description:
      "Sequência direta de Far Cry Instincts, Evolution continua a trajetória de Jack Carver após os eventos de Jacutan, colocando-o frente a frente com piratas, rebeldes e guerreiros nativos que dominam os mesmos poderes ferais.",
    screenshots: [
      {
        alt: "Far Cry Instincts: Evolution — Placeholder Screenshot 1",
        caption: "Espaço reservado para captura oficial",
        placeholder: true,
      },
      {
        alt: "Far Cry Instincts: Evolution — Placeholder Screenshot 2",
        caption: "Espaço reservado para captura oficial",
        placeholder: true,
      },
      {
        alt: "Far Cry Instincts: Evolution — Placeholder Screenshot 3",
        caption: "Espaço reservado para captura oficial",
        placeholder: true,
      },
    ],
    sections: [
      {
        title: "Enredo",
        isSpoiler: true,
        paragraphs: [
          "Meses após a queda do Dr. Krieger, Jack Carver é contratado por uma mulher chamada Kade para escoltar uma negociação de armas na Micronésia. A operação é emboscada por rebeldes liderados por Semeru, um guerreiro nativo que — junto de sua tropa de elite — possui poderes ferais semelhantes aos de Jack.",
          "Em meio à fuga, Jack reencontra Doyle, que busca conter os danos na região. Após a captura de Kade e a morte de Doyle pelas mãos dos rebeldes, Carver segue o rastro até um templo nas montanhas para o confronto definitivo contra Semeru, descobrindo traições e alianças inesperadas.",
        ],
      },
    ],
  },
  {
    id: 3,
    uid: "fc-predator",
    title: "Far Cry Instincts: Predator",
    year: 2006,
    release: "27 de março de 2006",
    category: "remaster",
    cover: "fc1p",
    hasAltLogo: false,
    trailer: "trailer-fc1p",
    platforms: ["Xbox 360"],
    hasSongs: false,
    theme: {
      accent: "#f9a62a",
      secondary: "#ed0000",
      glow: "rgba(249, 166, 42, 0.24)",
    },
    specs: {
      developer: "Ubisoft Montreal",
      publisher: "Ubisoft",
      engine: "CryEngine HD",
      setting: "Jacutan & Micronésia",
      protagonist: "Jack Carver",
      antagonist: "Dr. Krieger & Semeru",
      metacritic: "78 / 100",
    },
    availability: {
      status: "legacy",
      note: "Lançado para Xbox 360 com retrocompatibilidade em mídia física no Xbox One e Series X|S.",
      stores: [],
    },
    description:
      "Lançado no mesmo dia de Evolution, Far Cry Instincts: Predator é a edição em alta definição para Xbox 360 que reúne as campanhas completas de Far Cry Instincts e Far Cry Instincts: Evolution com gráficos aprimorados e editor de mapas expandido.",
    screenshots: [
      {
        alt: "Far Cry Instincts: Predator — Placeholder Screenshot 1",
        caption: "Espaço reservado para captura oficial",
        placeholder: true,
      },
      {
        alt: "Far Cry Instincts: Predator — Placeholder Screenshot 2",
        caption: "Espaço reservado para captura oficial",
        placeholder: true,
      },
      {
        alt: "Far Cry Instincts: Predator — Placeholder Screenshot 3",
        caption: "Espaço reservado para captura oficial",
        placeholder: true,
      },
    ],
    sections: [
      {
        title: "Sobre a Coletânea HD",
        paragraphs: [
          "Projetado para estrear a franquia na geração Xbox 360, Predator atualizou iluminação dinâmica, reflexos de água, texturas e modelos das duas campanhas da linha Instincts em um único disco.",
          "Além das campanhas solo, o jogo ficou famoso pelo modo multiplayer Predator (onde um jogador caça o restante usando habilidades ferais) e pelo editor de mapas com compartilhamento pela Xbox Live.",
        ],
        list: [
          {
            title: "Duas Campanhas Completas",
            content: "Inclui integralmente a história de Instincts (2005) e a continuação Evolution (2006).",
          },
          {
            title: "Modo Predator Online",
            content: "Multiplayer assimétrico em que caçadores com poderes ferais enfrentam mercenários armados.",
          },
          {
            title: "Retrocompatibilidade",
            content: "Funciona em Xbox One e Xbox Series X|S via mídia física original de Xbox 360.",
          },
        ],
        relatedLink: {
          title: "Far Cry Instincts",
          href: "/game/fc-instincts",
        },
      },
    ],
  },
  {
    id: 4,
    uid: "fc-vengeance",
    title: "Far Cry Vengeance",
    year: 2006,
    release: "12 de dezembro de 2006",
    category: "spinoff",
    cover: "fc1v",
    hasAltLogo: false,
    trailer: "trailer-fc1v",
    platforms: ["Wii"],
    hasSongs: false,
    theme: {
      accent: "#f9a62a",
      secondary: "#ed0000",
      glow: "rgba(249, 166, 42, 0.24)",
    },
    specs: {
      developer: "Ubisoft Montreal",
      publisher: "Ubisoft",
      engine: "CryEngine (versão Wii)",
      setting: "Ilhas Tropicais da Micronésia",
      protagonist: "Jack Carver",
      antagonist: "Semeru",
      metacritic: "44 / 100",
    },
    availability: {
      status: "legacy",
      note: "Exclusivo de Nintendo Wii — disponível apenas em mídia física de colecionador.",
      stores: [],
    },
    description:
      "Remake de Far Cry Instincts: Evolution criado exclusivamente para o Nintendo Wii, trazendo controles por movimento com Wii Remote e Nunchuk, novas armas, veículos e três fases inéditas.",
    screenshots: [
      {
        src: "/images/screenshots/fc1v-001.jpg",
        alt: "Far Cry Vengeance — Gameplay no Nintendo Wii",
        caption: "Combate em primeira pessoa adaptado para o Wii Remote",
      },
      {
        alt: "Far Cry Vengeance — Placeholder Screenshot 2",
        caption: "Espaço reservado para nova captura",
        placeholder: true,
      },
      {
        alt: "Far Cry Vengeance — Placeholder Screenshot 3",
        caption: "Espaço reservado para nova captura",
        placeholder: true,
      },
    ],
    sections: [
      {
        title: "Controles de Movimento",
        paragraphs: [
          "Vengeance aproveitou os recursos do Wii Remote e do Nunchuk: a mira das armas era feita apontando diretamente para a tela, ataques corpo a corpo respondiam a movimentos de corte, saltos eram acionados erguendo o Nunchuk e o zoom de rifles sniper funcionava aproximando o controle da TV.",
          "O modo multiplayer em tela dividida (Chaos) foi mantido, mas o editor de mapas e o modo online ficaram de fora da versão de Wii.",
        ],
      },
      {
        title: "Recepção",
        paragraphs: [
          "Embora a proposta dos controles por movimento tenha recebido elogios pontuais, o jogo sofreu críticas severas pelo visual datado, cutscenes comprimidas e inteligência artificial limitada, registrando média 44/100 no Metacritic.",
        ],
      },
    ],
  },
  {
    id: 5,
    uid: "fc-paradise-lost",
    title: "Far Cry: Paradise Lost",
    year: 2007,
    release: "10 de outubro de 2007",
    category: "spinoff",
    cover: "fc1pl",
    hasAltLogo: false,
    spotlight: {
      src: "/images/assets/arcade-fc1pl.png",
      badge: "Gabinete Oficial • Global VR (2007)",
      title: "A Máquina de Arcade",
      subtitle:
        "Equipado com tela widescreen HD, duas metralhadoras físicas com retorno tátil (Player 1 e Player 2) e arte exclusiva de Jacutan, o gabinete de Paradise Lost tornou-se uma raridade cultuada entre colecionadores da franquia.",
      alt: "Gabinete oficial de arcade Far Cry: Paradise Lost (Global VR)",
    },
    platforms: ["Arcade"],
    hasSongs: false,
    theme: {
      accent: "#f9a62a",
      secondary: "#ed0000",
      glow: "rgba(249, 166, 42, 0.24)",
    },
    specs: {
      developer: "Global VR",
      publisher: "Ubisoft",
      engine: "CryEngine (Arcade)",
      setting: "Ilha de Jacutan",
      protagonist: "Jack Carver & Parceiro",
      antagonist: "Coronel Crowe (Mutante)",
    },
    availability: {
      status: "arcade",
      note: "Exclusivo de máquinas de fliperama (Global VR) — nunca lançado para PC ou consoles domésticos.",
      stores: [],
    },
    description:
      "Jogo de tiro em trilhos (rail shooter) cooperativo para dois jogadores desenvolvido pela Global VR para arcades, baseado nos cenários, modelos e criaturas de Far Cry Instincts.",
    screenshots: [
      {
        src: "/images/screenshots/fc1pl-002.jpg",
        alt: "Far Cry: Paradise Lost — Ação em trilhos",
        caption: "Combate arcade com metralhadoras montadas",
      },
      {
        src: "/images/screenshots/fc1pl-003.jpg",
        alt: "Far Cry: Paradise Lost — Cenário tropical",
        caption: "Enfrentando mercenários e Trigens mutantes",
      },
    ],
    sections: [
      {
        title: "Sobre a Máquina e Gameplay",
        paragraphs: [
          "Utilizando um gabinete semelhante ao de Aliens: Extermination, dois jogadores assumem Jack Carver e um parceiro equipados com metralhadoras giratórias físicas, foguetes e granadas limitadas, avançando por rotas fixas contra mercenários, Trigens e criaturas mutantes.",
          "Ao concluir os quatro estágios iniciais, um quinto nível secreto é desbloqueado, culminando na batalha final contra um Coronel Crowe transformado por mutagênicos.",
        ],
      },
      {
        title: "Níveis do Arcade",
        list: [
          { title: "Nível 1", content: "The Island (Fácil)" },
          { title: "Nível 2", content: "Native Village (Fácil)" },
          { title: "Nível 3", content: "The Fortress (Médio)" },
          { title: "Nível 4", content: "Rain Forest (Médio)" },
          { title: "Nível 5", content: "The Facility (Difícil — desbloqueável)" },
        ],
      },
    ],
  },
  {
    id: 6,
    uid: "farcry-2",
    title: "Far Cry 2",
    year: 2008,
    release: "21 de outubro de 2008",
    category: "main",
    cover: "fc2",
    hasAltLogo: true,
    villainImage: "/images/villains/villain-fc2.png",
    villainName: "O Chacal",
    trailer: "trailer-fc2",
    platforms: ["PC", "PS3", "Xbox 360"],
    hasSongs: true,
    theme: {
      accent: "#f59e0b",
      secondary: "#c2410c",
      glow: "rgba(245, 158, 11, 0.26)",
    },
    specs: {
      developer: "Ubisoft Montreal",
      publisher: "Ubisoft",
      engine: "Dunia Engine",
      setting: "País Africano Fictício (50 km²)",
      protagonist: "Mercenário selecionável (9 opções)",
      antagonist: "O Chacal (The Jackal)",
      metacritic: "85 / 100",
    },
    availability: {
      status: "available",
      stores: [
        {
          provider: "steam",
          label: "Steam",
          url: "https://store.steampowered.com/app/19900/Far_Cry_2/",
        },
        {
          provider: "ubisoft",
          label: "Ubisoft Connect",
          url: "https://store.ubisoft.com/ofertas/far-cry-2/56c4948488a7e300458b4736.html",
        },
        {
          provider: "xbox",
          label: "Xbox Store",
          url: "https://www.xbox.com/pt-BR/games/store/far-cry-2/br76v821506v",
          editionNote: "Retrocompatível (One / Series)",
        },
      ],
      subscriptions: ["Ubisoft+"],
    },
    description:
      "Primeiro título totalmente desenvolvido pela Ubisoft Montreal na inovadora Dunia Engine, Far Cry 2 transporta a série para um país africano fictício de 50 km² devastado pela guerra civil. Na pele de um mercenário infectado por malária, sua missão é caçar o enigmático traficante de armas conhecido como O Chacal.",
    screenshots: [
      {
        src: "/images/screenshots/fc2-001.jpg",
        alt: "Far Cry 2 — Savana africana e combate",
        caption: "Fogo dinâmico e vegetação destrutível na Dunia Engine",
      },
      {
        src: "/images/screenshots/fc2-002.jpg",
        alt: "Far Cry 2 — Exploração em mundo aberto",
        caption: "50 km² de savanas, desertos e selvas sem telas de carregamento",
      },
      {
        alt: "Far Cry 2 — Placeholder Screenshot 3",
        caption: "Espaço reservado para nova captura",
        placeholder: true,
      },
    ],
    sections: [
      {
        title: "Enredo",
        paragraphs: [
          "Enviado a uma nação africana dilacerada por conflitos armados para eliminar o lendário traficante de armas chamado O Chacal, o protagonista contrai malária severa logo na chegada e falha no atentado inicial.",
          "Preso no meio da guerra civil, o mercenário precisa aceitar contratos das duas facções rivais — UFLL e APR — para sobreviver, conseguir medicamentos e se aproximar do verdadeiro plano do Chacal.",
        ],
      },
      {
        title: "Facções em Guerra",
        list: [
          {
            title: "UFLL — Frente Unida para Libertação e Trabalho",
            content:
              "Movimento liderado por Addi Mbantuwe que se apresenta como a voz do povo oprimido, mas recorre a táticas implacáveis na disputa pelo poder.",
          },
          {
            title: "APR — Aliança para Resistência Popular",
            content:
              "Facção paramilitar comandada por Oliver Tambossa que promete restaurar ordem e estabilidade a qualquer custo, utilizando métodos repressivos.",
          },
          {
            title: "Mercenários e Companheiros (Buddies)",
            content:
              "Combatentes estrangeiros movidos por diamantes que podem atuar como aliados de campo, resgatando o jogador em situações críticas.",
          },
        ],
      },
      {
        title: "Realismo e Imersão",
        paragraphs: [
          "Far Cry 2 tornou-se cultuado pelo realismo visceral: armas enferrujam e travam em pleno tiroteio, o fogo se propaga conforme o vento, o mapa físico é segurado na mão em tempo real e ferimentos exigem animações brutais de primeiros socorros.",
          "Além disso, o diretor Clint Hocking baseou a filosofia sombria do jogo no clássico literário 'O Coração das Trevas' (Joseph Conrad), explorando a ambiguidade moral da guerra.",
        ],
        list: [
          {
            title: "Física de Fogo Revolucionária",
            content: "Chamas se espalham pela vegetação seca seguindo a direção do vento, permitindo cercar acampamentos inteiros.",
          },
          {
            title: "Morte Permanente dos Aliados",
            content: "Se um Buddy cair em combate e não puder ser salvo a tempo, ele morre definitivamente na sua campanha.",
          },
          {
            title: "Teoria do Chacal = Jack Carver",
            content: "Em 2021, o diretor Clint Hocking confirmou que a intenção original da equipe era que O Chacal fosse uma versão mais velha e cínica de Jack Carver.",
          },
        ],
      },
    ],
  },
  {
    id: 7,
    uid: "farcry-3",
    title: "Far Cry 3",
    year: 2012,
    release: "29 de novembro de 2012",
    category: "main",
    cover: "fc3",
    hasAltLogo: true,
    villainImage: "/images/villains/villain-fc3.png",
    villainName: "Vaas Montenegro",
    trailer: "trailer-fc3",
    platforms: ["PC", "PS3", "Xbox 360"],
    hasSongs: true,
    theme: {
      accent: "#ef4444",
      secondary: "#0284c7",
      glow: "rgba(239, 68, 68, 0.26)",
    },
    specs: {
      developer: "Ubisoft Montreal",
      publisher: "Ubisoft",
      engine: "Dunia 2",
      setting: "Ilhas Rook (Pacífico)",
      protagonist: "Jason Brody",
      antagonist: "Vaas Montenegro & Hoyt Volker",
      metacritic: "91 / 100",
    },
    availability: {
      status: "available",
      stores: [
        {
          provider: "steam",
          label: "Steam",
          url: "https://store.steampowered.com/app/220240/Far_Cry_3/",
        },
        {
          provider: "ubisoft",
          label: "Ubisoft Connect",
          url: "https://store.ubisoft.com/ofertas/far-cry-3/56c4947a88a7e300458b45e0.html",
        },
        {
          provider: "xbox",
          label: "Xbox Store",
          url: "https://www.xbox.com/pt-BR/games/store/far-cry-3/bpvj375t1723",
          editionNote: "Versão 360 Retrocompatível",
        },
      ],
      subscriptions: ["Ubisoft+"],
    },
    description:
      "Um dos FPS em mundo aberto mais influentes da história. Em Far Cry 3, Jason Brody viaja às paradisíacas Ilhas Rook com os amigos, mas suas férias viram um pesadelo ao serem capturados pelos piratas do icônico e imprevisível Vaas Montenegro.",
    screenshots: [
      {
        src: "/images/screenshots/fc3-001.jpg",
        alt: "Far Cry 3 — Ilhas Rook",
        caption: "O paraíso tropical das Ilhas Rook dominado pelos piratas",
      },
      {
        src: "/images/screenshots/fc3-002.jpg",
        alt: "Far Cry 3 — Vaas e combate na selva",
        caption: "Combate fluido, furtividade e narrativa inesquecível",
      },
      {
        alt: "Far Cry 3 — Placeholder Screenshot 3",
        caption: "Espaço reservado para nova captura",
        placeholder: true,
      },
    ],
    sections: [
      {
        title: "Enredo",
        paragraphs: [
          "Jason Brody viaja às Ilhas Rook, um arquipélago paradisíaco e isolado, para celebrar com seus amigos e irmãos. O passeio rapidamente se transforma em tragédia quando o grupo é sequestrado por piratas liderados pelo insano Vaas Montenegro.",
          "Após escapar por pouco, Jason une forças aos guerreiros locais Rakyat, guiados pela misteriosa Citra. Para resgatar seus amigos, o jovem turista precisa dominar técnicas de guerrilha, sobreviver à fauna letal e encarar a própria transformação psicológica.",
        ],
      },
      {
        title: "A Fórmula que Revolucionou o Gênero",
        list: [
          {
            title: "Combate e Furtividade",
            content:
              "Abordagem livre em postos avançados com execuções em cadeia, arco e flecha, silenciadores ou ataque frontal.",
          },
          {
            title: "Exploração e Crafting",
            content:
              "Escalada de torres de rádio, caça à fauna diversificada (tigres, tubarões, dragões-de-komodo) e criação de equipamentos e seringas.",
          },
          {
            title: "Legado Narrativo",
            content:
              "Com nota 91/100 no Metacritic e a atuação lendária de Michael Mando como Vaas, definiu o padrão moderno da franquia.",
          },
        ],
      },
      {
        title: "Curiosidades & Legado Cultural",
        list: [
          {
            title: "Vaas Não Existia no Roteiro Original",
            content:
              "O papel original seria um capanga genérico chamado Pyro. A audição improvisada de Michael Mando impressionou tanto a Ubisoft que reescreveram o jogo inteiro ao redor de Vaas.",
          },
          {
            title: "Missão 'Kick the Hornet's Nest'",
            content:
              "Queimar as plantações de maconha com lança-chamas ao som de 'Make It Bun Dem' (Skrillex & Damian Marley) tornou-se uma das missões mais memoráveis da história dos videogames.",
          },
        ],
      },
    ],
  },
  {
    id: 8,
    uid: "fc-blood-dragon",
    title: "Far Cry 3: Blood Dragon",
    year: 2013,
    release: "30 de abril de 2013",
    category: "spinoff",
    cover: "fcbd",
    hasAltLogo: true,
    trailer: "trailer-fcbd",
    platforms: ["PC", "PS3", "Xbox 360", "PS4", "Xbox One"],
    hasSongs: true,
    theme: {
      accent: "#ff007f",
      secondary: "#00e5ff",
      glow: "rgba(255, 0, 127, 0.28)",
    },
    specs: {
      developer: "Ubisoft Montreal",
      publisher: "Ubisoft",
      engine: "Dunia 2",
      setting: "Ilha Distópica (Futuro 2007)",
      protagonist: 'Sargento Rex "Power" Colt',
      antagonist: "Coronel Ike Sloan",
      metacritic: "81 / 100",
    },
    availability: {
      status: "available",
      stores: [
        {
          provider: "steam",
          label: "Steam",
          url: "https://store.steampowered.com/app/233270/Far_Cry_3__Blood_Dragon/",
        },
        {
          provider: "ubisoft",
          label: "Ubisoft Connect",
          url: "https://store.ubisoft.com/ofertas/far-cry-3-blood-dragon/56c4947a88a7e300458b45e4.html",
        },
        {
          provider: "playstation",
          label: "PlayStation Store",
          url: "https://store.playstation.com/pt-br/product/UP0001-CUSA29149_00-FC3BDCE000000000",
          editionNote: "Classic Edition (PS4 / PS5)",
        },
        {
          provider: "xbox",
          label: "Xbox Store",
          url: "https://www.xbox.com/pt-BR/games/store/far-cry-3-blood-dragon-classic-edition/9p40j608126x",
          editionNote: "Classic Edition (One / Series)",
        },
      ],
      subscriptions: ["Ubisoft+", "PS Plus Extra"],
    },
    description:
      "Expansão independente cultuada em estética VHS/cyberpunk dos anos 1980. No futuro distópico de 2007, você controla o ciborgue americano Sargento Rex 'Power' Colt em uma ilha repleta de lasers neon, humor ácido e os temidos Dragões de Sangue.",
    screenshots: [
      {
        src: "/images/screenshots/fcbd-001.jpg",
        alt: "Far Cry 3: Blood Dragon — Dragão de Sangue",
        caption: "Dragões de Sangue bioluminescentes disparando lasers atômicos",
      },
      {
        src: "/images/screenshots/fcbd-002.jpg",
        alt: "Far Cry 3: Blood Dragon — Estética Neon Anos 80",
        caption: "Combate frenético ao som da trilha synthwave do Power Glove",
      },
      {
        alt: "Far Cry 3: Blood Dragon — Placeholder Screenshot 3",
        caption: "Espaço reservado para nova captura",
        placeholder: true,
      },
    ],
    sections: [
      {
        title: "História",
        paragraphs: [
          "O ano é 2007 — uma visão retrofuturista dos filmes de ação dos anos 1980. Após uma guerra nuclear, o mundo é protegido por ciborgues. O Sargento Rex 'Power' Colt (dublado por Michael Biehn, de O Exterminador do Futuro) é enviado a uma ilha secreta para deter seu antigo comandante, o Coronel Ike Sloan, e sua superarma.",
        ],
      },
      {
        title: "Os Dragões de Sangue",
        paragraphs: [
          "Criaturas bioluminescentes gigantescas exclusivas da ilha, os Dragões de Sangue disparam lasers atômicos pelos olhos e são atraídos por corações cibernéticos arrancados de inimigos — permitindo que o jogador os use taticamente para invadir bases inteiras da Força Omega.",
        ],
      },
    ],
  },
  {
    id: 9,
    uid: "fc-classic",
    title: "Far Cry Classic",
    year: 2014,
    release: "12 de fevereiro de 2014",
    category: "remaster",
    cover: "fc1c",
    hasAltLogo: false,
    trailer: "trailer-fc1c",
    platforms: ["PS3", "Xbox 360"],
    hasSongs: false,
    theme: {
      accent: "#f9a62a",
      secondary: "#ed0000",
      glow: "rgba(249, 166, 42, 0.24)",
    },
    specs: {
      developer: "Ubisoft Bukarest",
      publisher: "Ubisoft",
      engine: "CryEngine HD",
      setting: "Arquipélago da Micronésia",
      protagonist: "Jack Carver",
      antagonist: "Dr. Krieger",
      metacritic: "68 / 100",
    },
    availability: {
      status: "legacy",
      note: "Lançado digitalmente para PS3 e Xbox 360 (também na coletânea Far Cry: The Wild Expedition).",
      stores: [],
    },
    description:
      "Versão remasterizada em HD do Far Cry original de 2004, levando pela primeira vez a campanha autêntica de PC aos consoles PlayStation 3 e Xbox 360 em comemoração aos 10 anos da franquia.",
    screenshots: [
      {
        alt: "Far Cry Classic — Placeholder Screenshot 1",
        caption: "Espaço reservado para captura oficial",
        placeholder: true,
      },
      {
        alt: "Far Cry Classic — Placeholder Screenshot 2",
        caption: "Espaço reservado para captura oficial",
        placeholder: true,
      },
      {
        alt: "Far Cry Classic — Placeholder Screenshot 3",
        caption: "Espaço reservado para captura oficial",
        placeholder: true,
      },
    ],
    sections: [
      {
        title: "Sobre a Edição Comemorativa",
        paragraphs: [
          "Diferente da linha Instincts, Far Cry Classic adaptou diretamente a campanha original da Crytek para os controles de console, com gráficos retocados, vegetação atualizada e interface revisada para telas widescreen.",
          "Também integrou a coletânea física Far Cry: The Wild Expedition (lançada na Europa) ao lado de Far Cry 2, Far Cry 3 e Far Cry 3: Blood Dragon.",
        ],
        list: [
          {
            title: "Foco 100% Single-Player",
            content: "Trouxe todas as 20 missões da campanha original de 2004, sem incluir o antigo modo multiplayer de PC.",
          },
          {
            title: "Troféus e Conquistas",
            content: "Adicionou suporte completo a troféus (PS3) e conquistas (Xbox 360) com desafios de furtividade e dificuldade.",
          },
        ],
        relatedLink: {
          title: "Far Cry (2004)",
          href: "/game/farcry",
        },
      },
    ],
  },
  {
    id: 10,
    uid: "farcry-4",
    title: "Far Cry 4",
    year: 2014,
    release: "18 de novembro de 2014",
    category: "main",
    cover: "fc4",
    hasAltLogo: true,
    villainImage: "/images/villains/villain-fc4.png",
    villainName: "Pagan Min",
    trailer: "trailer-fc4",
    platforms: ["PC", "PS3", "PS4", "Xbox 360", "Xbox One"],
    hasSongs: true,
    theme: {
      accent: "#f04e23",
      secondary: "#c72c48",
      glow: "rgba(199, 44, 72, 0.28)",
    },
    specs: {
      developer: "Ubisoft Montreal",
      publisher: "Ubisoft",
      engine: "Dunia 2",
      setting: "Kyrat (Himalaia)",
      protagonist: "Ajay Ghale",
      antagonist: "Pagan Min",
      metacritic: "85 / 100",
    },
    availability: {
      status: "available",
      stores: [
        {
          provider: "steam",
          label: "Steam",
          url: "https://store.steampowered.com/app/298110/Far_Cry_4/",
        },
        {
          provider: "ubisoft",
          label: "Ubisoft Connect",
          url: "https://store.ubisoft.com/ofertas/far-cry-4/56c4947a88a7e300458b45e6.html",
        },
        {
          provider: "playstation",
          label: "PlayStation Store",
          url: "https://store.playstation.com/pt-br/product/UP0001-CUSA00496_00-FC4GAMEPS4000001",
          editionNote: "PS4 (Jogável no PS5)",
        },
        {
          provider: "xbox",
          label: "Xbox Store",
          url: "https://www.xbox.com/pt-BR/games/store/far-cry-4/c0kj40t6cg86",
          editionNote: "Xbox One / Series X|S",
        },
      ],
      subscriptions: ["Ubisoft+", "PS Plus Extra"],
    },
    description:
      "Ambientado em Kyrat, um país fictício nas montanhas do Himalaia, Far Cry 4 acompanha Ajay Ghale em sua jornada para espalhar as cinzas de sua mãe — até cruzar o caminho do excêntrico e carismático tirano Pagan Min e da guerra civil do Caminho Dourado.",
    screenshots: [
      {
        src: "/images/screenshots/fc4-001.jpg",
        alt: "Far Cry 4 — Montanhas de Kyrat",
        caption: "Exploração vertical no Himalaia com gancho, girocóptero e traje planador",
      },
      {
        src: "/images/screenshots/fc4-002.jpg",
        alt: "Far Cry 4 — Combate e elefantes",
        caption: "Batalhas intensas em Kyrat com elefantes e arsenal variado",
      },
      {
        alt: "Far Cry 4 — Placeholder Screenshot 3",
        caption: "Espaço reservado para nova captura",
        placeholder: true,
      },
    ],
    sections: [
      {
        title: "História",
        isSpoiler: true,
        paragraphs: [
          "Ao retornar à sua terra natal para cumprir o último desejo de sua mãe Ishwari, Ajay Ghale é interceptado pelo Exército Real do autoproclamado rei Pagan Min — um ditador elegante, violento e com laços profundos com o passado da família Ghale.",
          "Resgatado pelos rebeldes do Caminho Dourado, Ajay se vê dividido entre as visões opostas de Sabal (tradição) e Amita (modernização a qualquer custo), tomando decisões morais que definem o futuro de Kyrat enquanto desvenda os segredos de seu pai, Mohan Ghale, e o reino místico de Shangri-La.",
        ],
      },
      {
        title: "Gameplay e Novidades",
        paragraphs: [
          "Far Cry 4 expandiu drasticamente a verticalidade com o gancho de escalada e o girocóptero (Buzzer), permitiu montar elefantes como armas vivas de destruição, introduziu a mística jornada de Shangri-La acompanhada por um tigre branco espiritual e trouxe o modo cooperativo livre em mundo aberto.",
        ],
      },
      {
        title: "Recepção",
        paragraphs: [
          "Vencedor de prêmios como Melhor Jogo de Tiro no Golden Joystick Awards, Far Cry 4 é celebrado pela ambientação inesquecível do Himalaia, pela trilha sonora de Cliff Martinez e pela performance marcante de Troy Baker como Pagan Min.",
        ],
      },
      {
        title: "Final Secreto e Expansões",
        list: [
          {
            title: "O Famoso Final Secreto de 15 Minutos",
            content:
              "Inaugurando uma tradição da série: se você simplesmente obedecer Pagan Min na cena inicial e esperar cerca de 13 minutos comendo 'crab rangoon', ele retorna e leva Ajay pacificamente até o santuário de Lakshmana, encerrando o jogo!",
          },
          {
            title: "DLC 'Valley of the Yetis'",
            content:
              "Expansão de campanha ambientada em um vale nevado isolado onde Ajay precisa defender um acampamento contra cultistas e enfrentar Yetis monstruosos.",
          },
        ],
      },
    ],
  },
  {
    id: 11,
    uid: "fc-primal",
    title: "Far Cry Primal",
    year: 2016,
    release: "23 de fevereiro de 2016",
    category: "spinoff",
    cover: "fcprimal",
    hasAltLogo: true,
    trailer: "trailer-fcprimal",
    platforms: ["PC", "PS4", "Xbox One"],
    hasSongs: true,
    theme: {
      accent: "#e68a2e",
      secondary: "#b45309",
      glow: "rgba(230, 138, 46, 0.26)",
    },
    specs: {
      developer: "Ubisoft Montreal",
      publisher: "Ubisoft",
      engine: "Dunia 2",
      setting: "Vale de Oros (10.000 a.C.)",
      protagonist: "Takkar",
      antagonist: "Ull (Udam) & Batari (Izila)",
      metacritic: "76 / 100",
    },
    availability: {
      status: "available",
      stores: [
        {
          provider: "steam",
          label: "Steam",
          url: "https://store.steampowered.com/app/371660/Far_Cry_Primal/",
        },
        {
          provider: "ubisoft",
          label: "Ubisoft Connect",
          url: "https://store.ubisoft.com/ofertas/far-cry-primal/56c4947a88a7e300458b45ea.html",
        },
        {
          provider: "playstation",
          label: "PlayStation Store",
          url: "https://store.playstation.com/pt-br/product/UP0001-CUSA03352_00-PRIMALGAME000001",
          editionNote: "PS4 (Jogável no PS5)",
        },
        {
          provider: "xbox",
          label: "Xbox Store",
          url: "https://www.xbox.com/pt-BR/games/store/far-cry-primal/bv6brsljg4p7",
          editionNote: "Xbox One / Series X|S",
        },
      ],
      subscriptions: ["Ubisoft+", "PS Plus Extra"],
    },
    description:
      "Uma das apostas mais ousadas da franquia: ambientado em 10.000 a.C. na terra pré-histórica de Oros, Far Cry Primal abandona armas de fogo para colocar você no papel de Takkar, o Mestre das Feras da tribo Wenja, lutando pela sobrevivência contra mamutes, tigres dentes-de-sabre e tribos rivais.",
    screenshots: [
      {
        src: "/images/screenshots/fcprimal-001.jpg",
        alt: "Far Cry Primal — Vale de Oros",
        caption: "Sobrevivência na Idade da Pedra com lanças, arcos e fogo",
      },
      {
        src: "/images/screenshots/fcprimal-002.jpg",
        alt: "Far Cry Primal — Mestre das Feras",
        caption: "Domando predadores pré-históricos como dentes-de-sabre e ursos",
      },
      {
        alt: "Far Cry Primal — Placeholder Screenshot 3",
        caption: "Espaço reservado para nova captura",
        placeholder: true,
      },
    ],
    sections: [
      {
        title: "História",
        paragraphs: [
          "Após o fim da última Era do Gelo, Takkar chega ao exuberante vale de Oros para reunir os membros dispersos da tribo Wenja. Guiado pelo xamã Tensay, ele desperta o dom de domar predadores selvagens e lidera seu povo na guerra contra os brutais Udam (comandados por Ull) e os fanáticos do fogo Izila (liderados por Batari).",
        ],
      },
      {
        title: "Língua Própria e Desenvolvimento",
        paragraphs: [
          "Para garantir autenticidade histórica, a Ubisoft contratou linguistas e antropólogos especializados em Proto-Indo-Europeu, criando três variações completas de idiomas falados (Wenja, Udam e Izila) especialmente para o jogo — toda a narrativa é dublada nessas línguas reconstruídas com legendas.",
        ],
      },
    ],
  },
  {
    id: 12,
    uid: "farcry-5",
    title: "Far Cry 5",
    year: 2018,
    release: "27 de março de 2018",
    category: "main",
    cover: "fc5",
    hasAltLogo: true,
    villainImage: "/images/villains/villain-fc5.png",
    villainName: "Joseph Seed",
    trailer: "trailer-fc5",
    platforms: ["PC", "PS4", "Xbox One", "PS5 (60fps)", "Xbox Series (60fps)"],
    hasSongs: true,
    theme: {
      accent: "#3b82f6",
      secondary: "#b91c1c",
      glow: "rgba(59, 130, 246, 0.26)",
    },
    specs: {
      developer: "Ubisoft Montreal & Toronto",
      publisher: "Ubisoft",
      engine: "Dunia 2",
      setting: "Hope County, Montana (EUA)",
      protagonist: "O Recruta (Customizável)",
      antagonist: "Joseph Seed & Família Seed",
      metacritic: "81 / 100",
    },
    availability: {
      status: "available",
      stores: [
        {
          provider: "steam",
          label: "Steam",
          url: "https://store.steampowered.com/app/552520/Far_Cry_5/",
        },
        {
          provider: "ubisoft",
          label: "Ubisoft Connect",
          url: "https://store.ubisoft.com/ofertas/far-cry-5/591567f6ca1a6460388b4568.html",
        },
        {
          provider: "playstation",
          label: "PlayStation Store",
          url: "https://store.playstation.com/pt-br/product/UP0001-CUSA05904_00-FARCRY5GAME00000",
          editionNote: "PS4 / Patch 60fps no PS5",
        },
        {
          provider: "xbox",
          label: "Xbox Store",
          url: "https://www.xbox.com/pt-BR/games/store/far-cry-5/br7x7mvbbqkm",
          editionNote: "One / Series X|S (60fps)",
        },
      ],
      subscriptions: ["Ubisoft+", "Xbox Game Pass", "PS Plus Extra"],
    },
    description:
      "Ambientado no remoto condado de Hope, em Montana, Far Cry 5 coloca você como um jovem delegado preso em uma comunidade tomada pelo culto apocalíptico Projeto Portão do Éden, liderado pelo carismático profeta Joseph Seed e seus irmãos.",
    screenshots: [
      {
        src: "/images/screenshots/fc5-001.jpg",
        alt: "Far Cry 5 — Condado de Hope, Montana",
        caption: "As vastas paisagens rurais de Montana sob controle do culto",
      },
      {
        src: "/images/screenshots/fc5-002.jpg",
        alt: "Far Cry 5 — Combate explosivo",
        caption: "Ação caótica com aliados, veículos e aviões",
      },
      {
        src: "/images/screenshots/fc5-003.jpg",
        alt: "Far Cry 5 — Exploração em Hope County",
        caption: "Liberdade total para libertar as três regiões em qualquer ordem",
      },
      {
        src: "/images/screenshots/fc5-004.jpg",
        alt: "Far Cry 5 — Far Cry Arcade",
        caption: "Editor de mapas Far Cry Arcade com ativos de várias franquias",
      },
      {
        src: "/images/screenshots/fc5-005.jpg",
        alt: "Far Cry 5 — Confronto contra o Projeto Portão do Éden",
        caption: "A atmosfera sombria e inesquecível da família Seed",
      },
    ],
    sections: [
      {
        title: "Enredo",
        paragraphs: [
          "Quando uma operação policial para prender Joseph Seed fracassa de forma catastrófica, o condado de Hope é isolado do resto do país. O jogador — o Recruta — precisa unir os moradores da resistência para libertar três grandes regiões controladas pelos arautos de Joseph: John Seed (Holland Valley), Faith Seed (Henbane River) e Jacob Seed (Whitetail Mountains).",
        ],
      },
      {
        title: "Gameplay e Far Cry Arcade",
        paragraphs: [
          "Pela primeira vez na série, o jogo eliminou a obrigação de escalar torres para revelar o mapa, apostando em exploração orgânica, customização do protagonista, combates aéreos com aviões, companheiros humanos e animais (como o icônico cão Boomer e o urso Cheeseburger) e campanha inteira jogável em modo cooperativo.",
          "Além da campanha, Far Cry Arcade trouxe um editor poderoso com ativos de Assassin's Creed, Watch Dogs e jogos anteriores de Far Cry, rendendo milhares de mapas da comunidade.",
        ],
      },
      {
        title: "Inspiração em Fatos Reais",
        paragraphs: [
          "Para construir o Projeto Portão do Éden com credibilidade, a equipe da Ubisoft consultou especialistas em cultos e pesquisadores de movimentos separatistas norte-americanos, inspirando-se na história de comunidades isoladas e conflitos reais como o cerco de Waco (Ramo Davidiano) e grupos sobrevivencialistas do noroeste dos EUA.",
          "A trilha sonora composta por Dan Romer — incluindo um coral gospel gravado especialmente para os hinos do culto — tornou-se uma das mais aclamadas de toda a história da franquia.",
        ],
      },
      {
        title: "Final Secreto e DLCs do Passe de Temporada",
        list: [
          {
            title: "Final Secreto na Igreja",
            content:
              "Logo na cena inicial, se você se recusar a algemar Joseph Seed por cerca de 2 minutos, o xerife decide ir embora sem iniciar a guerra em Hope County.",
          },
          {
            title: "Hours of Darkness, Lost on Mars e Dead Living Zombies",
            content:
              "O Passe de Temporada levou a fórmula de FC5 para a Guerra do Vietnã, uma invasão alienígena em Marte com Nick Rye e Hurk, e filmes B de zumbis.",
          },
        ],
      },
    ],
  },
  {
    id: 13,
    uid: "fc3-classic",
    title: "Far Cry 3: Classic Edition",
    year: 2018,
    release: "29 de maio de 2018",
    category: "remaster",
    cover: "fc3c",
    hasAltLogo: true,
    trailer: "trailer-fc3c",
    platforms: ["PS4", "Xbox One", "PS5", "Xbox Series X|S"],
    hasSongs: true,
    songsGameId: "farcry-3",
    theme: {
      accent: "#ef4444",
      secondary: "#0284c7",
      glow: "rgba(239, 68, 68, 0.26)",
    },
    specs: {
      developer: "Ubisoft Montreal / Red Storm",
      publisher: "Ubisoft",
      engine: "Dunia 2",
      setting: "Ilhas Rook (Pacífico)",
      protagonist: "Jason Brody",
      antagonist: "Vaas Montenegro & Hoyt Volker",
      metacritic: "70 / 100",
    },
    availability: {
      status: "available",
      note: "Incluído no Passe de Temporada de Far Cry 5 e também vendido separadamente nos consoles modernos.",
      stores: [
        {
          provider: "playstation",
          label: "PlayStation Store",
          url: "https://store.playstation.com/pt-br/product/UP0001-CUSA10357_00-FARCRY3REMASTER0",
          editionNote: "PS4 (Jogável no PS5)",
        },
        {
          provider: "xbox",
          label: "Xbox Store",
          url: "https://www.xbox.com/pt-BR/games/store/far-cry-3-classic-edition/bv2zvp7pjzwl",
          editionNote: "Xbox One / Series X|S",
        },
      ],
      subscriptions: ["PS Plus Extra"],
    },
    description:
      "Relançamento da aclamada campanha single-player de Far Cry 3 otimizada para PlayStation 4 e Xbox One (e jogável no PS5 e Xbox Series X|S), trazendo a qualidade visual da versão de PC para os consoles modernos.",
    screenshots: [
      {
        src: "/images/screenshots/fc3-001.jpg",
        alt: "Far Cry 3: Classic Edition — Ilhas Rook em alta definição",
        caption: "A versão de PC de Far Cry 3 trazida para os consoles modernos",
      },
      {
        src: "/images/screenshots/fc3-002.jpg",
        alt: "Far Cry 3: Classic Edition — Ação nas Ilhas Rook",
        caption: "Campanha single-player completa com todos os pacotes extras",
      },
    ],
    sections: [
      {
        title: "O que Mudou na Classic Edition",
        paragraphs: [
          "Lançada inicialmente com acesso antecipado para compradores do Season Pass de Far Cry 5 e depois de forma avulsa em junho de 2018, a Classic Edition porta os gráficos da versão de PC para PS4 e Xbox One com resolução elevada e melhorias de iluminação e vegetação.",
          "O foco é 100% na campanha single-player original — incluindo as missões bônus do pacote Monkey Business — deixando de fora os antigos modos multiplayer e cooperativo da geração PS3/Xbox 360.",
        ],
        relatedLink: {
          title: "Far Cry 3 (Original)",
          href: "/game/farcry-3",
        },
      },
    ],
  },
  {
    id: 14,
    uid: "fc-new-dawn",
    title: "Far Cry New Dawn",
    year: 2019,
    release: "15 de fevereiro de 2019",
    category: "spinoff",
    cover: "fcnd",
    hasAltLogo: true,
    trailer: "trailer-fcnd",
    platforms: ["PC", "PS4", "Xbox One", "PS5 (60fps)", "Xbox Series (60fps)"],
    hasSongs: true,
    theme: {
      accent: "#ff1f7a",
      secondary: "#7c3aed",
      glow: "rgba(255, 31, 122, 0.28)",
    },
    specs: {
      developer: "Ubisoft Montreal",
      publisher: "Ubisoft",
      engine: "Dunia 2",
      setting: "Hope County Pós-Apocalíptica",
      protagonist: "O Capitão",
      antagonist: "Mickey & Lou (Os Saqueadores)",
      metacritic: "73 / 100",
    },
    availability: {
      status: "available",
      stores: [
        {
          provider: "steam",
          label: "Steam",
          url: "https://store.steampowered.com/app/939960/Far_Cry_New_Dawn/",
        },
        {
          provider: "ubisoft",
          label: "Ubisoft Connect",
          url: "https://store.ubisoft.com/ofertas/far-cry-new-dawn/5bf319696b54a4cdb48b4567.html",
        },
        {
          provider: "playstation",
          label: "PlayStation Store",
          url: "https://store.playstation.com/pt-br/product/UP0001-CUSA13917_00-FARCRYBOWMORE000",
          editionNote: "PS4 / Patch 60fps no PS5",
        },
        {
          provider: "xbox",
          label: "Xbox Store",
          url: "https://www.xbox.com/pt-BR/games/store/far-cry-new-dawn/c1ddw4wtjkmj",
          editionNote: "One / Series X|S (60fps)",
        },
      ],
      subscriptions: ["Ubisoft+", "Xbox Game Pass", "PS Plus Extra"],
    },
    description:
      "Sequência direta de Far Cry 5 ambientada 17 anos após o colapso nuclear. Hope County renasce em uma explosão de cores conhecida como 'Superbloom', mas os sobreviventes enfrentam a fúria dos Saqueadores liderados pelas gêmeas Mickey e Lou.",
    screenshots: [
      {
        src: "/images/screenshots/fcnd-001.jpg",
        alt: "Far Cry New Dawn — Hope County pós-apocalíptica",
        caption: "A estética vibrante do Superbloom 17 anos após Far Cry 5",
      },
      {
        src: "/images/screenshots/fcnd-002.jpg",
        alt: "Far Cry New Dawn — Combate com armas improvisadas",
        caption: "Armas artesanais como o icônico lançador de serras circulares",
      },
      {
        src: "/images/screenshots/fcnd-003.jpg",
        alt: "Far Cry New Dawn — Expedições",
        caption: "Expedições de helicóptero para regiões icônicas fora de Montana",
      },
    ],
    sections: [
      {
        title: "Enredo",
        isSpoiler: true,
        paragraphs: [
          "Dezessete anos após o desfecho explosivo de Far Cry 5, a natureza retomou Hope County em cores vibrantes. O jogador assume o Capitão de segurança enviado por Thomas Rush para ajudar a comunidade de Prosperity a resistir aos brutais Saqueadores comandados pelas gêmeas Mickey e Lou.",
          "Para equilibrar a guerra, o Capitão precisa forjar uma aliança improvável com os enigmáticos seguidores de New Eden — liderados novamente por um Joseph Seed transformado pelo tempo.",
        ],
      },
      {
        title: "Gameplay, Expedições e Elementos de RPG",
        paragraphs: [
          "New Dawn introduziu progressão de base em Prosperity, inimigos e armas divididos em níveis de raridade (como o memorável lançador de serras), postos avançados escaláveis para coletar Etanol e as Expedições — missões fora de Montana em cenários como Alcatraz, um porta-aviões encalhado e um parque de diversões no pântano.",
        ],
      },
    ],
  },
  {
    id: 15,
    uid: "fc-vr",
    title: "Far Cry VR: Dive into Insanity",
    year: 2021,
    release: "10 de junho de 2021",
    category: "spinoff",
    cover: "fcvr",
    hasAltLogo: true,
    trailer: "trailer-fcvr",
    platforms: ["Realidade Virtual (Zero Latency)"],
    hasSongs: false,
    theme: {
      accent: "#00d2ff",
      secondary: "#e02424",
      glow: "rgba(0, 210, 255, 0.26)",
    },
    specs: {
      developer: "Zero Latency & Ubisoft",
      publisher: "Ubisoft",
      engine: "Unreal Engine (Free-Roam VR)",
      setting: "Ilhas Rook (Realidade Virtual)",
      protagonist: "Grupo de até 8 Jogadores",
      antagonist: "Vaas Montenegro",
    },
    availability: {
      status: "vr-venue",
      note: "Experiência presencial cooperativa em arenas de Realidade Virtual da rede Zero Latency ao redor do mundo.",
      stores: [],
    },
    description:
      "Experiência cooperativa de Realidade Virtual em movimento livre (free-roam) para até 8 jogadores, criada pela Ubisoft em parceria com a Zero Latency. Ambientada novamente nas Ilhas Rook, coloca o grupo frente a frente com Vaas Montenegro em cerca de 30 minutos de ação imersiva.",
    screenshots: [
      {
        src: "/images/screenshots/fcvr-001.webp",
        alt: "Far Cry VR — Jogadores na arena Zero Latency",
        caption: "Experiência free-roam VR para até 8 jogadores simultâneos",
      },
      {
        src: "/images/screenshots/fcvr-002.jpg",
        alt: "Far Cry VR — Retorno às Ilhas Rook",
        caption: "Fuga cooperativa das ilhas dominadas pelos piratas de Vaas",
      },
      {
        src: "/images/screenshots/fcvr-003.jpg",
        alt: "Far Cry VR — Combate em realidade virtual",
        caption: "Ação intensa em primeira pessoa com armas físicas rastreadas",
      },
    ],
    sections: [
      {
        title: "A Experiência Zero Latency",
        paragraphs: [
          "Diferente de jogos VR caseiros, Far Cry VR: Dive into Insanity foi projetado exclusivamente para grandes arenas físicas da rede Zero Latency, onde até 8 amigos caminham fisicamente pelo espaço usando headsets VR e rifles rastreados sem fio.",
          "Na trama, o grupo de turistas é capturado por Vaas Montenegro nas Ilhas Rook e precisa lutar lado a lado em selvas, cavernas e alucinações psicodélicas para escapar vivo da ilha.",
        ],
        list: [
          {
            title: "Duração e Cooperativo",
            content: "Sessões presenciais de aproximadamente 30 minutos para equipes de 1 a 8 jogadores simultâneos.",
          },
          {
            title: "Retorno de Vaas",
            content: "Trouxe de volta o universo de Far Cry 3 pouco antes da DLC 'Vaas: Insanidade' de Far Cry 6.",
          },
        ],
      },
    ],
  },
  {
    id: 16,
    uid: "farcry-6",
    title: "Far Cry 6",
    year: 2021,
    release: "7 de outubro de 2021",
    category: "main",
    cover: "fc6",
    hasAltLogo: true,
    villainImage: "/images/villains/villain-fc6.png",
    villainName: "Antón Castillo",
    trailer: "trailer-fc6",
    platforms: ["PC", "PS4", "PS5", "Xbox One", "Xbox Series X|S"],
    hasSongs: true,
    theme: {
      accent: "#f9a62a",
      secondary: "#ed0000",
      glow: "rgba(237, 0, 0, 0.25)",
    },
    specs: {
      developer: "Ubisoft Toronto",
      publisher: "Ubisoft",
      engine: "Dunia 2",
      setting: "Yara (Ilha Caribenha)",
      protagonist: "Dani Rojas",
      antagonist: "Antón Castillo (Giancarlo Esposito)",
      metacritic: "79 / 100",
    },
    availability: {
      status: "available",
      stores: [
        {
          provider: "steam",
          label: "Steam",
          url: "https://store.steampowered.com/app/2369390/Far_Cry_6/",
        },
        {
          provider: "ubisoft",
          label: "Ubisoft Connect",
          url: "https://store.ubisoft.com/ofertas/far-cry-6/5ecd2c925cdf9a1528a8c1d1.html",
        },
        {
          provider: "playstation",
          label: "PlayStation Store",
          url: "https://store.playstation.com/pt-br/product/UP0001-PPSA01876_00-FC6EDSTANDARD000",
          editionNote: "PS4 & PS5",
        },
        {
          provider: "xbox",
          label: "Xbox Store",
          url: "https://www.xbox.com/pt-BR/games/store/far-cry-6/9pbngcvbgml0",
          editionNote: "One / Series X|S",
        },
      ],
      subscriptions: ["Ubisoft+", "Xbox Game Pass", "PS Plus Extra"],
    },
    description:
      "Liderado pela Ubisoft Toronto, Far Cry 6 leva a revolução para Yara — um paraíso caribenho congelado no tempo sob a ditadura implacável de Antón Castillo (Giancarlo Esposito). Como Dani Rojas, você se junta à guerrilha Libertad usando armas Resolver, mochilas Supremos e os carismáticos Amigos.",
    screenshots: [
      {
        src: "/images/screenshots/fc6-001.jpg",
        alt: "Far Cry 6 — Acampamento da Libertad e Chorizo",
        caption: "A guerrilha em Yara acompanhada do inesquecível Chorizo",
      },
      {
        src: "/images/screenshots/fc6-002.jpg",
        alt: "Far Cry 6 — Combate urbano e guerrilha",
        caption: "A primeira grande capital urbana da história da franquia: Esperanza",
      },
      {
        src: "/images/screenshots/fc6-003.jpg",
        alt: "Far Cry 6 — Armas Resolver e veículos",
        caption: "Tanques, cavalos, carros clássicos e arsenal artesanal Resolver",
      },
      {
        src: "/images/screenshots/fc6-004.jpg",
        alt: "Far Cry 6 — Ação frenética em Yara",
        caption: "Combate dinâmico e visual tropical vibrante na Dunia 2",
      },
    ],
    sections: [
      {
        title: "Enredo",
        isSpoiler: true,
        paragraphs: [
          "Em Yara, uma ilha caribenha inspirada em Cuba, o ditador Antón Castillo promete restaurar a glória nacional através do Viviro — um tratamento contra o câncer produzido com trabalho forçado nas plantações de tabaco — enquanto molda seu jovem filho Diego para sucedê-lo.",
          "Após uma tentativa frustrada de fugir para Miami, Dani Rojas (personagem totalmente dublado, masculino ou feminino) une forças a Clara García e ao movimento revolucionário Libertad para libertar cada província e derrubar o regime em Esperanza.",
        ],
      },
      {
        title: "Gameplay, Resolver e Amigos",
        paragraphs: [
          "Far Cry 6 aposta no espírito guerrilheiro 'Resolver': armas improvisadas criativas, mochilas Supremos com habilidades explosivas, cavalos, tanques e os icônicos companheiros animais ('Amigos'), incluindo o crocodilo Guapo, o galo Chicharrón e o dachshund em cadeira de rodas Chorizo.",
        ],
      },
      {
        title: "Elenco, DLCs e Trilha Sonora Brasileira",
        paragraphs: [
          "Com atuação marcante de Giancarlo Esposito (Antón Castillo) e Anthony Gonzalez (Diego), o jogo ainda recebeu três DLCs psicológicas jogáveis na pele dos vilões clássicos Vaas, Pagan Min e Joseph Seed, além da expansão Lost Between Worlds.",
          "Um orgulho especial para os fãs do Brasil: a trilha sonora original foi composta pelo brasileiro Pedro Bromfman, mesclando percussão caribenha, violão flamenco e instrumentos latino-americanos.",
        ],
        list: [
          {
            title: "Final Secreto em Miami",
            content:
              "Assim que você conquista o primeiro barco na ilha inicial, se navegar para longe de Yara em vez de seguir para a revolução, Dani realmente chega às praias de Miami e o jogo termina.",
          },
          {
            title: "Crossovers Gratuitos",
            content:
              "Far Cry 6 recebeu missões especiais gratuitas temáticas de Danny Trejo, Rambo e Stranger Things ('The Vanishing').",
          },
        ],
      },
    ],
  },
];

export const heroGames = games.filter((g) =>
  [
    "farcry",
    "farcry-2",
    "farcry-3",
    "fc-blood-dragon",
    "farcry-4",
    "fc-primal",
    "farcry-5",
    "fc-new-dawn",
    "farcry-6",
  ].includes(g.uid),
);

export function getGameByUid(uid: string): GameItem | undefined {
  return games.find((g) => g.uid === uid);
}

export function getAdjacentGames(uid: string): {
  prev: GameItem | null;
  next: GameItem | null;
} {
  const idx = games.findIndex((g) => g.uid === uid);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? games[idx - 1] : null,
    next: idx < games.length - 1 ? games[idx + 1] : null,
  };
}
