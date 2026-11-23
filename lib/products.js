export const SHOW_PRICES = true;


export const categories = [
  {
    id: "titanium-dioxide",
    label: "Titanium Dioxide",
    icon: "atom",
    tagline: "Rutile TiO₂ grades from leading producers",
    blurb:
      "Rutile titanium dioxide (TiO₂) grades from leading global and Chinese producers – the white pigment behind paints, coatings, plastics, inks and thermoplastic road-marking paint.",
    uses: ["Paints & coatings", "Plastic compounds & masterbatches", "Inks & coatings", "Hot-melt road marking paint"],
    features: [
      "Rutile crystal form for strong whiteness and opacity",
      "Grades from leading global and Chinese producers",
      "Suited to paints, plastics, inks and road marking",
      "Grade selection help matched to your application",
    ],
  },
  {
    id: "road-marking-paint",
    label: "Road Marking Paint",
    icon: "road",
    tagline: "Hot-applied thermoplastic paint",
    blurb:
      "Hot-applied thermoplastic road-marking paint in powder form for highways, zebra crossings, convex (raised) markings and standard lane lines.",
    uses: ["Highways & expressways", "Zebra crossings", "Lane & edge lines", "Convex / raised markings"],
    features: [
      "Hot-applied thermoplastic in powder form",
      "Options for highways, crossings and lane lines",
      "Pairs with glass beads for retro-reflective finish",
      "Materials and marking machines from one supplier",
    ],
  },
  {
    id: "glass-beads",
    label: "Glass Beads",
    icon: "circles",
    tagline: "Road-marking, casting & grinding beads",
    blurb:
      "Glass beads for retro-reflective road markings (drop-on and intermix, BS 6088 A/B) plus casting and grinding beads for industrial use.",
    uses: ["Drop-on road-marking beads", "Intermix beads for thermoplastic", "Grinding & milling media", "Casting & surface finishing"],
    features: [
      "Drop-on and intermix grades (BS 6088 A/B)",
      "Casting and grinding beads for industrial use",
      "Helps road markings stay visible at night",
      "Pairs with our thermoplastic paint range",
    ],
  },
  {
    id: "hydrocarbon-resins",
    label: "Hydrocarbon Resins",
    icon: "network",
    tagline: "C5, C9 & hydrogenated grades",
    blurb:
      "C5 and C9 hydrocarbon resins, including hydrogenated and water-white grades, used as tackifiers and binders.",
    uses: ["Hot-melt adhesives", "Hot-melt road-marking paint", "Inks, paints & coatings", "Rubber compounding"],
    features: [
      "C5, C9 and hydrogenated grades available",
      "Water-white options for colour-sensitive uses",
      "Works as a tackifier or binder",
      "Used across adhesives, inks, paints and rubber",
    ],
  },
  {
    id: "stearates",
    label: "Stearates",
    icon: "layers",
    tagline: "Zinc, calcium & aluminium stearates",
    blurb:
      "Zinc, calcium and aluminium stearate powders for plastics, paints, rubber and other industrial processes, including food-grade calcium stearate.",
    uses: ["Plastics processing", "Paints & coatings", "Rubber", "Lubricants & release"],
    features: [
      "Zinc, calcium and aluminium stearate options",
      "Fine powders for easy dispersion",
      "Food-grade calcium stearate available",
      "Used as lubricant, stabiliser and release agent",
    ],
  },
  {
    id: "industrial-chemicals",
    label: "Industrial Chemicals",
    icon: "flask",
    tagline: "Powders & additives for industry",
    blurb:
      "Industrial-grade chemical powders and additives supplied for manufacturing, formulation and processing.",
    uses: ["Manufacturing & formulation", "Paints, inks & coatings", "Plastics & rubber", "Lubricants, agriculture & pesticides"],
    features: [
      "Industrial-grade powders and additives",
      "Branded and technical grades",
      "One supplier for many raw materials",
      "Responsive quotes for your volume",
    ],
  },
  {
    id: "starch",
    label: "Starch Powder",
    icon: "sprout",
    tagline: "Tapioca & maize starch",
    blurb:
      "Tapioca and maize starch powders, including food-grade options, for industrial and food applications.",
    uses: ["Adhesives & binders", "Food processing (food-grade)", "Industrial formulations"],
    features: [
      "Tapioca and maize starch options",
      "Food-grade options available",
      "Imported and domestic sourcing",
      "Suited to adhesives, binders and formulations",
    ],
  },
  {
    id: "road-marking-machines",
    label: "Road Marking Machines",
    icon: "cog",
    tagline: "Thermoplastic marking equipment",
    blurb:
      "Thermoplastic road-marking machines and allied process equipment – from compact convex-marking units to fully automatic 650 kg systems – supplied alongside the marking materials.",
    uses: ["Highway line marking", "Zebra crossings & arrows", "Convex marking", "Thermoplastic paint preparation"],
    features: [
      "Range from compact units to fully automatic systems",
      "Supplied alongside marking materials",
      "Suited to highways, crossings and convex marking",
      "Process equipment for paint preparation",
    ],
  },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));




const P = (slug, name, category, price = null, unit = null, image = null, images = null) => ({
  slug,
  name,
  category,
  price,
  unit,
  image,
  images,
});

const TIO2 = {
  dawn: "/images/products/dawn-r2195-road-marking-titanium-dioxide.png",
  dawnAlt: "/images/products/dawn-r-2195-titanium-dioxide.png",
  jinhai: "/images/products/jinhai-r6618-rutile-titanium-dioxide.png",
  pangang: "/images/products/pangang-r248-titanium-dioxide.png",
  tiPure: "/images/products/dupont-ti-pure-r104-technical-grade-titanium-dioxide.png",
  bluestar818: "/images/products/tt-r-818.jpg",
  bluestar878: "/images/products/tt-r-878-pic.jpg",
  ttB101: "/images/products/titanium-dioxide-anatase-b101.jpg",
};

const data = [
  /* Titanium dioxide */
  P(
    "dawn-r2195-road-marking-titanium-dioxide",
    "Dawn R2195 Road Marking Titanium Dioxide",
    "titanium-dioxide",
    225,
    "Kg",
    "/images/products/dawn-r2195-road-marking-titanium-dioxide.png",
    [TIO2.dawn, TIO2.dawnAlt, TIO2.bluestar818]
  ),
  P(
    "jinhai-r6618-rutile-titanium-dioxide",
    "Jinhai R6618 Rutile Titanium Dioxide",
    "titanium-dioxide",
    233,
    "Kg",
    "/images/products/jinhai-r6618-rutile-titanium-dioxide.png",
    [TIO2.jinhai, TIO2.pangang, TIO2.tiPure]
  ),
  P(
    "pangang-r248-titanium-dioxide",
    "Pangang R248 Titanium Dioxide",
    "titanium-dioxide",
    225,
    "Kg",
    "/images/products/pangang-r248-titanium-dioxide.png",
    [TIO2.pangang, TIO2.jinhai, TIO2.dawnAlt]
  ),
  P(
    "bluestar-r818-rutile-titanium-dioxide",
    "Bluestar R818 Rutile Titanium Dioxide",
    "titanium-dioxide",
    225,
    "Kg",
    "/images/products/tt-r-818.jpg",
    [TIO2.bluestar818, TIO2.bluestar878, TIO2.ttB101]
  ),
  P("bluestar-r878-titanium-dioxide-rutile", "Bluestar R878 Titanium Dioxide Rutile", "titanium-dioxide", 225, "Kg", "/images/products/tt-r-878-pic.jpg"),
  P("tikon-tr-33-rutile-titanium-dioxide", "TiKON TR-33 Rutile Titanium Dioxide", "titanium-dioxide"),
  P("venator-tioxide-tr28", "Venator TIOXIDE TR28", "titanium-dioxide"),
  P("titanium-dioxide-r-298", "Titanium Dioxide R-298", "titanium-dioxide"),
  P("titanium-dioxide-rutile-r-902", "Titanium Dioxide Rutile R-902", "titanium-dioxide"),
  P("cristal-tr-36-rutile-titanium-dioxide", "Cristal TR-36 Rutile Titanium Dioxide", "titanium-dioxide"),
  P("r-249-titanium-dioxide-rutile", "R-249 Titanium Dioxide Rutile", "titanium-dioxide"),
  P("titanium-dioxide-r-104", "Titanium Dioxide R-104", "titanium-dioxide"),
  P("tyr-588-titanium-dioxide-rutile", "TYR-588 Titanium Dioxide Rutile", "titanium-dioxide"),
  P("titanium-dioxide-r-3395", "Titanium Dioxide R-3395", "titanium-dioxide"),

  /* Industrial chemicals */
  P("sodium-benzoate-powder", "Sodium Benzoate Powder", "industrial-chemicals", 215, "Kg", "/images/products/sodium-benzoate-powder.jpg"),
  P("white-zinc-sulphate-powder", "White Zinc Sulphate Powder", "industrial-chemicals", 44, "Kg", "/images/products/zinc-sulphate.jpg"),
  P("evonik-aerosil-r972-powder", "Evonik Aerosil R972 Powder", "industrial-chemicals", 650, "Kg", "/images/products/aerosil-r972-powder.jpg"),
  P("technical-grade-aluminium-oxide-powder", "Technical Grade Aluminium Oxide Powder", "industrial-chemicals", 50, "Kg", "/images/products/aluminium-oxide-powder.jpeg"),
  P("wilfarin-stearic-acid-beads", "Wilfarin Stearic Acid Beads", "industrial-chemicals", 94, "Kg", "/images/products/stearic-acid.jpg"),

  /* Road marking paint */
  P("road-marking-paint-powder", "Road Marking Paint Powder", "road-marking-paint", 38, "Kg", "/images/products/road-marking-paint.jpg"),
  P("convex-road-marking-paint", "Convex Road Marking Paint", "road-marking-paint", 34, "Kg", "/images/products/convex-road-marking-paint.webp"),
  P("zebra-crossing-paint", "Zebra Crossing Paint", "road-marking-paint", 34, "Kg", "/images/products/zebra-crossing-paint.jpg"),
  P("standard-road-marking-paint", "Standard Road Marking Paint", "road-marking-paint", 34, "Kg", "/images/products/standard-road-marking-paint.webp"),
  P("hot-applied-road-marking-paint", "Hot Applied Road Marking Paint", "road-marking-paint", 32, "Kg", "/images/products/hot-applied-road-marking-paint.jpg"),

  /* Glass beads */
  P("casting-glass-beads", "Casting Glass Beads", "glass-beads", 45, "Kg", "/images/products/glass-beads-for-casting_.jpg"),
  P("4mm-grinding-glass-beads", "4mm Grinding Glass Beads", "glass-beads", 85, "Kg", "/images/products/grinding-glass-beads.jpg"),
  P("insta-reflecto-bs6088b-road-marking-glass-beads", "Insta Reflecto BS6088B Road Marking Glass Beads", "glass-beads", 40, "Kg", "/images/products/glass-beads-drop-on-instareflecto-bs6088b-road-roadmarking-paint.jpg"),
  P("instareflecto-bs6088a-road-marking-intermix-glass-beads", "Instareflecto BS6088A Road Marking Intermix Glass Beads", "glass-beads", 40, "Kg", "/images/products/glass-beads-intermix-instareflecto-bs6088a-road-roadmarking-paint.jpg"),
  P("sovitec-glass-beads", "Sovitec Glass Beads", "glass-beads", 85, "Kg", "/images/products/sovitec-glass-beads.jpg"),

  /* Starch */
  P("thailand-tapioca-starch", "Thailand Tapioca Starch", "starch", 64, "Kg", "/images/products/thailand-tapioca-starch.png"),
  P("tapioca-starch-powder", "Tapioca Starch Powder", "starch", 62, "Kg", "/images/products/tapioca-starch-powder.png"),
  P("bluecraft-agro-maize-starch-powder", "Bluecraft Agro Maize Starch Powder", "starch", 36, "Kg", "/images/products/maize-starch-blue-kraft-packaging.jpg"),
  P("food-grade-maize-starch-powder", "Food Grade Maize Starch Powder", "starch", 37, "Kg", "/images/products/maize-starch-powder.jpg"),
  P("imported-tapioca-starch", "Imported Tapioca Starch", "starch", 55, "Kg", "/images/products/imported-tapioca-starch.jpg"),

  /* Road marking machines */
  P("500-kg-thermoplastic-road-marking-machine", "500 Kg Thermoplastic Road Marking Machine", "road-marking-machines", 78000, "Unit", "/images/products/thermoplastic-road-marking-machine.jpg"),
  P("v-3900-graco-line-lazer-road-marking-machine", "V 3900 Graco Line Lazer Road Marking Machine", "road-marking-machines", 350000, "Unit", "/images/products/v-3900-graco-line-lazer-road-marking-machine.jpg"),
  P("650-kg-fully-automatic-road-marking-machine", "650 Kg Fully Automatic Road Marking Machine", "road-marking-machines", 1150000, "Piece", "/images/products/fully-automatic-road-marking-machine.jpeg"),
  P("convex-road-marking-machine", "Convex Road Marking Machine", "road-marking-machines", 75000, "Unit", "/images/products/convex-road-marking-machine.jpg"),
  P("ribbon-blender-machine", "Ribbon Blender Machine", "road-marking-machines", 315000, "Piece", "/images/products/ribbon-blender-machine.webp"),

  /* Hydrocarbon resins */
  P("water-white-hydrogenated-hydrocarbon-resins", "Water White Hydrogenated Hydrocarbon Resins", "hydrocarbon-resins", 135, "Kg", "/images/products/hydrotgenerated-hydrocarbon-resin.jpg"),
  P("c9-aromatic-hydrocarbon-resin", "C9 Aromatic Hydrocarbon Resin", "hydrocarbon-resins", 125, "Kg", "/images/products/c9-aromatic-hydrocarbon-resin.webp"),
  P("hydrogenated-hydrocarbon-resins", "Hydrogenated Hydrocarbon Resins", "hydrocarbon-resins", 132, "Kg", "/images/products/hydrogenated-hydrocarbon-resins.webp"),
  P("ningbo-c5-hydrocarbon-resin", "Ningbo C5 Hydrocarbon Resin", "hydrocarbon-resins", 120, "Kg", "/images/products/ningbo-c5-hydrocarbon-resin.webp"),

  /* Stearates */
  P("aluminum-stearate-paints", "Aluminum Stearate Paints", "stearates", 75, "Kg", "/images/products/aluminum-stearate-industrial.jpeg"),
  P("fusion-grade-zinc-stearate", "Fusion Grade Zinc Stearate", "stearates", 90, "Kg", "/images/products/fusion-grade-zinc-stearate.png"),
  P("aluminium-stearate-hi-gel", "Aluminium Stearate Hi Gel", "stearates", 145, "Kg", "/images/products/aluminium-stearate-hi-gel.jpg"),
  P("aluminum-stearate-powder", "Aluminum Stearate Powder", "stearates", 80, "Kg", "/images/products/aluminum-stearate.jpg"),
  P("industrial-grade-calcium-stearate-powder", "Industrial Grade Calcium Stearate Powder", "stearates", 88, "Kg", "/images/products/industrial-grade-calcium-stearate-powder.jpeg"),
  P("food-grade-calcium-stearate-powder", "Food Grade Calcium Stearate Powder", "stearates", 88, "Kg", "/images/products/food-grade-calcium-stearate-powder.jpeg"),
];


const imageCandidates = (url) => {
  if (!url) return [];
  if (/-125x125\.[a-z]+$/i.test(url)) {
    return [url.replace("-125x125.", "-500x500."), url.replace("-125x125.", "-250x250."), url];
  }
  return [url];
};

const listFormat = (items) => items.map((s) => s.toLowerCase()).join(", ");

export function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

const build = (row) => {
  const cat = categoryById[row.category];
  /* gallery: one unique image per entry (no size variants shown as duplicates) */
  const fallbacks = imageCandidates(row.image); // 500 -> 250 -> 125, used only as load fallbacks
  const images = row.images?.length ? row.images : fallbacks.slice(0, 1);
  const hasPrice = typeof row.price === "number";
  const showPrice = SHOW_PRICES && hasPrice;
  const fromIndiaMart = Boolean(row.image);

  const specifications = [
    { parameter: "Product", value: row.name },
    { parameter: "Category", value: cat.label },
    ...(showPrice
      ? [
          { parameter: "Indicative price", value: `${formatPrice(row.price)} / ${row.unit}` },
          { parameter: "Sold per", value: row.unit },
        ]
      : [{ parameter: "Price & availability", value: "On request – contact our team" }]),
    { parameter: "Supplied by", value: "Neelgiri Chemicals Pvt. Ltd., New Delhi" },
  ];

  /* supply & ordering details shown beside the specifications */
  const supply = [
    { parameter: "Packaging", value: "Pack size and type confirmed at quote" },
    { parameter: "Order quantity", value: "Share your required quantity for a quote" },
    { parameter: "Delivery", value: "Send your delivery location for timelines" },
    { parameter: "Documents", value: "Technical information on request" },
  ];

  const faqs = [
    {
      q: `How do I get a quote for ${row.name}?`,
      a: "Use the Get a Quote button or send us your required quantity and delivery location. Our team will reply with current pricing and availability.",
    },
    {
      q: "Can I get a technical data sheet or a sample?",
      a: "Contact our team with your application details and we will share the available technical information and discuss sample options.",
    },
    ...(showPrice
      ? [
          {
            q: "Is the listed price final?",
            a: "The price shown is indicative and can change with order quantity, packaging and market conditions. Please contact us for a confirmed quote.",
          },
        ]
      : [
          {
            q: "Why is the price not listed?",
            a: "Pricing for this product depends on grade, quantity and market conditions, so we quote it individually. Send us your requirement and we will reply with current pricing.",
          },
        ]),
    {
      q: `Which applications is ${row.name} used for?`,
      a: `Typical uses in this category include ${listFormat(cat.uses)}.`,
    },
    {
      q: "What quantity can I order?",
      a: "Tell us how much you need, from trial lots to regular supply, and we will confirm what is available and the best way to ship it.",
    },
    {
      q: "Do you deliver to my location?",
      a: "Share your delivery city or pin code with your enquiry and our team will confirm shipping options and expected timelines.",
    },
    {
      q: "Can you help me choose the right grade?",
      a: "Yes. Describe your application and process, and we will suggest suitable grades from our range of 280+ raw materials.",
    },
  ];

  return {
    id: row.slug,
    slug: row.slug,
    name: row.name,
    category: row.category,
    categoryLabel: cat.label,
    categoryTagline: cat.tagline,
    price: showPrice ? row.price : null,
    priceUnit: row.unit,
    images,
    imageFallbacks: fallbacks,
    image: images[0] || null,
    ogImage: row.image || images[0] || null,
    summary: `${row.name}, supplied by Neelgiri Chemicals for ${listFormat(cat.uses.slice(0, 3))}.`,
    overview: `${cat.blurb} Contact our team for grade details, technical data sheets and current availability.`,
    about: `${row.name} belongs to our ${cat.label.toLowerCase()} range. ${cat.tagline}. Neelgiri Chemicals has supplied industrial raw materials from New Delhi since 2004, and our team can help you match the right product to your process, volume and budget.`,
    uses: cat.uses,
    features: cat.features,
    specifications,
    supply,
    faqs,
    source: fromIndiaMart ? "indiamart" : "neelgirichemicals.com",
    sourceUrl: fromIndiaMart
      ? "https://www.indiamart.com/surya-min-chem/profile.html"
      : `https://neelgirichemicals.com/product/${row.slug}/`,
  };
};


const order = Object.fromEntries(categories.map((c, i) => [c.id, i]));

export const products = data
  .map(build)
  .sort(
    (a, b) =>
      order[a.category] - order[b.category] ||
      Number(Boolean(b.image)) - Number(Boolean(a.image))
  );

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);

export const getProductsByCategory = (categoryId) =>
  products.filter((p) => p.category === categoryId);

export const getRelatedProducts = (product, limit = 4) => {
  const same = products.filter((p) => p.category === product.category && p.id !== product.id);
  const withPhoto = same.filter((p) => p.image);
  return (withPhoto.length >= limit ? withPhoto : same).slice(0, limit);
};

export const categoryCoverImages = (categoryId) =>
  getProductsByCategory(categoryId).find((p) => p.images.length)?.images ?? [];

export const productCount = products.length;