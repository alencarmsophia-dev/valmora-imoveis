export const WHATSAPP_NUMBER = "5599984731371";
export const STORAGE_SAVED_KEY = "valmora_v5_saved";

export function formatBRL(v: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(v);
}

export function openWhatsApp(msg: string) {
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
    "_blank",
    "noopener,noreferrer"
  );
}

export interface ResidenceItem {
  id: string;
  roman: string;
  name: string;
  category: "beira-rio" | "condominio" | "cobertura";
  categoryLabel: string;
  location: string;
  price: number;
  area: string;
  lot: string;
  suites: string;
  garage: string;
  img: string;
  webp: string;
  desc: string;
  highlights: string[];
}

export const RESIDENCES: ResidenceItem[] = [
  {
    id: "mirante-do-rio",
    roman: "I",
    name: "Casa Mirante do Rio",
    category: "beira-rio",
    categoryLabel: "Beira-Rio",
    location: "Beira-Rio · Imperatriz – MA",
    price: 6800000,
    area: "680 m²",
    lot: "1.120 m²",
    suites: "5 Suítes",
    garage: "6 Vagas",
    img: "/assets/img/residencia-01.jpg",
    webp: "/assets/img/residencia-01.webp",
    desc: "Arquitetura modernista branca com grandes balanços, jardim de palmeiras imperiais e piscina raia integrada ao living panorâmico.",
    highlights: [
      "Pé-direito duplo de 6,4 m com esquadrias recolhíveis",
      "Adega climatizada em pedra natural para 320 rótulos",
      "Automação residencial integral e usina solar fotovoltaica",
    ],
  },
  {
    id: "vila-do-parque",
    roman: "II",
    name: "Casa Térrea Vila do Parque",
    category: "condominio",
    categoryLabel: "Condomínio",
    location: "Cond. Eco Park · Imperatriz – MA",
    price: 890000,
    area: "185 m²",
    lot: "300 m²",
    suites: "3 Suítes",
    garage: "2 Vagas",
    img: "/assets/img/residencia-06.jpg",
    webp: "/assets/img/residencia-06.webp",
    desc: "Casa térrea prática e luminosa em condomínio fechado, com fachada em ripado natural, pedra rústica e garagem coberta para dois veículos.",
    highlights: [
      "Planta térrea funcional sem degraus e integração sala-cozinha",
      "Área gourmet coberta com churrasqueira e quintal gramado",
      "Condomínio com portaria 24h, quadra e parque infantil",
    ],
  },
  {
    id: "pavilhao-cedro",
    roman: "III",
    name: "Pavilhão Cedro & Vidro",
    category: "condominio",
    categoryLabel: "Condomínio",
    location: "Reserva Imperial · Imperatriz – MA",
    price: 5200000,
    area: "540 m²",
    lot: "900 m²",
    suites: "4 Suítes",
    garage: "4 Vagas",
    img: "/assets/img/residencia-02.jpg",
    webp: "/assets/img/residencia-02.webp",
    desc: "Horizontalidade acolhedora em forro de cedro maciço, vidro estrutural e iluminação cênica pensada para o entardecer.",
    highlights: [
      "Varanda gourmet contínua com lareira externa e espelho d'água",
      "Suíte master com jardim privativo e banho em travertino",
      "Condomínio fechado com segurança perimetral 24h",
    ],
  },
  {
    id: "sobrado-alvorada",
    roman: "IV",
    name: "Sobrado Alvorada",
    category: "condominio",
    categoryLabel: "Condomínio",
    location: "Cond. Quinta do Sol · Imperatriz – MA",
    price: 1150000,
    area: "215 m²",
    lot: "320 m²",
    suites: "3 Suítes",
    garage: "2 Vagas",
    img: "/assets/img/residencia-07.jpg",
    webp: "/assets/img/residencia-07.webp",
    desc: "Sobrado contemporâneo de linhas limpas com sacada em vidro, brises metálicos e setorização íntima reservada no pavimento superior.",
    highlights: [
      "Suíte do casal com closet, varanda privativa e persiana automatizada",
      "Sala de estar e jantar integradas com iluminação natural",
      "Infraestrutura pronta para energia solar e ar-condicionado",
    ],
  },
  {
    id: "cobertura-horizonte",
    roman: "V",
    name: "Cobertura Horizonte Sul",
    category: "cobertura",
    categoryLabel: "Cobertura",
    location: "Orla do Tocantins · Imperatriz – MA",
    price: 4650000,
    area: "490 m²",
    lot: "Duplex Linear",
    suites: "4 Suítes",
    garage: "5 Vagas",
    img: "/assets/img/residencia-03.jpg",
    webp: "/assets/img/residencia-03.webp",
    desc: "Terraço panorâmico em travertino bruto com lounge rebaixado, vista permanente para o rio Tocantins e elevador privativo.",
    highlights: [
      "Sky lounge com firepit a gás e paisagismo tropical elevado",
      "Elevador social com biometria e hall exclusivo",
      "Acústica reforçada com vidros laminados de controle solar",
    ],
  },
  {
    id: "casa-varanda-gourmet",
    roman: "VI",
    name: "Casa Varanda Gourmet",
    category: "condominio",
    categoryLabel: "Condomínio",
    location: "Cond. Jardins do Lago · Imperatriz – MA",
    price: 940000,
    area: "195 m²",
    lot: "330 m²",
    suites: "3 Suítes",
    garage: "2 Vagas",
    img: "/assets/img/residencia-08.jpg",
    webp: "/assets/img/residencia-08.webp",
    desc: "Residência térrea aconchegante com varanda gourmet em forro amadeirado, bancada em pedra natural e piscina compacta com jardim privativo.",
    highlights: [
      "Espaço gourmet completo integrado à piscina aquecida",
      "Piso atérmico em pedra natural no deck e muros com cerca viva",
      "Cozinha planejada com despensa e área de serviço reservada",
    ],
  },
  {
    id: "villa-basalto",
    roman: "VII",
    name: "Villa Basalto & Freijó",
    category: "condominio",
    categoryLabel: "Condomínio",
    location: "Jardins de Imperatriz – MA",
    price: 7900000,
    area: "760 m²",
    lot: "1.350 m²",
    suites: "5 Suítes",
    garage: "6 Vagas",
    img: "/assets/img/residencia-04.jpg",
    webp: "/assets/img/residencia-04.webp",
    desc: "Pátio interno brutalista em concreto ripado e brises de freijó, contornado por piscina em basalto escuro sob palmeiras.",
    highlights: [
      "Pátio central com microclima natural e ventilação cruzada",
      "Raia de natação de 22 metros revestida em pedra basalto",
      "Escritório independente com acesso reservado",
    ],
  },
  {
    id: "sobrado-esquina-cedro",
    roman: "VIII",
    name: "Sobrado Esquina do Cedro",
    category: "condominio",
    categoryLabel: "Condomínio",
    location: "Cond. Portal das Águas · Imperatriz – MA",
    price: 1380000,
    area: "245 m²",
    lot: "390 m²",
    suites: "4 Quartos",
    garage: "3 Vagas",
    img: "/assets/img/residencia-09.jpg",
    webp: "/assets/img/residencia-09.webp",
    desc: "Sobrado de esquina com hall envidraçado em pé-direito duplo, painéis amadeirados e fachada ventilada voltada para o nascente.",
    highlights: [
      "Lote de esquina com duas frentes ajardinadas e excelente ventilação",
      "Quarto reversível no térreo ideal para escritório ou hóspedes",
      "Garagem coberta com acesso lateral direto para o quintal",
    ],
  },
  {
    id: "espelho-azul",
    roman: "IX",
    name: "Residência Espelho Azul",
    category: "beira-rio",
    categoryLabel: "Beira-Rio",
    location: "Alto da Colina · Imperatriz – MA",
    price: 9400000,
    area: "840 m²",
    lot: "1.600 m²",
    suites: "6 Suítes",
    garage: "8 Vagas",
    img: "/assets/img/residencia-05.jpg",
    webp: "/assets/img/residencia-05.webp",
    desc: "Pavilhão envidraçado de pé-direito duplo com escada helicoidal escultural em travertino refletida sobre espelho d'água.",
    highlights: [
      "Escada escultural autoportante em pedra natural iluminada",
      "Spa privativo com sauna úmida, sala de cinema e academia",
      "Jardim assinado com irrigação automatizada e iluminação cenográfica",
    ],
  },
  {
    id: "casa-linha-clara",
    roman: "X",
    name: "Casa Térrea Linha Clara",
    category: "condominio",
    categoryLabel: "Condomínio",
    location: "Cond. Recanto Verde · Imperatriz – MA",
    price: 780000,
    area: "165 m²",
    lot: "275 m²",
    suites: "3 Quartos",
    garage: "2 Vagas",
    img: "/assets/img/residencia-10.jpg",
    webp: "/assets/img/residencia-10.webp",
    desc: "Projeto térreo atual e acolhedor com volumetria em concreto claro, porta pivotante em madeira e living iluminado por pele de vidro.",
    highlights: [
      "Excelente custo-benefício em condomínio familiar tranquilo",
      "Sala com pé-direito elevado de 4,2 m e jardim frontal planejado",
      "Suíte principal com porta-balcão para o jardim dos fundos",
    ],
  },
  {
    id: "sobrado-jardim-interno",
    roman: "XI",
    name: "Sobrado Jardim Interno",
    category: "condominio",
    categoryLabel: "Condomínio",
    location: "Cond. Bela Vista · Imperatriz – MA",
    price: 1490000,
    area: "260 m²",
    lot: "400 m²",
    suites: "3 Suítes + Escritório",
    garage: "2 Vagas",
    img: "/assets/img/residencia-11.jpg",
    webp: "/assets/img/residencia-11.webp",
    desc: "Sobrado familiar com base revestida em pedra natural, portas de correr amplas e varanda sombreada voltada para o gramado privativo.",
    highlights: [
      "Integração total entre sala, cozinha gourmet e varanda externa",
      "Quintal gramado amplo com paisagismo e iluminação indireta",
      "Escritório privativo e 3 suítes bem distribuídas no piso superior",
    ],
  },
];

export const HERO_SCENES = [
  {
    kicker: "VALMORA · IMPERATRIZ – MA",
    titleBefore: "Arquitetura que ",
    titleEm: "permanece.",
    webp: "/assets/img/hero-principal.webp",
    jpg: "/assets/img/hero-principal.jpg",
    alt: "Residência contemporânea em concreto e travertino sobre espelho d'água ao pôr do sol",
  },
  {
    kicker: "BEIRA-RIO · CONCRETO & VIDRO",
    titleBefore: "Vãos livres, luz e ",
    titleEm: "silêncio.",
    webp: "/assets/img/capa-02-arquitetura.webp",
    jpg: "/assets/img/capa-02-arquitetura.jpg",
    alt: "Residência em balanço arquitetônico ao entardecer",
  },
  {
    kicker: "JARDINS · PAISAGEM PRIVATIVA",
    titleBefore: "Onde abrigo encontra ",
    titleEm: "horizonte.",
    webp: "/assets/img/capa-03-limiar.webp",
    jpg: "/assets/img/capa-03-limiar.jpg",
    alt: "Pavilhão em travertino com piscina infinita",
  },
  {
    kicker: "INTERIORES · TRAVERTINO & LINHO",
    titleBefore: "Matéria nobre ",
    titleEm: "sem excessos.",
    webp: "/assets/img/capa-04-interior.webp",
    jpg: "/assets/img/capa-04-interior.jpg",
    alt: "Interior em travertino bruto e linho banhado por luz natural",
  },
];

export const HOTSPOTS = [
  {
    key: "beiral",
    label: "Beiral 3,2m",
    kicker: "CONFORTO TÉRMICO · IMPERATRIZ",
    title: "Balanço estrutural que protege a fachada do sol da tarde.",
    desc: "Beiral monolítico em concreto aparente com forro ripado em madeira nobre e luz linear 2700K embutida, reduzindo em até 6°C o calor interno.",
  },
  {
    key: "vidro",
    label: "Vidro Acústico",
    kicker: "ESQUADRIAS PISO-TETO · ACÚSTICA",
    title: "Transparência total sem abrir mão do silêncio.",
    desc: "Vidros laminados duplos com filtro UV 99% e perfis recolhíveis que unem sala de estar, varanda e piscina em um único plano.",
  },
  {
    key: "raia",
    label: "Raia Infinita",
    kicker: "LAZER PRIVATIVO · PEDRA NATURAL",
    title: "Raia de borda infinita com deck atérmico em travertino.",
    desc: "Tratamento automatizado por ozônio, aquecimento solar integrado e iluminação subaquática dimerizável para o entardecer.",
  },
  {
    key: "jardim",
    label: "Jardim Perimetral",
    kicker: "PRIVACIDADE PERIMETRAL · PAISAGISMO",
    title: "Cinturão verde tropical com irrigação inteligente.",
    desc: "Palmeiras adultas e folhagens nativas que formam barreira visual natural, preservando o silêncio e o microclima da residência.",
  },
];

export const PILLARS = [
  {
    key: "luz",
    roman: "I",
    label: "Luz",
    tag: "ORIENTAÇÃO SOLAR & CONFORTO TÉRMICO",
    title: "A luz como matéria estrutural.",
    desc: "Selecionamos projetos cuja implantação privilegia ventilação cruzada, beirais profundos e insolação matinal filtrada — desenhando sombras vivas ao longo do dia.",
    specs: [
      "Beirais de 2,4 m a 4,0 m",
      "Esquadrias piso-teto termoacústicas",
      "Iluminação cênica 2700K",
    ],
  },
  {
    key: "materialidade",
    roman: "II",
    label: "Materialidade",
    tag: "PEDRA, MADEIRA & CONCRETO APARENTE",
    title: "Materiais que envelhecem com nobreza.",
    desc: "Priorizamos superfícies honestas e atemporais: travertino bruto, concreto ripado, basalto e madeiras brasileiras certificadas.",
    specs: [
      "Travertino romano levigado",
      "Freijó e cedro maciço",
      "Metais escovados de alta durabilidade",
    ],
  },
  {
    key: "proporcao",
    roman: "III",
    label: "Proporção",
    tag: "ESCALA HUMANA & FLUIDEZ DE PLANTA",
    title: "Amplitude sem perder o acolhimento.",
    desc: "Cada residência passa por análise de circulação, setorização íntima e relação entre pé-direito e mobiliário.",
    specs: [
      "Integração social contínua",
      "Ala íntima acusticamente isolada",
      "Circulação de serviço independente",
    ],
  },
  {
    key: "paisagem",
    roman: "IV",
    label: "Paisagem",
    tag: "ENTORNO, PRIVACIDADE & HORIZONTE",
    title: "Vistas definitivas e silêncio protegido.",
    desc: "Avaliamos gabaritos vizinhos, topografia e recuos estratégicos para assegurar privacidade visual e valorização consistente.",
    specs: [
      "Paisagismo tropical consolidado",
      "Recuos de privacidade absoluta",
      "Eixos nobres de Imperatriz – MA",
    ],
  },
];

export const EXPERTISE_ITEMS = [
  {
    roman: "I",
    title: "Curadoria & Acesso Off-Market",
    desc: "Mapeamento confidencial de residências que não circulam em portais abertos, cruzando arquitetura, incidência solar e potencial de valorização em Imperatriz.",
  },
  {
    roman: "II",
    title: "Diligência Jurídica & Registral",
    desc: "Auditoria completa de matrículas, certidões vintenárias, habite-se e regularidade fiscal antes de qualquer assinatura.",
  },
  {
    roman: "III",
    title: "Negociação Sob Sigilo",
    desc: "Condução direta entre comprador e proprietário com confidencialidade patrimonial e alinhamento junto a mesas de crédito Private.",
  },
  {
    roman: "IV",
    title: "Escrituração & Entrega de Chaves",
    desc: "Acompanhamento presencial em cartório e suporte pós-aquisição com arquitetos parceiros.",
  },
];
