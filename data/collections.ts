export interface CollectionGalleryItem {
  style: string;
  src: string;
  alt: string;
}

export interface CollectionItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  coverImage: string;
  bgGradient: string;
  swatches: string[];
  swText?: string;
  href: string;
  cataloguePdf?: string;
  feats: string[];
  aboutTitle: string;
  aboutParagraphs: string[];
  ctaHeading: string;
  ctaDescription: string;
  gallery: CollectionGalleryItem[];
}

export const collections: CollectionItem[] = [
  {
    id: "hybrid-lam",
    name: "Hybrid Lam",
    tagline: "Always ahead",
    description: "Premium laminate with an Anti Yellow Warranty, made to keep its shade.",
    coverImage: "/img/cover-hybrid-lam.jpg",
    bgGradient: "linear-gradient(135deg, #9A6A58, #3B5B5F)",
    swatches: ["#B48774", "#A19A90", "#CEB6AC", "#356267"],
    swText: "Always ahead",
    href: "/collections/hybrid-lam",
    cataloguePdf: "/catalogue/premier-hybrid-lam-catalogue.pdf",
    feats: [
      "Anti Yellow Warranty",
      "Premium collection",
      "Premier quality check"
    ],
    aboutTitle: "About Hybrid Lam",
    aboutParagraphs: [
      "Hybrid Lam is Premier’s premium laminate collection, made for surfaces that need to keep looking new.",
      "Every sheet comes with Premier’s Anti Yellow Warranty, so lighter shades hold their original colour instead of turning yellow with time.",
      "Ask us for the full shade card, sheet sizes and warranty terms."
    ],
    ctaHeading: "Get the Hybrid Lam catalogue",
    ctaDescription: "See the full range as a PDF, or talk to us about samples and availability.",
    gallery: [
      {
        style: "--s:7;--ar:7/6",
        src: "/img/hl-kitchen.jpg",
        alt: "A kitchen with dark laminate and a wood-fluted tower"
      },
      {
        style: "--s:5;--ar:5/6",
        src: "/img/hl-nursery.jpg",
        alt: "A nursery with blue laminate wardrobe doors"
      },
      {
        style: "--s:5;--ar:5/6",
        src: "/img/hl-cafe.jpg",
        alt: "A sage-green café with laminate wall panels"
      },
      {
        style: "--s:7;--ar:7/6",
        src: "/img/hl-office.jpg",
        alt: "A calm office with laminate desks and drawers"
      }
    ]
  },
  {
    id: "versace-6h",
    name: "Versace 6H",
    tagline: "6H scratch grade",
    description: "100% pure virgin acrylic, 1.5 mm thick, with a 6H scratch grade.",
    coverImage: "/img/cover-versace-6h.jpg",
    bgGradient: "linear-gradient(135deg, #4C513A, #2B2F20)",
    swatches: ["#4C513A", "#888C75", "#F5ECDC", "#BB9A77"],
    swText: "6H scratch grade",
    href: "/collections/versace-6h",
    cataloguePdf: "/catalogue/premier-versace-6h-catalogue.pdf",
    feats: [
      "100% pure virgin acrylic",
      "1.5 mm anti-scratch",
      "6H grade"
    ],
    aboutTitle: "About Versace 6H",
    aboutParagraphs: [
      "Versace 6H is Premier’s premium acrylic collection, made from 100% pure virgin acrylic.",
      "At 1.5 mm thick with a 6H grade, it is built for the surfaces people touch most: wardrobe shutters, kitchen units and feature walls.",
      "The olive, sage, cream and tan palette on the cover is a good starting point for warm, natural interiors."
    ],
    ctaHeading: "Get the Versace 6H catalogue",
    ctaDescription: "See the full range as a PDF, or talk to us about samples and availability.",
    gallery: [
      {
        style: "--s:4;--ar:4/5",
        src: "/img/v6h-lobby.jpg",
        alt: "A lounge with a marble-finish wall"
      },
      {
        style: "--s:4;--ar:4/5",
        src: "/img/v6h-salon-b.jpg",
        alt: "A salon with arched mirrors on a stone-finish wall"
      },
      {
        style: "--s:4;--ar:4/5",
        src: "/img/v6h-salon-a.jpg",
        alt: "Stylists at work in front of mirrors on a stone-finish wall"
      }
    ]
  },
  {
    id: "imazica",
    name: "Imazica",
    tagline: "Design that comes alive",
    description: "Designer acrylic laminates for kids’ spaces. Beautiful walls, long-lasting smiles.",
    coverImage: "/img/cover-imazica.jpg",
    bgGradient: "linear-gradient(135deg, #1F8582, #0F5B63)",
    swatches: ["#34ACAA", "#EE3B7D", "#F37332", "#F68BA9"],
    swText: "Design that comes alive",
    href: "/collections/imazica",
    cataloguePdf: "/catalogue/premier-imazica-catalogue.pdf",
    feats: [
      "Premium high-gloss acrylic finish",
      "Long-lasting, fade-resistant colours",
      "Easy to clean and maintain",
      "Scratch-resistant, durable surface",
      "Hundreds of exciting themes",
      "4 ft × 8 ft panels"
    ],
    aboutTitle: "About Imazica",
    aboutParagraphs: [
      "Transform kids’ spaces with premium designer acrylic laminates. For the first time in India, Premier introduces an exclusive range made for children’s rooms.",
      "Traditional wallpapers fade, peel or lose their charm. Imazica acrylic laminates are a premium, durable alternative: vibrant colours, crystal-clear printing and a high-gloss finish, in a convenient 4 ft × 8 ft panel.",
      "From cartoon characters and superheroes to space adventures, animals, sports, gaming, educational themes and fantasy worlds, the collection is made to inspire creativity, learning and happiness in every child.",
      "Our mission is to create spaces where children can dream, explore, learn and grow. Bring imagination to your walls with India’s newest generation of designer acrylic laminates."
    ],
    ctaHeading: "Get the Imazica catalogue",
    ctaDescription: "See the full range as a PDF, or talk to us about samples and availability.",
    gallery: [
      {
        style: "--s:6;--ar:1/1",
        src: "/img/imz-playroom.jpg",
        alt: "A bright kids’ play room with printed wall panels"
      },
      {
        style: "--s:6;--ar:1/1",
        src: "/img/imz-mermaid.jpg",
        alt: "A mermaid-themed bedroom with a printed wall panel"
      },
      {
        style: "--s:12;--ar:16/7",
        src: "/img/imz-rainbow.jpg",
        alt: "A rainbow wall design and the finished play room"
      }
    ]
  },
  {
    id: "jutex",
    name: "Jutex",
    tagline: "Natural texture",
    description: "A textured Premier laminate collection with a natural character.",
    coverImage: "/img/cover-jutex.jpg",
    bgGradient: "linear-gradient(135deg, #6B5232, #33271A)",
    swatches: ["#8A6B43", "#C9A66B", "#E8D8B8", "#3F4A36"],
    swText: "Natural texture",
    href: "/collections/jutex",
    cataloguePdf: "/catalogue/premier-jutex-catalogue.pdf",
    feats: [
      "Natural textured finish",
      "Premium collection",
      "Premier quality check"
    ],
    aboutTitle: "About Jutex",
    aboutParagraphs: [
      "Jutex is a Premier laminate collection with a natural, textured character.",
      "Download the catalogue to see the finishes, or contact us for samples and availability."
    ],
    ctaHeading: "Get the Jutex catalogue",
    ctaDescription: "See the full range as a PDF, or talk to us about samples and availability.",
    gallery: []
  },
  {
    id: "cork-versace",
    name: "Cork Versace",
    tagline: "Exquisite design",
    description: "90° bendable, borer free and formaldehyde free.",
    coverImage: "/img/cover-cork-versace.jpg",
    bgGradient: "linear-gradient(135deg, #8E2A15, #4D1609)",
    swatches: ["#9E3019", "#BF8B35", "#FFCF91", "#66999A"],
    swText: "Exquisite design",
    href: "/collections/cork-versace",
    cataloguePdf: "/catalogue/premier-cork-versace-catalogue.pdf",
    feats: [
      "90° bendable",
      "Borer free",
      "No formaldehyde",
      "Exquisite design"
    ],
    aboutTitle: "About Cork Versace",
    aboutParagraphs: [
      "Cork Versace is a premium collection designed around the warmth of cork.",
      "It bends to 90°, resists borers and contains no formaldehyde, which makes it a good fit for curved edges, wardrobes and wall panelling in homes.",
      "The red, gold, peach and teal on the cover show the range of the collection: rich, warm and a little unexpected."
    ],
    ctaHeading: "Get the Cork Versace catalogue",
    ctaDescription: "See the full range as a PDF, or talk to us about samples and availability.",
    gallery: []
  },
  {
    id: "sofitek-panels",
    name: "Sofitek Panels",
    tagline: "Panels for interiors",
    description: "Premier’s panel collection for walls and interior features.",
    coverImage: "/img/cover-sofitek-panels.jpg",
    bgGradient: "linear-gradient(135deg, #2C2F3B, #14161F)",
    swatches: ["#2C2F3B", "#A7AABD", "#D4B067", "#F4EADC"],
    swText: "Panels for interiors",
    href: "/collections/sofitek-panels",
    cataloguePdf: "/catalogue/premier-sofitek-panels-catalogue.pdf",
    feats: [
      "Flawless surface texture",
      "Premium collection",
      "Premier quality check"
    ],
    aboutTitle: "About Sofitek Panels",
    aboutParagraphs: [
      "Sofitek Panels is Premier’s panel collection for walls and interior features.",
      "Download the catalogue to see the range, or contact us for samples and availability."
    ],
    ctaHeading: "Get the Sofitek Panels catalogue",
    ctaDescription: "See the full range as a PDF, or talk to us about samples and availability.",
    gallery: []
  },
  {
    id: "ubuntu",
    name: "Ubuntu",
    tagline: "An art laminates series",
    description: "Art laminates in bold geometric patterns of green, orange and lime.",
    coverImage: "/img/cover-ubuntu.jpg",
    bgGradient: "linear-gradient(135deg, #00754B, #003F2D)",
    swatches: ["#00754B", "#F47920", "#D2DE29", "#FDF3E7"],
    swText: "An art laminates series",
    href: "/collections/ubuntu",
    cataloguePdf: "/catalogue/premier-ubuntu-catalogue.pdf",
    feats: [
      "Art laminates series",
      "Bold geometric patterns",
      "Premier quality check"
    ],
    aboutTitle: "About Ubuntu",
    aboutParagraphs: [
      "Ubuntu is an art laminates series from Premier, built around bold geometric patterns in green, orange and lime.",
      "Use it as a feature wall, a headboard backdrop or a statement panel, anywhere the surface itself should be the artwork."
    ],
    ctaHeading: "Get the Ubuntu catalogue",
    ctaDescription: "See the full range as a PDF, or talk to us about samples and availability.",
    gallery: []
  },
  {
    id: "fluted-acrylic",
    name: "Fluted Acrylic",
    tagline: "Ribbed texture, acrylic finish",
    description: "Vertical ribbed texture in Premier’s acrylic range.",
    coverImage: "/img/cover-fluted-acrylic.jpg",
    bgGradient: "linear-gradient(135deg, #1A2490, #07126E)",
    swatches: ["#07126E", "#3F4BB5", "#A7AABD", "#B8860B"],
    swText: "Ribbed texture, acrylic finish",
    href: "/collections/fluted-acrylic",
    cataloguePdf: "/catalogue/premier-fluted-acrylic-catalogue.pdf",
    feats: [
      "Vertical ribbed texture",
      "Premium collection",
      "Premier quality check"
    ],
    aboutTitle: "About Fluted Acrylic",
    aboutParagraphs: [
      "Fluted Acrylic brings a ribbed, vertical-line texture to Premier’s acrylic range.",
      "The grooves add depth and play with light, which suits feature walls, TV units and reception counters."
    ],
    ctaHeading: "Get the Fluted Acrylic catalogue",
    ctaDescription: "See the full range as a PDF, or talk to us about samples and availability.",
    gallery: []
  }
];
