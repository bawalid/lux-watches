const productAssetBase = "/assets/products";
const productImageExtension = "png";

const galleryFrameStyles = {
  "aurum-celestia": [
    "linear-gradient(180deg, rgba(255,248,243,0.98), rgba(238,216,199,0.92))",
    "linear-gradient(180deg, rgba(249,239,230,0.98), rgba(219,190,165,0.92))",
    "linear-gradient(180deg, rgba(250,246,239,0.98), rgba(227,206,178,0.92))",
  ],
  "glacier-prime": [
    "linear-gradient(180deg, rgba(248,252,254,0.98), rgba(219,234,242,0.92))",
    "linear-gradient(180deg, rgba(235,246,251,0.98), rgba(177,208,223,0.9))",
    "linear-gradient(180deg, rgba(244,250,252,0.98), rgba(202,227,239,0.92))",
  ],
  "imperial-slate": [
    "linear-gradient(180deg, rgba(245,245,244,0.98), rgba(220,221,224,0.92))",
    "linear-gradient(180deg, rgba(232,234,237,0.98), rgba(176,182,189,0.92))",
    "linear-gradient(180deg, rgba(245,244,243,0.98), rgba(198,201,205,0.92))",
  ],
  "noir-regatta": [
    "linear-gradient(180deg, rgba(240,240,242,0.98), rgba(203,206,212,0.92))",
    "linear-gradient(180deg, rgba(230,231,234,0.98), rgba(144,148,158,0.92))",
    "linear-gradient(180deg, rgba(243,242,241,0.98), rgba(183,185,190,0.92))",
  ],
  "sable-eclipse": [
    "linear-gradient(180deg, rgba(248,242,235,0.98), rgba(225,200,181,0.92))",
    "linear-gradient(180deg, rgba(239,228,219,0.98), rgba(188,149,121,0.92))",
    "linear-gradient(180deg, rgba(247,239,233,0.98), rgba(210,179,156,0.92))",
  ],
  "verde-meridian": [
    "linear-gradient(180deg, rgba(245,250,247,0.98), rgba(223,236,228,0.92))",
    "linear-gradient(180deg, rgba(225,238,231,0.98), rgba(148,179,163,0.92))",
    "linear-gradient(180deg, rgba(242,249,244,0.98), rgba(195,220,205,0.92))",
  ],
};

const buildVariantImagePath = (slug, variant) => `${productAssetBase}/${slug}-${variant}.${productImageExtension}`;

const buildGallery = (slug) => {
  const frames = galleryFrameStyles[slug] || galleryFrameStyles["aurum-celestia"];

  return [
    {
      id: "hero",
      label: "Vue avant",
      src: buildVariantImagePath(slug, 1),
      background: frames[0],
      imageClassName: "h-[340px] max-w-[260px] md:h-[440px] md:max-w-[320px]",
      caption: "Vue principale du cadran et des proportions generales du boitier.",
    },
    {
      id: "detail",
      label: "Detail du cadran",
      src: buildVariantImagePath(slug, 2),
      background: frames[1],
      imageClassName: "h-[300px] max-w-[210px] scale-110 md:h-[360px] md:max-w-[250px]",
      caption: "Focus sur la texture du cadran et la finition des aiguilles.",
    },
    {
      id: "lifestyle",
      label: "Vue collection",
      src: buildVariantImagePath(slug, 3),
      background: frames[2],
      imageClassName: "h-[280px] max-w-[200px] rotate-[-10deg] md:h-[340px] md:max-w-[240px]",
      caption: "Angle de presentation pense pour montrer la presence au poignet.",
    },
  ];
};

const products = [
  {
    name: "Aurum Celestia",
    slug: "aurum-celestia",
    brand: "Lux Atelier",
    category: "Dress Watch",
    movement: "Automatic",
    description:
      "A slim rose-gold statement watch with a brushed moonphase dial, designed for formal evenings and discerning collectors.",
    price: 12400,
    rating: 4.9,
    countInStock: 5,
    image: buildVariantImagePath("aurum-celestia", 1),
    cardBackground: galleryFrameStyles["aurum-celestia"][0],
    caseSize: "40mm",
    strap: "Brown alligator leather",
    overview:
      "Aurum Celestia equilibre l'elegance d'une piece de gala avec une vraie credibilite technique. Son boitier fin et son cadran inspire des phases de lune en font une montre remarquable tout en restant mesuree au poignet.",
    story:
      "Concue pour les collectionneurs qui privilegient le raffinement formel plutot qu'une accumulation de complications, Aurum Celestia met l'accent sur les proportions, la finition du cadran et une polyvalence durable avec les tenues de soiree comme les silhouettes contemporaines.",
    specs: [
      { label: "Materiau du boitier", value: "Acier poli finition or rose" },
      { label: "Finition du cadran", value: "Ivoire brosse inspire des phases de lune" },
      { label: "Verre", value: "Saphir bombe" },
      { label: "Etancheite", value: "50m" },
      { label: "Garantie", value: "5 ans" },
      { label: "Reference", value: "LC-401" },
    ],
    gallery: buildGallery("aurum-celestia"),
    featured: true,
  },
  {
    name: "Noir Regatta",
    slug: "noir-regatta",
    brand: "Lux Atelier",
    category: "Sport Chronograph",
    movement: "Automatic Chronograph",
    description:
      "A bold black-dial chronograph inspired by grand prix precision, with luminous detailing and a satin titanium case.",
    price: 15800,
    rating: 4.8,
    countInStock: 7,
    image: buildVariantImagePath("noir-regatta", 1),
    cardBackground: galleryFrameStyles["noir-regatta"][0],
    caseSize: "42mm",
    strap: "Integrated rubber strap",
    overview:
      "Noir Regatta est le chronographe le plus energique de la collection, avec une construction en tons sombres, des index appliques et une architecture de boitier inspiree du sport automobile pour un usage quotidien moderne.",
    story:
      "Sa presence reste nette plutot que lourde, grace a des sous-compteurs bien equilibres et a des details luminescents qui conservent une excellente lisibilite du voyage d'affaires aux sorties du soir.",
    specs: [
      { label: "Materiau du boitier", value: "Titane brosse" },
      { label: "Finition du cadran", value: "Obsidienne mate avec disposition tri-compax" },
      { label: "Verre", value: "Saphir antireflet" },
      { label: "Etancheite", value: "100m" },
      { label: "Garantie", value: "5 ans" },
      { label: "Reference", value: "NR-422" },
    ],
    gallery: buildGallery("noir-regatta"),
    featured: true,
  },
  {
    name: "Verde Meridian",
    slug: "verde-meridian",
    brand: "Maison Horlogere",
    category: "Collector Edition",
    movement: "Swiss Automatic",
    description:
      "Deep emerald tones, polished steel architecture, and a quiet GMT complication define this modern travel companion.",
    price: 11200,
    rating: 4.7,
    countInStock: 6,
    image: buildVariantImagePath("verde-meridian", 1),
    cardBackground: galleryFrameStyles["verde-meridian"][0],
    caseSize: "41mm",
    strap: "Steel bracelet",
    overview:
      "Verde Meridian apporte un esprit voyage a la collection avec une lecture GMT discrete, une profondeur emeraude et une construction en acier poli qui parait haut de gamme sans ostentation.",
    story:
      "Les collectionneurs qui veulent de la couleur sans effet de mode apprecient particulierement cette reference pour son bel equilibre entre tenue professionnelle, voyages urbains et style raffine du week-end.",
    specs: [
      { label: "Materiau du boitier", value: "Acier inoxydable poli" },
      { label: "Finition du cadran", value: "Vert emeraude soleille" },
      { label: "Verre", value: "Saphir box" },
      { label: "Etancheite", value: "100m" },
      { label: "Garantie", value: "4 ans" },
      { label: "Reference", value: "VM-318" },
    ],
    gallery: buildGallery("verde-meridian"),
    featured: false,
  },
  {
    name: "Sable Eclipse",
    slug: "sable-eclipse",
    brand: "Maison Horlogere",
    category: "Dress Watch",
    movement: "Hand-Wound",
    description:
      "A restrained masterpiece with a sunburst sable dial, dauphine hands, and a hand-finished movement visible through sapphire.",
    price: 9800,
    rating: 4.6,
    countInStock: 9,
    image: buildVariantImagePath("sable-eclipse", 1),
    cardBackground: galleryFrameStyles["sable-eclipse"][0],
    caseSize: "39mm",
    strap: "Espresso calfskin",
    overview:
      "Sable Eclipse est l'option habillee la plus sobre de la selection, privilegient la chaleur du cadran, l'elegance d'un mouvement manuel fin et des proportions compactes tres confortables au poignet.",
    story:
      "Son attrait repose sur la retenue: un jeu d'aiguilles simple, un espace visuel equilibre et une palette bronze d'inspiration vintage qui donne l'impression d'une piece collectionnee plutot que simplement achetee.",
    specs: [
      { label: "Materiau du boitier", value: "Acier poli ton bronze" },
      { label: "Finition du cadran", value: "Brun sable soleille" },
      { label: "Verre", value: "Saphir avant et arriere" },
      { label: "Etancheite", value: "30m" },
      { label: "Garantie", value: "4 ans" },
      { label: "Reference", value: "SE-309" },
    ],
    gallery: buildGallery("sable-eclipse"),
    featured: false,
  },
  {
    name: "Glacier Prime",
    slug: "glacier-prime",
    brand: "Crown & Tide",
    category: "Dive Watch",
    movement: "Automatic",
    description:
      "A collector-grade diver with an ice-blue bezel, ceramic inserts, and 300m water resistance wrapped in polished steel.",
    price: 13450,
    rating: 4.9,
    countInStock: 4,
    image: buildVariantImagePath("glacier-prime", 1),
    cardBackground: galleryFrameStyles["glacier-prime"][0],
    caseSize: "41mm",
    strap: "Steel bracelet",
    overview:
      "Glacier Prime est la montre de plongee sport-luxe de la collection, associant une palette bleu glace, une integration de bracelet soignee et une forte presence de niveau collection.",
    story:
      "Elle s'adresse aux acheteurs qui veulent une montre a la fois moderne, solide et suffisamment raffinee pour aller bien au-dela d'un usage purement decontracte.",
    specs: [
      { label: "Materiau du boitier", value: "Acier inoxydable avec lunette ceramique" },
      { label: "Finition du cadran", value: "Bleu glace texture givree" },
      { label: "Verre", value: "Saphir plat" },
      { label: "Etancheite", value: "300m" },
      { label: "Garantie", value: "5 ans" },
      { label: "Reference", value: "GP-410" },
    ],
    gallery: buildGallery("glacier-prime"),
    featured: true,
  },
  {
    name: "Imperial Slate",
    slug: "imperial-slate",
    brand: "Crown & Tide",
    category: "Executive",
    movement: "Swiss Automatic",
    description:
      "Crafted for boardroom confidence, this slate-grey piece combines a fluted bezel with a refined power reserve display.",
    price: 14600,
    rating: 4.8,
    countInStock: 3,
    image: buildVariantImagePath("imperial-slate", 1),
    cardBackground: galleryFrameStyles["imperial-slate"][0],
    caseSize: "40mm",
    strap: "Graphite leather strap",
    overview:
      "Imperial Slate est pensee pour un usage quotidien formel, avec un cadran ardoise, un indicateur de reserve de marche discret et une silhouette parfaite avec un vestiaire taille sur mesure.",
    story:
      "La montre se distingue par sa subtilite plutot que par l'exces, ce qui en fait un choix ideal pour les amateurs de luxe discret et de presence elegante en contexte professionnel.",
    specs: [
      { label: "Materiau du boitier", value: "Acier avec lunette cannelee" },
      { label: "Finition du cadran", value: "Texture radiale brosse ardoise" },
      { label: "Verre", value: "Saphir resistant aux rayures" },
      { label: "Etancheite", value: "100m" },
      { label: "Garantie", value: "5 ans" },
      { label: "Reference", value: "IS-406" },
    ],
    gallery: buildGallery("imperial-slate"),
    featured: false,
  },
];

export default products;
