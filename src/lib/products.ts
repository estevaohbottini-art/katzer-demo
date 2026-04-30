export interface Product {
  id: string;
  slug: string;
  name: { pt: string; en: string; es: string; fr: string; de: string };
  description: { pt: string; en: string; es: string; fr: string; de: string };
  category: 'bunk' | 'bed' | 'platform';
  image: string;
  dimensions: string;
  materials: string[];
  certifications: string[];
  loadCapacity: string;
  finish: string;
  targetMarkets: string[];
  featured: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'beliche-monaco',
    name: {
      pt: 'Beliche Mônaco',
      en: 'Monaco Bunk Bed',
      es: 'Litera Mónaco',
      fr: 'Lit Superposé Monaco',
      de: 'Etagenbett Monaco',
    },
    description: {
      pt: 'Beliche premium com estrutura reforçada em pinus FSC, escada lateral integrada e grades de proteção. Ideal para dormitórios infantis e juvenis de alto padrão.',
      en: 'Premium bunk bed with reinforced FSC pine structure, integrated side ladder, and safety rails. Ideal for high-end children\'s and youth bedrooms.',
      es: 'Litera premium con estructura reforzada en pino FSC, escalera lateral integrada y barandillas de seguridad. Ideal para dormitorios infantiles y juveniles de alto nivel.',
      fr: 'Lit superposé premium avec structure en pin FSC renforcé, échelle latérale intégrée et garde-corps de sécurité. Idéal pour les chambres d\'enfants et adolescents haut de gamme.',
      de: 'Premium-Etagenbett mit verstärkter FSC-Kiefernstruktur, integrierter Seitenleiter und Sicherheitsgeländern. Ideal für hochwertige Kinder- und Jugendzimmer.',
    },
    category: 'bunk',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    dimensions: '200 × 90 × 170 cm',
    materials: ['Pinus FSC', 'MDF revestido', 'Parafusos em aço inox'],
    certifications: ['FSC', 'INMETRO', 'CE Mark'],
    loadCapacity: '150 kg por cama',
    finish: 'Laca branca acetinada / Natural',
    targetMarkets: ['USA', 'Europa', 'LATAM'],
    featured: true,
  },
  {
    id: '2',
    slug: 'cama-box-allegra',
    name: {
      pt: 'Cama Box Allegra',
      en: 'Allegra Platform Bed',
      es: 'Cama Box Allegra',
      fr: 'Lit Plateforme Allegra',
      de: 'Plattformbett Allegra',
    },
    description: {
      pt: 'Cama de casal com cabeceira estofada e base box em madeira certificada. Design escandinavo minimalista que atende tendências do mercado europeu.',
      en: 'Double bed with upholstered headboard and certified wood box base. Minimalist Scandinavian design meeting European market trends.',
      es: 'Cama doble con cabecero tapizado y base box en madera certificada. Diseño escandinavo minimalista que responde a las tendencias del mercado europeo.',
      fr: 'Lit double avec tête de lit rembourrée et sommier en bois certifié. Design minimaliste scandinave répondant aux tendances du marché européen.',
      de: 'Doppelbett mit gepolstertem Kopfteil und Bettkasten aus zertifiziertem Holz. Minimalistisches skandinavisches Design für den europäischen Markt.',
    },
    category: 'bed',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    dimensions: '200 × 160 × 120 cm',
    materials: ['Eucalipto FSC', 'Espuma D33', 'Tecido antimicrobiano'],
    certifications: ['FSC', 'OEKO-TEX'],
    loadCapacity: '300 kg',
    finish: 'Nogueira / Carvalho / Cinza',
    targetMarkets: ['Europa', 'USA'],
    featured: true,
  },
  {
    id: '3',
    slug: 'beliche-triplo-atlas',
    name: {
      pt: 'Beliche Triplo Atlas',
      en: 'Atlas Triple Bunk Bed',
      es: 'Litera Triple Atlas',
      fr: 'Lit Triple Superposé Atlas',
      de: 'Dreistöckiges Etagenbett Atlas',
    },
    description: {
      pt: 'Solução de alto rendimento para albergues, pousadas e projetos institucionais. Estrutura modular em aço + madeira, empilhável em 2 ou 3 andares.',
      en: 'High-yield solution for hostels, inns, and institutional projects. Modular steel + wood frame, stackable in 2 or 3 tiers.',
      es: 'Solución de alto rendimiento para albergues, posadas y proyectos institucionales. Estructura modular en acero + madera, apilable en 2 o 3 pisos.',
      fr: 'Solution haute performance pour les auberges, maisons d\'hôtes et projets institutionnels. Cadre modulaire en acier + bois, empilable sur 2 ou 3 niveaux.',
      de: 'Hochleistungslösung für Hostels, Pensionen und institutionelle Projekte. Modulares Stahl+Holz-Gestell, in 2 oder 3 Ebenen stapelbar.',
    },
    category: 'bunk',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
    dimensions: '200 × 90 × 220 cm (3 andares)',
    materials: ['Aço galvanizado', 'Pinus FSC', 'Parafusos estruturais'],
    certifications: ['FSC', 'ISO 9001', 'CE Mark'],
    loadCapacity: '120 kg por cama',
    finish: 'Pintura eletrostática / Natural',
    targetMarkets: ['USA', 'Europa', 'Ásia'],
    featured: true,
  },
  {
    id: '4',
    slug: 'cama-solteiro-natura',
    name: {
      pt: 'Cama Solteiro Natura',
      en: 'Natura Single Bed',
      es: 'Cama Individual Natura',
      fr: 'Lit Simple Natura',
      de: 'Einzelbett Natura',
    },
    description: {
      pt: 'Cama de solteiro em madeira maciça de eucalipto certificado FSC. Acabamento natural que valoriza a textura da madeira. Linha entrada premium.',
      en: 'Single bed in FSC-certified solid eucalyptus wood. Natural finish that highlights the wood texture. Entry-level premium line.',
      es: 'Cama individual en madera maciza de eucalipto certificado FSC. Acabado natural que realza la textura de la madera.',
      fr: 'Lit simple en bois massif d\'eucalyptus certifié FSC. Finition naturelle qui met en valeur la texture du bois.',
      de: 'Einzelbett aus FSC-zertifiziertem Eukalyptus-Massivholz. Natürliche Oberfläche, die die Holzstruktur betont.',
    },
    category: 'bed',
    image: 'https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?w=800&q=80',
    dimensions: '200 × 90 × 90 cm',
    materials: ['Eucalipto FSC maciço', 'Verniz PU'],
    certifications: ['FSC'],
    loadCapacity: '200 kg',
    finish: 'Natural / Mel / Nogueira',
    targetMarkets: ['LATAM', 'Europa'],
    featured: false,
  },
  {
    id: '5',
    slug: 'beliche-marine',
    name: {
      pt: 'Beliche Marine',
      en: 'Marine Bunk Bed',
      es: 'Litera Marine',
      fr: 'Lit Superposé Marine',
      de: 'Etagenbett Marine',
    },
    description: {
      pt: 'Beliche com gavetas embutidas sob a cama inferior e baú de armazenamento. Solução completa para ambientes compactos. Certificação CE para Europa.',
      en: 'Bunk bed with built-in drawers under the lower bed and storage chest. Complete solution for compact spaces. CE certification for Europe.',
      es: 'Litera con cajones integrados bajo la cama inferior y baúl de almacenamiento. Solución completa para espacios compactos.',
      fr: 'Lit superposé avec tiroirs intégrés sous le lit inférieur et coffre de rangement. Solution complète pour espaces compacts.',
      de: 'Etagenbett mit eingebauten Schubladen unter dem unteren Bett und Aufbewahrungsbox. Komplettlösung für kompakte Räume.',
    },
    category: 'bunk',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    dimensions: '200 × 90 × 175 cm',
    materials: ['Pinus FSC', 'MDF lacado', 'Corrediças amortecidas'],
    certifications: ['FSC', 'CE Mark', 'INMETRO'],
    loadCapacity: '150 kg por cama',
    finish: 'Branco / Azul naval / Cinza',
    targetMarkets: ['Europa', 'USA'],
    featured: false,
  },
  {
    id: '6',
    slug: 'cama-casal-oslo',
    name: {
      pt: 'Cama Oslo King',
      en: 'Oslo King Bed',
      es: 'Cama Oslo King',
      fr: 'Grand Lit Oslo',
      de: 'Oslo Kingsize-Bett',
    },
    description: {
      pt: 'Cama king size com estrutura modular para container FCL otimizado. Design atemporal em carvalho europeu FSC. Linha export premium com certificação OEKO-TEX.',
      en: 'King size bed with modular structure optimized for FCL containers. Timeless design in FSC European oak. Premium export line with OEKO-TEX certification.',
      es: 'Cama king size con estructura modular optimizada para contenedores FCL. Diseño atemporal en roble europeo FSC.',
      fr: 'Lit king size avec structure modulaire optimisée pour conteneurs FCL. Design intemporel en chêne européen FSC.',
      de: 'Kingsize-Bett mit modularer Struktur für optimierte FCL-Container. Zeitloses Design aus FSC-europäischer Eiche.',
    },
    category: 'bed',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
    dimensions: '200 × 193 × 110 cm',
    materials: ['Carvalho europeu FSC', 'MDF HDF', 'Cola sem solvente'],
    certifications: ['FSC', 'OEKO-TEX', 'CE Mark'],
    loadCapacity: '400 kg',
    finish: 'Carvalho natural / Wengue / Cinza cimento',
    targetMarkets: ['Europa', 'USA', 'Ásia'],
    featured: true,
  },
];

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
