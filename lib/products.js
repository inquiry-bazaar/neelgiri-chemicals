export const SHOW_PRICES = true;

export const categories = [
  {
    id: "titanium-dioxide",
    label: "Titanium Dioxide",
    icon: "atom",
    tagline: "Rutile & multipurpose TiO2 grades",
    blurb: "Rutile and multipurpose titanium dioxide (TiO2) pigments from leading producers – used in paints, coatings, plastics, inks, masterbatch and road-marking applications.",
    uses: ["Paints & coatings", "Plastic compounds & masterbatches", "Inks", "Paper & road marking"],
    features: ["High opacity and excellent colour", "Grades for plastics, coatings and inks", "Chloride and sulfate process options", "Grade selection help matched to your application"],
  },
  {
    id: "pigment-powder",
    label: "Pigment Powder",
    icon: "layers",
    tagline: "Organic & inorganic pigment powders",
    blurb: "Organic and inorganic pigment powders including white pigments, organic colours and specialised titanium dioxide grades for plastics, coatings and industrial use.",
    uses: ["Plastics & masterbatch", "Paints & coatings", "Inks", "Industrial colouration"],
    features: ["Organic and inorganic options", "High tint strength and dispersibility", "Grades for plastics and coatings", "Consistent colour and processability"],
  },
  {
    id: "carbon-black",
    label: "Carbon Black",
    icon: "circles",
    tagline: "Furnace & specialty carbon blacks",
    blurb: "Carbon black grades for rubber, plastics, paints, inks and conductive applications – including Phillips, Cabot and Orion ranges.",
    uses: ["Rubber compounding", "Plastics & masterbatch", "Paints & coatings", "Inks & conductive uses"],
    features: ["Furnace and specialty grades", "Good dispersion and covering power", "Options for rubber, plastics and inks", "Low structure to high structure blacks"],
  },
  {
    id: "chemical-powder",
    label: "Chemical Powder",
    icon: "flask",
    tagline: "Specialty chemical & TiO2 powders",
    blurb: "Specialty chemical powders and additional rutile titanium dioxide grades for coatings, plastics and industrial processing.",
    uses: ["Coatings & paints", "Plastics", "Road marking", "Industrial processing"],
    features: ["Rutile TiO2 and specialty grades", "High optical properties", "Good durability and dispersion", "Suitable for interior and exterior use"],
  },
  {
    id: "anatase-titanium",
    label: "Anatase Titanium Dioxide",
    icon: "atom",
    tagline: "Anatase grade TiO2 pigments",
    blurb: "Anatase titanium dioxide grades offering high whiteness and blue undertone for interior coatings, paper, plastics, inks and footwear applications.",
    uses: ["Interior coatings", "Paper", "Plastic film & masterbatch", "Inks & footwear"],
    features: ["High whiteness and blue undertone", "Excellent performance in interior applications", "Technical and industrial grades available", "Suited to paint, plastic and ink systems"],
  },
  {
    id: "oxide-powder",
    label: "Oxide Powder",
    icon: "flask",
    tagline: "Iron, zinc & chrome oxides",
    blurb: "Red iron oxide, zinc oxide, chrome oxide and other metal oxide powders for pigments, catalysts, rubber and industrial formulations.",
    uses: ["Pigments & colourants", "Rubber & plastics", "Catalysts", "Industrial formulations"],
    features: ["Red, pink, green and zinc oxides", "High purity technical grades", "Used as pigments and catalysts", "Consistent particle size and colour"],
  },
  {
    id: "solvent-dyes",
    label: "Solvent Dyes",
    icon: "droplet",
    tagline: "Solvent-soluble dye powders",
    blurb: "Solvent dye powders for colouring organic solvents, hydrocarbon fuels, waxes, lubricants, plastics and related systems.",
    uses: ["Organic solvents", "Hydrocarbon fuels & waxes", "Lubricants", "Plastics colouration"],
    features: ["High purity solvent-soluble dyes", "Strong colour strength", "Suitable for fuels, waxes and plastics", "Range of red, orange, yellow and blue shades"],
  },
  {
    id: "cationic-dyes",
    label: "Cationic Dyes",
    icon: "droplet",
    tagline: "Cationic dye powders for textiles",
    blurb: "Cationic dye powders for the textile industry – orange, blue, pink and red shades with strong colour yield.",
    uses: ["Textile dyeing", "Acrylic fibres", "Specialty colouration"],
    features: ["Bright shades for textiles", "Chemical grade powders", "Orange, blue, pink and red options", "Suitable for industrial dyeing processes"],
  },
  {
    id: "pigment-paste",
    label: "Pigment Paste",
    icon: "droplet",
    tagline: "Pigment pastes & dispersions",
    blurb: "Pigment pastes and dispersions including ultramarine blue, beta blue pigments and water-based pastes for coatings and industrial colouration.",
    uses: ["Paints & coatings", "Inks", "Industrial colouration", "Masterbatch"],
    features: ["Ready-to-use pigment pastes", "Organic and inorganic options", "Good dispersion and colour strength", "Water-based and solvent options"],
  },
  {
    id: "aluminum-powder",
    label: "Aluminium Powder",
    icon: "layers",
    tagline: "Atomised aluminium powders",
    blurb: "High-purity atomised aluminium powders for paints, conductive inks, metallurgy, lightweight fillers and pyrotechnic applications.",
    uses: ["Paints & coatings", "Conductive inks", "Metallurgy", "Lightweight fillers & pyrotechnics"],
    features: ["High aluminium content (>=99%)", "Atomised production method", "Multiple mesh sizes available", "Industrial and technical grades"],
  },
  {
    id: "aluminium-paste",
    label: "Aluminium Paste",
    icon: "layers",
    tagline: "Leafing aluminium pastes",
    blurb: "Leafing aluminium pastes for paints, automotive coatings, industrial coatings, printing inks, masterbatches and plastic coatings.",
    uses: ["Paints & automotive coatings", "Industrial coatings", "Printing inks", "Masterbatches & plastics"],
    features: ["Leafing grades with bright silver appearance", "85-90% aluminium content", "Suitable for solvent-based systems", "Paint and masterbatch grades available"],
  },
  {
    id: "nano-powder",
    label: "Nano / Metallic Powder",
    icon: "atom",
    tagline: "Gold & metallic effect powders",
    blurb: "Metallic effect powders including gold shades for plastics, decorative coatings, printing inks and specialty applications.",
    uses: ["Plastics", "Decorative coatings", "Printing inks", "Specialty effects"],
    features: ["Rich gold and metallic shades", "Fine particle size", "Suitable for plastics and coatings", "Technical and industrial grades"],
  },
  {
    id: "dye-ink",
    label: "Dye Ink Powder",
    icon: "droplet",
    tagline: "Dye ink powders for sublimation",
    blurb: "Dye ink powders for sublimation printing and related colouration processes.",
    uses: ["Sublimation printing", "Textile printing", "Specialty inks"],
    features: ["High colour strength", "Suitable for sublimation processes", "Navy blue and red shades available", "Industrial dye ink grades"],
  },
  {
    id: "optical-brightener",
    label: "Optical Brightener",
    icon: "atom",
    tagline: "Optical brightener powders",
    blurb: "Optical brightener powders for enhancing whiteness and brightness in textiles, paper and plastics.",
    uses: ["Textiles", "Paper", "Plastics"],
    features: ["Enhances whiteness and brightness", "Yellow and green shades", "Industrial grades"],
  },
  {
    id: "pearl-powder",
    label: "Pearl Powder",
    icon: "circles",
    tagline: "Pearl & lithopone powders",
    blurb: "Pearl effect and lithopone powders for coatings, plastics and decorative applications.",
    uses: ["Coatings", "Plastics", "Decorative applications"],
    features: ["Pearl effect pigments", "Lithopone options", "Industrial grades"],
  },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));

const P = (slug, name, category, price = null, unit = null, image = null, images = null) => ({
  slug, name, category, price, unit, image, images,
});

const data = [
  /* titanium-dioxide */
  P("tr92-venator-titanium-dioxide", "TR92 Venator Titanium Dioxide", "titanium-dioxide", 265, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_.jpg"),
  P("dupont-titanium-dioxide-r104", "Dupont Titanium Dioxide R104", "titanium-dioxide", 365, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_.jpg"),
  P("dupont-r902-titanium-dioxide", "Dupont R902 Titanium Dioxide", "titanium-dioxide", 360, "Kg", "/guruji_images/dupont-r902-titanium-dioxide.jpg"),
  P("r822-dawn-powder", "R822 Dawn Powder", "titanium-dioxide", 245, "Kg", "/guruji_images/r822-dawn-powder_.jpeg"),
  P("kmml-rc-822-titanium-dioxide", "Kmml Rc 822 Titanium Dioxide", "titanium-dioxide", 242, "Kg", "/guruji_images/kmml-rc-822-titanium-dioxide.jpg"),
  P("white-pigment-powder", "White Pigment Powder", "titanium-dioxide", 240, "Kg", "/guruji_images/white-pigment-powder.jpg"),
  P("rutile-grade-titanium-dioxide", "Rutile Grade Titanium Dioxide", "titanium-dioxide", 225, "Kg", "/guruji_images/rutile-grade-titanium-dioxide.jpg"),
  P("titanium-dioxide-anatase", "Titanium Dioxide Anatase", "titanium-dioxide", 375, "Kg", "/guruji_images/titanium-dioxide-anatase.jpg"),
  P("25-kg-anatase-titanium-dioxide", "25 Kg Anatase Titanium Dioxide", "titanium-dioxide", 375, "Kg", "/guruji_images/25-kg-anatase-titanium-dioxide.jpeg"),
  P("tronox-tiona-826-titanium-dioxide", "TRONOX TiONA 826 Titanium Dioxide", "titanium-dioxide", 320, "Kg", "/guruji_images/tronox-tiona-826-titanium-dioxide-paper-bag-25-kg.jpg"),
  P("dupont-r-902-titanium-dioxide", "Dupont R-902+ Titanium Dioxide", "titanium-dioxide", 325, "Kg", "/guruji_images/doupont-r-902-titanium-dioxide.jpg"),
  P("venator-tr-28-titanium-dioxide", "Venator TR-28 Titanium Dioxide", "titanium-dioxide", 265, "Kg", "/guruji_images/venator-tr-28-titanium-dioxide.jpg"),
  P("kronos-2300-titanium-dioxide", "Kronos 2300 Titanium Dioxide", "titanium-dioxide", 290, "Kg", "/guruji_images/kronos-2300-titanium-dioxide.jpg"),
  P("kronos-2450-titanium-dioxide", "Kronos 2450 Titanium Dioxide", "titanium-dioxide", 290, "Kg", "/guruji_images/kronos-2450-titanium-dioxide.jpg"),
  P("tyr-588-titanium-dioxide", "TYR 588 Titanium Dioxide", "titanium-dioxide", 255, "Kg", "/guruji_images/tyr-588-titanium-dioxide.jpg"),
  P("blr895-titanium-dioxide", "BLR895 Titanium Dioxide", "titanium-dioxide", 245, "Kg", "/guruji_images/blr895-titanium-dioxide.jpg"),
  P("kmml-pg-800-titanium-dioxide-powder", "Kmml PG 800 Titanium Dioxide Powder", "titanium-dioxide", 250, "Kg", "/guruji_images/kmml-pg-800-titanium-dioxide-powder.jpg"),
  P("dupont-r105-titanium-dioxide", "Dupont R105 Titanium Dioxide", "titanium-dioxide", 275, "Kg", "/guruji_images/dupont-titanium-dioxide-r104.jpg"),
  P("dupont-r104-titanium-dioxide-alt", "Dupont R104 Titanium Dioxide Alt", "titanium-dioxide", 330, "Kg", "/guruji_images/dupont-titanium-dioxide-r104.jpg"),
  P("r760-boom-rutile-titanium-dioxide-powder", "R760 BOOM Rutile Titanium Dioxide Powder", "titanium-dioxide", 225, "Kg", "/guruji_images/r760-boom-rutile-titanium-dioxide-powder.jpg"),
  P("kmml-rc-808-titanium-dioxide", "KMML RC-808 Titanium Dioxide", "titanium-dioxide", 245, "Kg", "/guruji_images/kmml-rc-808-titanium-dioxide.jpg"),
  P("silver-star-r-805-titanium-dioxide", "Silver Star R-805 Titanium Dioxide", "titanium-dioxide", 210, "Kg", "/guruji_images/silverstar-r-805-titanium-dioxide.jpg"),
  P("tronox-228-titanium-dioxide", "Tronox 228 Titanium Dioxide", "titanium-dioxide", 305, "Kg", "/guruji_images/tronox-tiona-826-titanium-dioxide-paper-bag-25-kg.jpg"),
  P("titanium-dioxide-blr-688-for-plastic", "Titanium Dioxide BLR-688 For Plastic", "titanium-dioxide", 220, "Kg", "/guruji_images/titanium-dioxide-for-plastic-blr-688-25kg-compound-paper-bag.jpg"),
  P("boom-r-97-titanium-dioxide-rutile", "Boom R-97 Titanium Dioxide Rutile", "titanium-dioxide", 235, "Kg", "/guruji_images/boom-r-97-titanium-dioxide-rutile.jpg"),
  P("blr-698-titanium-dioxide-for-coatings", "BLR 698 Titanium Dioxide For Coatings", "titanium-dioxide", 230, "Kg", "/guruji_images/blr-698-titanium-dioxide-for-coatings-25-kg.jpg"),
  P("r2195-shandong-dawn-powder", "R2195 Shandong Dawn Powder", "titanium-dioxide", 220, "Kg", "/guruji_images/r2195-shandong-dawn-powder.jpg"),
  P("886-billions-lomon-powder", "886 Billions Lomon Powder", "titanium-dioxide", 225, "Kg", "/guruji_images/886-billions-lomon-powder.jpg"),
  P("anatase-titanium-dioxide-powder", "Anatase Titanium Dioxide Powder", "titanium-dioxide", 375, "Kg", "/guruji_images/anatase-titanium-dioxide-powder.jpg"),
  P("kronos-2360-titanium-dioxide", "Kronos 2360 Titanium Dioxide", "titanium-dioxide", 280, "Kg", "/guruji_images/kronos-2360-titanium-dioxide-25-kgs-bag-25-kg.jpg"),
  P("titanium-dioxide-pf-200", "Titanium Dioxide PF 200", "titanium-dioxide", 250, "Kg", "/guruji_images/titanium-dioxide-pf-200.jpg"),
  P("tio2-rfc-5-titanium-dioxide", "TIO2 RFC-5 Titanium Dioxide", "titanium-dioxide", 265, "Kg", "/guruji_images/tio2-rfc-5-titanium-dioxide.jpg"),
  P("kronos-2220-titanium-dioxide", "Kronos 2220 Titanium Dioxide", "titanium-dioxide", 290, "Kg", "/guruji_images/kronos-2220-titanium-dioxide.jpg"),
  P("kronos-1000-titanium-dioxide", "Kronos 1000 Titanium Dioxide", "titanium-dioxide", 260, "Kg", "/guruji_images/kronos-1000-titanium-dioxide.jpg"),
  P("cr-718-titanium-dioxide", "CR-718 Titanium Dioxide", "titanium-dioxide", 250, "Kg", "/guruji_images/cr--718-titanium-dioxide.jpg"),
  P("tr33-tikon-titanium-dioxide", "TR33 Tikon Titanium Dioxide", "titanium-dioxide", 235, "Kg", "/guruji_images/tr33-tikon-titanium-dioxide.jpg"),
  P("dr-2588-inter-titanium-dioxide", "DR 2588 Inter Titanium Dioxide", "titanium-dioxide", 250, "Kg", "/guruji_images/dr-2588-inter-titanium-dioxide.jpg"),
  P("dawn-r-2195-titanium-dioxide", "Dawn R 2195 Titanium Dioxide", "titanium-dioxide", 210, "Kg", "/guruji_images/dawn-r-2195-titanium-dioxide.webp"),
  P("25-kg-rutile-anatase-titanium-dioxide", "25 Kg Rutile Anatase Titanium Dioxide", "titanium-dioxide", 215, "Kg", "/guruji_images/25-kg-rutile-anatase-titanium-dioxide.jpg"),
  P("tr-36-tikon-titanium-dioxide", "TR 36 Tikon Titanium Dioxide", "titanium-dioxide", 235, "Kg", "/guruji_images/tr-36-tikon-titanium-dioxide.jpg"),
  /* pigment-powder */
  P("organic-pigment-powder", "Organic Pigment Powder", "pigment-powder", 550, "Kg", "/guruji_images/organic-pigment-powder.jpg"),
  P("white-pigment-powder-2", "White Pigment Powder", "pigment-powder", 300, "Kg", "/guruji_images/white-pigment-powder.jpg"),
  P("50-kg-white-pigment-powder", "50 Kg White Pigment Powder", "pigment-powder", 300, "Kg", "/guruji_images/50-kg-white-pigment-powder.jpg"),
  P("blr-886-titanium-dioxide", "BLR 886 Titanium Dioxide", "pigment-powder", 240, "Kg", "/guruji_images/blr-886-titanium-dioxide.jpg"),
  P("r6658-titanium-dioxide-rutile", "R6658 Titanium Dioxide Rutile", "pigment-powder", 230, "Kg", "/guruji_images/r6658-titanium-dioxide-rutile.jpg"),
  P("blr996-titanium-dioxide", "BLR996 Titanium Dioxide", "pigment-powder", 215, "Kg", "/guruji_images/blr996-titanium-dioxide.jpg"),
  P("kronos-2360-titanium-dioxide-25kg", "Kronos 2360 Titanium Dioxide 25kg", "pigment-powder", 310, "Kg", "/guruji_images/kronos-2360-titanium-dioxide-25-kgs-bag-25-kg.jpg"),
  P("sudarshan-pigment-powders", "Sudarshan Pigment Powders", "pigment-powder", 500, "Kg", "/guruji_images/sudarshan-pigment-powders.webp"),
  P("r730-boom-rutile-titanium-dioxide", "R730 BOOM Rutile Titanium Dioxide", "pigment-powder", 225, "Kg", "/guruji_images/r760-boom-rutile-titanium-dioxide-powder.jpg"),
  P("tyr568-titanium-dioxide", "TYR568 Titanium Dioxide", "pigment-powder", 240, "Kg", "/guruji_images/tyr568-titanium-dioxide.jpg"),
  P("boom-a-105-titanium-dioxide", "Boom A-105 Titanium Dioxide", "pigment-powder", 252, "Kg", "/guruji_images/boom-a-105-titanium-dioxide.jpg"),
  P("boom-r-96-titanium-dioxide", "Boom R-96 Titanium Dioxide", "pigment-powder", 235, "Kg", "/guruji_images/boom-r-96-titanium-dioxide.jpg"),
  P("r93-boom-rutile-titanium-dioxide-powder", "R93 BOOM Rutile Titanium Dioxide Powder", "pigment-powder", 220, "Kg", "/guruji_images/r93-boom-rutile-titanium-dioxide-powder.jpg"),
  P("r818-bluestar-titanium-dioxide-rutile", "R818 Bluestar Titanium Dioxide Rutile", "pigment-powder", 215, "Kg", "/guruji_images/r818-bluestar-titanium-dioxide-rutile.jpg"),
  P("sudarshan-1222-lemon-chrome-pigment", "Sudarshan 1222 Lemon Chrome Pigment", "pigment-powder", 230, "Kg", "/guruji_images/sudarshan-1222-lemon-chrome-pigment.jpg"),
  P("q9-pidilite-pigment-powder", "Q9 Pidilite Pigment Powder", "pigment-powder", 3440, "Kg", "/guruji_images/q9-pidilite-pigment-powder.png"),
  P("red-pigment-powder", "Red Pigment Powder", "pigment-powder", 560, "Kg", "/guruji_images/red-pigment-powder.jpg"),
  P("pearl-pigment-powder", "Pearl Pigment Powder", "pigment-powder", 660, "Kg", "/guruji_images/pearl-pigment-powder.jpg"),
  P("prussian-blue-pigment", "Prussian Blue Pigment", "pigment-powder", 550, "Kg", "/guruji_images/prussian-blue-pigment.jpg"),
  P("fluorescent-pigments-powder", "Fluorescent Pigments Powder", "pigment-powder", 367, "Kg", "/guruji_images/fluorescent-pigments-powder.jpg"),
  P("middle-chrome-pigment", "Middle Chrome Pigment", "pigment-powder", 525, "Kg", "/guruji_images/middle-chrome-pigment.jpg"),
  P("orange-pigment-powder", "Orange Pigment Powder", "pigment-powder", 570, "Kg", "/guruji_images/orange-pigment-powder.jpg"),
  P("sudharshan-1322-middle-chrome-pigment", "Sudharshan 1322 Middle Chrome Pigment", "pigment-powder", 230, "Kg", "/guruji_images/sudharshan-1322-middle-chrome-pigment.jpg"),
  P("sudarshan-203-orange-pigment", "Sudarshan 203 Orange Pigment", "pigment-powder", 620, "Kg", "/guruji_images/sudarshan-203-orange-pigment.jpg"),
  P("sudarshan-565-red-pigment", "Sudarshan 565 Red Pigment", "pigment-powder", 520, "Kg", "/guruji_images/sudarshan-565-red-pigment-20-kg.jpg"),
  P("sudarshan-sudafast-green-2730k-pigment-powder", "Sudarshan Sudafast Green 2730K Pigment Powder", "pigment-powder", 650, "Kg", "/guruji_images/sudarshan-sudafast-green-2730k-pigment-powder-bag-20-kg.jpg"),
  P("yellow-pigment-powder", "Yellow Pigment Powder", "pigment-powder", 856, "Kg", "/guruji_images/yellow-pigment-powder.jpg"),
  P("lake-red-pigment", "Lake Red Pigment", "pigment-powder", 495, "Kg", "/guruji_images/lake-red-pigment.jpg"),
  P("sudarshan-156-yellow-pigment", "Sudarshan 156 Yellow Pigment", "pigment-powder", 720, "Kg", "/guruji_images/sudarshan-156-yellow-pigment.png"),
  P("sudarshan-165-yellow-pigment", "Sudarshan 165 Yellow Pigment", "pigment-powder", 650, "Kg", "/guruji_images/sudarshan-165-yellow-pigment-bag.jpg"),
  P("sudafast-blue-2633k-pigment-powder", "Sudafast Blue 2633K Pigment Powder", "pigment-powder", 565, "Kg", "/guruji_images/sudafast-blue-2633k-pigment-powder-20-kg.jpg"),
  P("sudarshan-507k-pigment-red-531", "Sudarshan 507K Pigment Red 53:1", "pigment-powder", 450, "Kg", "/guruji_images/sudarshan-565-red-pigment-20-kg.jpg"),
  P("sudarshan-chemicals-sudafast-green-2724", "Sudarshan Chemicals Sudafast Green 2724", "pigment-powder", 620, "Kg", "/guruji_images/sudarshan-sudafast-green-2730k-pigment-powder-bag-20-kg.jpg"),
  /* carbon-black */
  P("philps-pp-1201-carbon-black", "PHILPS PP 1201 Carbon Black", "carbon-black", 148, "Kg", "/guruji_images/philps-pp-1201-carbon-black.jpg"),
  P("cabot-250r-regal-carbon-black", "Cabot 250R Regal Carbon Black", "carbon-black", 200, "Kg", "/guruji_images/cabot--250r-carbor-regal-carbon-black.jpg"),
  P("cabot-carbon-black-monarch-800", "Cabot Carbon Black Monarch 800", "carbon-black", 250, "Kg", "/guruji_images/cabot-carbon-black-monarch-800.jpg"),
  P("cabot-monarch-1300-carbon-black", "Cabot Monarch 1300 Carbon Black", "carbon-black", 1200, "Kg", "/guruji_images/cabot-monarch-1300-carbon-black.jpg"),
  P("carbon-black-cabot-regal-99r", "Carbon Black Cabot Regal 99R", "carbon-black", 350, "Kg", "/guruji_images/carbon-black-cabot--regal-99r.jpg"),
  P("printex-35-orion-carbon-black", "Printex 35 Orion Carbon Black", "carbon-black", 395, "Kg", "/guruji_images/printex-35-orion-carbon-black.jpg"),
  P("carbon-black-n220-phillips", "Carbon Black N220 Phillips", "carbon-black", 115, "Kg", "/guruji_images/phillips-carbon-black-n660.jpg"),
  P("carbon-black-n550", "Carbon Black N550", "carbon-black", 100, "Kg", "/guruji_images/carbon-black-n550.jpg"),
  P("phillips-carbon-black-n660", "Phillips Carbon Black N660", "carbon-black", 97, "Kg", "/guruji_images/phillips-carbon-black-n660.jpg"),
  P("carbon-black-powder", "Carbon Black Powder", "carbon-black", 100, "Kg", "/guruji_images/carbon-black-powder.jpg"),
  P("regal-330r-carbon-black", "REGAL 330R Carbon Black", "carbon-black", 150, "Kg", "/guruji_images/cabot--250r-carbor-regal-carbon-black.jpg"),
  /* chemical-powder */
  P("rutile-titanium-dioxide-powder", "Rutile Titanium Dioxide Powder", "chemical-powder", 220, "Kg", "/guruji_images/rutile-titanium-dioxide-powder.png"),
  P("tronox-cr828-rutile-titanium-dioxide-powder", "Tronox CR828 Rutile Titanium Dioxide Powder", "chemical-powder", 275, "Kg", "/guruji_images/tronox-cr828-rutile-titanium-dioxide-powder.jpg"),
  P("jinhai-r6618-rutile-titanium-dioxide", "Jinhai R6618 Rutile Titanium Dioxide", "chemical-powder", 205, "Kg", "/guruji_images/jinhai-r6618-rutile-titanium-dioxide.jpeg"),
  P("r215-tioxhua-titanium-dioxide-rutile", "R215 Tioxhua Titanium Dioxide Rutile", "chemical-powder", 275, "Kg", "/guruji_images/r215-tioxhua-titanium-dioxide-rutile.jpg"),
  P("tr42-venator-titanium-dioxide", "TR42 Venator Titanium Dioxide", "chemical-powder", 260, "Kg", "/guruji_images/tr42-venator-titanium-dioxide.jpg"),
  P("r248-titanium-dioxide-powder", "R248 Titanium Dioxide Powder", "chemical-powder", 215, "Kg", "/guruji_images/r248-titanium-dioxide-powder.jpg"),
  P("blr108-titanium-dioxide-powder", "BLR108 Titanium Dioxide Powder", "chemical-powder", 240, "Kg", "/guruji_images/blr108-titanium-dioxide-powder.jpg"),
  P("titanium-dioxide-r6628-jinhai", "Titanium Dioxide R6628 Jinhai", "chemical-powder", 290, "Kg", "/guruji_images/titanium-dioxide-r6628-jinhai.jpg"),
  P("n-r-950-titanium-dioxide", "N.R 950 Titanium Dioxide", "chemical-powder", 215, "Kg", "/guruji_images/silverstar-r-805-titanium-dioxide.jpg"),
  P("25kg-green-pigment-powder", "25Kg Green Pigment Powder", "chemical-powder", 575, "Kg", "/guruji_images/25kg-green-pigment-powder.jpg"),
  P("alpha-blue-pigment-powder", "Alpha Blue Pigment Powder", "chemical-powder", 510, "Kg", "/guruji_images/alpha-blue-pigment-powder.jpg"),
  /* anatase-titanium */
  P("pda-1000-titanium-dioxide-anatase-grade", "PDA 1000 Titanium Dioxide Anatase Grade", "anatase-titanium", 182, "Kg", "/guruji_images/pda-1000-titanium-dioxide-anatase-grade.jpg"),
  P("r818-blue-star-titanium-dioxide", "R818 Blue Star Titanium Dioxide", "anatase-titanium", 220, "Kg", "/guruji_images/r818-blue-star-titanium-dioxide.jpg"),
  P("opati-titanium-dioxide-anatase-grade", "Opati Titanium Dioxide Anatase Grade", "anatase-titanium", 178, "Kg", "/guruji_images/opati-titanium-dioxide-anatase-grade.jpg"),
  P("cotiox-ka-100-white-titanium-dioxide-anatase", "Cotiox KA 100 White Titanium Dioxide Anatase", "anatase-titanium", 185, "Kg", "/guruji_images/cotiox-ka-100-white-titanium-dioxide-anatase.jpg"),
  P("r878-blue-star-titanium-dioxide", "R878 Blue Star Titanium Dioxide", "anatase-titanium", 220, "Kg", "/guruji_images/r878-blue-star-titanium-dioxide.jpg"),
  P("ajantox-shank-titanium-dioxide-anatase", "Ajantox SHANK Titanium Dioxide Anatase", "anatase-titanium", 180, "Kg", "/guruji_images/ajantox-shank-titanium-dioxide-anatase.jpg"),
  P("shank-titanium-dioxide-anatase", "Shank Titanium Dioxide Anatase", "anatase-titanium", 180, "Kg", "/guruji_images/ajantox-shank-titanium-dioxide-anatase.jpg"),
  P("b101-titanium-dioxide-anatase", "B101 Titanium Dioxide Anatase", "anatase-titanium", 182, "Kg", "/guruji_images/b101-titanium-dioxide-anatase.jpg"),
  P("silverstar-titanium-dioxide-anatase-b101", "Silverstar Titanium Dioxide Anatase B101", "anatase-titanium", 180, "Kg", "/guruji_images/silverstar-titanium-dioxide-anatase-b101.jpg"),
  /* oxide-powder */
  P("red-iron-oxide-powder", "Red Iron Oxide Powder", "oxide-powder", 105, "Kg", "/guruji_images/red-iron-oxide-powder.jpg"),
  P("red-iron-oxide-powder-plastic-grade", "Red Iron Oxide Powder Plastic Grade", "oxide-powder", 110, "Kg", "/guruji_images/red-iron-oxide-powder.jpg"),
  P("zinc-oxide-powder", "Zinc Oxide Powder", "oxide-powder", 180, "Kg", "/guruji_images/zinc-oxide-powder.jpg"),
  P("pink-oxide-powder", "Pink Oxide Powder", "oxide-powder", 165, "Kg", "/guruji_images/pink-oxide-powder.png"),
  P("green-chrome-oxide-powder", "Green Chrome Oxide Powder", "oxide-powder", 525, "Kg", "/guruji_images/green-chrome-oxide-powder.jpg"),
  P("red-iron-oxides", "Red Iron Oxides", "oxide-powder", 101, "Kg", "/guruji_images/red-iron-oxides.jpg"),
  P("white-pigment-powder-oxide", "White Pigment Powder Oxide", "oxide-powder", 255, "Kg", "/guruji_images/white-pigment-powder.webp"),
  /* solvent-dyes */
  P("navy-blue-solvent-dye-powder", "Navy Blue Solvent Dye Powder", "solvent-dyes", 2210, "Kg", "/guruji_images/sudafast-blue-2633k-pigment-powder-20-kg.jpg"),
  P("yellow-r-solvent-dye-powder", "Yellow R Solvent Dye Powder", "solvent-dyes", 1248, "Kg", "/guruji_images/yellow-pigment-powder.jpg"),
  P("direct-orange-gls-solvent-dye-powder", "Direct Orange GLS Solvent Dye Powder", "solvent-dyes", 1648, "Kg", "/guruji_images/orange-pigment-powder.jpg"),
  P("fire-red-g-solvent-dye-powder", "Fire Red G Solvent Dye Powder", "solvent-dyes", 2258, "Kg", "/guruji_images/red-iron-oxide-powder.jpg"),
  P("direct-red-b-solvent-dye-powder", "Direct Red B Solvent Dye Powder", "solvent-dyes", 2100, "Kg", "/guruji_images/red-iron-oxide-powder.jpg"),
  /* cationic-dyes */
  P("orange-cationic-dye-powder", "Orange Cationic Dye Powder", "cationic-dyes", 2258, "Kg", "/guruji_images/orange-pigment-powder.jpg"),
  P("blue-cationic-dye-powder", "Blue Cationic Dye Powder", "cationic-dyes", 1757, "Kg", "/guruji_images/sudafast-blue-2633k-pigment-powder-20-kg.jpg"),
  P("pink-cationic-dye-powder", "Pink Cationic Dye Powder", "cationic-dyes", 2258, "Kg", "/guruji_images/pink-oxide-powder.png"),
  P("red-cationic-dye-powder", "Red Cationic Dye Powder", "cationic-dyes", 2258, "Kg", "/guruji_images/red-iron-oxide-powder.jpg"),
  /* pigment-paste */
  P("chti-r213-titanium-dioxide-rutile", "CHTI R213 Titanium Dioxide Rutile", "pigment-paste", 210, "Kg", "/guruji_images/tronox-cr828-rutile-titanium-dioxide-powder.jpg"),
  P("ultramarine-blue-pigments", "Ultramarine Blue Pigments", "pigment-paste", 340, "Kg"),
  P("sudharshan-2744-d-beta-blue-pigment", "Sudharshan 2744 D Beta Blue Pigment", "pigment-paste", 700, "Kg", "/guruji_images/sudafast-blue-2633k-pigment-powder-20-kg.jpg"),
  P("water-based-pigment-paste", "Water Based Pigment Paste", "pigment-paste", 450, "Kg"),
  /* aluminum-powder */
  P("mepco-aluminium-powder-7520", "Mepco Aluminium Powder 7520", "aluminum-powder", 540, "Kg"),
  P("mepco-aluminium-powder-7520-25kg", "Mepco Aluminium Powder 7520 25kg", "aluminum-powder", 630, "Kg", "/guruji_images/25kg-green-pigment-powder.jpg"),
  P("aluminium-metal-powder", "Aluminium Metal Powder", "aluminum-powder", 540, "Kg"),
  /* aluminium-paste */
  P("mepco-aluminium-powder-7535-paste", "Mepco Aluminium Powder 7535 Paste", "aluminium-paste", 440, "Kg"),
  P("aluminium-paste-7512", "Aluminium Paste 7512", "aluminium-paste", 340, "Kg"),
  P("mepco-aluminium-paste-7535", "Mepco Aluminium Paste 7535", "aluminium-paste", 465, "Kg"),
  /* nano-powder */
  P("mepco-gold-powder-c3", "Mepco Gold Powder C3", "nano-powder", 1340, "Kg"),
  P("gold-powder-a3-mepco", "Gold Powder A3 Mepco", "nano-powder", 1220, "Kg"),
  P("mepco-gold-powder-o4", "Mepco Gold Powder O4", "nano-powder"),
  /* dye-ink */
  P("navy-blue-dye-ink-powder", "Navy Blue Dye Ink Powder", "dye-ink", 2258, "Kg", "/guruji_images/sudafast-blue-2633k-pigment-powder-20-kg.jpg"),
  P("red-dye-ink-powder", "Red Dye Ink Powder", "dye-ink", 2258, "Kg", "/guruji_images/red-iron-oxide-powder.jpg"),
  /* optical-brightener */
  P("yellow-optical-brightener-powder", "Yellow Optical Brightener Powder", "optical-brightener", null, null, "/guruji_images/yellow-pigment-powder.jpg"),
  P("green-optical-brightener-powder", "Green Optical Brightener Powder", "optical-brightener", null, null, "/guruji_images/sudarshan-sudafast-green-2730k-pigment-powder-bag-20-kg.jpg"),
  /* pearl-powder */
  P("b-301-lithopone-powder", "B 301 Lithopone Powder", "pearl-powder"),
  P("white-pearl-powder", "White Pearl Powder", "pearl-powder", null, null, "/guruji_images/white-pigment-powder.webp"),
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

/** Infer product-specific attributes from name + category */
function inferProductMeta(row) {
  const name = row.name;
  const n = name.toLowerCase();
  const cat = row.category;

  // --- Crystal / grade form ---
  let form = "Powder";
  let grade = null;
  let process = null;
  let brand = null;
  let color = null;
  let typicalApps = [];
  let keyTraits = [];
  let shortDesc = null;

  // Brands
  if (/venator|tioxide/.test(n)) brand = "Venator";
  else if (/dupont|ti-?pure|ti pure/.test(n)) brand = "DuPont / Chemours";
  else if (/kronos/.test(n)) brand = "Kronos";
  else if (/tronox|tiona/.test(n)) brand = "Tronox";
  else if (/jinhai|billions|lomon/.test(n)) brand = "LB Group / Billions";
  else if (/kmml/.test(n)) brand = "KMML";
  else if (/dawn|shandong dawn/.test(n)) brand = "Dawn";
  else if (/blue\s*star|bluestar/.test(n)) brand = "Bluestar";
  else if (/cabot|regal|monarch/.test(n)) brand = "Cabot";
  else if (/phillips|philps|orient black|n\s*\d{3}/.test(n) && cat === "carbon-black") brand = "Phillips Carbon Black";
  else if (/orion|printex/.test(n)) brand = "Orion";
  else if (/sudarshan|sudafast|sudharshan/.test(n)) brand = "Sudarshan";
  else if (/mepco/.test(n)) brand = "Mepco";
  else if (/pidilite/.test(n)) brand = "Pidilite";
  else if (/tikon/.test(n)) brand = "TiKON";
  else if (/cotiox|opati|ajantox|silver\s*star|pda\s*1000/.test(n)) brand = null; // generic / regional

  // TiO2 specific
  if (cat === "titanium-dioxide" || cat === "anatase-titanium" || cat === "chemical-powder" || /titanium|tio2|ti o2/.test(n)) {
    if (/anatase/.test(n) || cat === "anatase-titanium") {
      grade = "Anatase";
      keyTraits = [
        "High brightness and blue undertone",
        "Good opacity for interior systems",
        "Easy dispersion in aqueous and solvent systems",
        "Cost-effective white pigment option",
      ];
      typicalApps = ["Interior paints & coatings", "Paper & board", "Plastic films & masterbatch", "Inks and rubber"];
      shortDesc = `${name} is an anatase titanium dioxide pigment valued for high whiteness and blue undertone, commonly used in interior coatings, paper, plastics and inks.`;
    } else {
      grade = "Rutile";
      keyTraits = [
        "High opacity and tinting strength",
        "Excellent durability and weather resistance",
        "Good gloss and dispersibility",
        "Suitable for exterior and high-performance systems",
      ];
      typicalApps = ["Exterior & interior paints", "Plastic compounds & masterbatch", "Industrial coatings", "Inks and road-marking systems"];
      shortDesc = `${name} is a rutile titanium dioxide pigment designed for strong opacity, durability and clean colour in coatings, plastics and related applications.`;
    }
    if (/chloride/.test(n)) process = "Chloride process";
    if (/sulfate|sulphate/.test(n)) process = "Sulfate process";
    if (/masterbatch|plastic/.test(n)) {
      typicalApps = ["Polyolefin masterbatch", "Engineering plastics", "Films & extrusion", "Injection moulding"];
      keyTraits = [
        "Low volatility and good processability",
        "High tint strength at lower loadings",
        "Blue undertone for brighter whites",
        "Lacing resistance in high-temperature processing",
      ];
    }
    if (/coating|paint/.test(n)) {
      typicalApps = ["Architectural coatings", "Industrial coatings", "Automotive finishes", "Protective paints"];
    }
  }

  // Carbon black
  if (cat === "carbon-black" || /carbon black/.test(n)) {
    grade = grade || "Furnace black";
    if (/n220|n330|n550|n660/.test(n)) {
      const code = (n.match(/n\s*(\d{3})/) || [])[1];
      grade = code ? `N${code} furnace black` : grade;
    }
    keyTraits = [
      "Consistent particle size and structure",
      "Good dispersion in rubber and plastics",
      "Reinforcing and colouring performance",
      "Suitable for industrial compounding",
    ];
    typicalApps = ["Rubber compounding & tyres", "Plastic masterbatch", "Paints & coatings", "Inks and conductive applications"];
    if (/monarch|regal|printex/.test(n)) {
      typicalApps = ["Printing inks", "Coatings", "Specialty plastics", "High jetness applications"];
      keyTraits = [
        "High colour strength / jetness",
        "Controlled structure for flow and gloss",
        "Good dispersibility in ink and coating systems",
        "Consistent batch quality",
      ];
    }
    shortDesc = `${name} is a carbon black grade used for colouration, reinforcement and UV protection in rubber, plastics, coatings and inks.`;
  }

  // Organic / coloured pigments
  if (cat === "pigment-powder" || cat === "pigment-paste") {
    if (/chrome|middle chrome|lemon chrome/.test(n)) {
      color = "Yellow / chrome";
      typicalApps = ["Paints & coatings", "Inks", "Plastics colouration", "Industrial finishes"];
      keyTraits = ["Strong yellow shade", "Good opacity", "Suitable for industrial colour systems", "Consistent tint strength"];
    } else if (/red|lake red/.test(n)) {
      color = "Red";
      typicalApps = ["Paints", "Inks", "Plastics", "Masterbatch"];
      keyTraits = ["Bright red shade", "Good dispersibility", "Suitable for solvent and aqueous systems", "Stable colour performance"];
    } else if (/blue|ultramarine|beta blue|prussian/.test(n)) {
      color = "Blue";
      typicalApps = ["Paints & coatings", "Plastics", "Inks", "Decorative applications"];
      keyTraits = ["Clean blue shade", "Good lightfastness for the grade", "Easy to disperse", "Consistent batch colour"];
    } else if (/green|sudafast green/.test(n)) {
      color = "Green";
      typicalApps = ["Coatings", "Plastics", "Inks", "Industrial colouration"];
      keyTraits = ["Strong green masstone", "Good tinting strength", "Suitable for industrial formulations", "Reliable shade consistency"];
    } else if (/orange|yellow/.test(n)) {
      color = /orange/.test(n) ? "Orange" : "Yellow";
      typicalApps = ["Paints", "Inks", "Plastics", "Masterbatch"];
      keyTraits = ["Bright shade", "Good opacity", "Compatible with common binders", "Stable processing colour"];
    } else if (/fluorescent|pearl/.test(n)) {
      color = /pearl/.test(n) ? "Pearl / effect" : "Fluorescent";
      typicalApps = ["Decorative coatings", "Inks", "Plastics", "Specialty effects"];
      keyTraits = ["Eye-catching effect shade", "Suitable for specialty formulations", "Good visual impact", "Industrial pigment grade"];
    } else if (/organic/.test(n)) {
      typicalApps = ["Paints & coatings", "Inks", "Plastics", "Textile printing"];
      keyTraits = ["Organic pigment chemistry", "Bright clean shades", "Good dispersibility", "Suitable for multiple binder systems"];
    } else if (/white pigment/.test(n) || /titanium/.test(n)) {
      grade = grade || "Rutile / white pigment";
      typicalApps = ["Paints & coatings", "Plastics", "Inks", "Paper"];
      keyTraits = ["High whiteness", "Strong opacity", "Easy dispersion", "Multi-purpose white pigment"];
    } else {
      typicalApps = ["Industrial colouration", "Paints & coatings", "Plastics", "Inks"];
      keyTraits = ["Consistent colour strength", "Good dispersibility", "Industrial grade quality", "Suitable for formulation work"];
    }
    if (cat === "pigment-paste") {
      form = "Paste / dispersion";
      keyTraits = [
        "Ready-to-use pigment dispersion",
        "Good colour strength",
        "Easier incorporation than dry powder",
        "Suitable for coatings and related systems",
      ];
      shortDesc = `${name} is a pigment paste/dispersion supplied for convenient colouration of coatings, inks and industrial formulations.`;
    } else {
      shortDesc = shortDesc || `${name} is an industrial pigment powder used for colouration in paints, coatings, plastics and inks.`;
    }
  }

  // Oxide powders
  if (cat === "oxide-powder" || /iron oxide|zinc oxide|chrome oxide/.test(n)) {
    if (/red iron|red oxide/.test(n)) {
      color = "Red";
      typicalApps = ["Paints & primers", "Construction materials", "Rubber", "Ceramics"];
      keyTraits = ["Stable red inorganic pigment", "Good opacity", "Weather-resistant colour", "Cost-effective oxide pigment"];
    } else if (/pink oxide/.test(n)) {
      color = "Pink";
      typicalApps = ["Coatings", "Ceramics", "Industrial colouration"];
      keyTraits = ["Inorganic pink shade", "Stable colour", "Suitable for industrial use", "Consistent particle characteristics"];
    } else if (/green chrome|chrome oxide/.test(n)) {
      color = "Green";
      typicalApps = ["Coatings", "Ceramics", "Refractories", "Specialty pigments"];
      keyTraits = ["High chemical stability", "Excellent heat resistance", "Strong green colour", "Durable inorganic pigment"];
    } else if (/zinc oxide/.test(n)) {
      typicalApps = ["Rubber & tyres", "Paints", "Ceramics", "Chemical intermediates"];
      keyTraits = ["High purity zinc oxide", "Fine powder form", "Multi-industry utility", "Consistent quality"];
    }
    shortDesc = shortDesc || `${name} is an industrial oxide powder used as a pigment or functional additive in coatings, rubber, ceramics and related applications.`;
  }

  // Solvent / cationic dyes / dye ink
  if (cat === "solvent-dyes" || cat === "cationic-dyes" || cat === "dye-ink") {
    form = "Powder";
    if (cat === "solvent-dyes") {
      typicalApps = ["Organic solvents", "Hydrocarbon fuels & waxes", "Lubricants", "Plastics colouration"];
      keyTraits = [
        "Solvent-soluble dye chemistry",
        "Strong colour yield",
        "Suitable for non-aqueous systems",
        "Consistent shade",
      ];
      shortDesc = `${name} is a solvent dye powder used to colour organic solvents, fuels, waxes, lubricants and certain plastics.`;
    } else if (cat === "cationic-dyes") {
      typicalApps = ["Acrylic and cationic-dyeable fibres", "Textile dyeing", "Specialty textile applications"];
      keyTraits = [
        "Cationic dye chemistry for acrylics",
        "Bright shade",
        "Good build-up on suitable fibres",
        "Industrial dyeing grade",
      ];
      shortDesc = `${name} is a cationic dye powder intended for dyeing acrylic and related fibres in textile applications.`;
    } else {
      typicalApps = ["Sublimation printing", "Textile printing", "Specialty ink systems"];
      keyTraits = [
        "Suitable for sublimation processes",
        "Strong colour strength",
        "Industrial dye ink grade",
        "Consistent performance in print systems",
      ];
      shortDesc = `${name} is a dye ink powder used in sublimation and related textile printing processes.`;
    }
  }

  // Aluminium powder / paste
  if (cat === "aluminum-powder" || cat === "aluminium-paste") {
    if (cat === "aluminium-paste" || /paste/.test(n)) {
      form = "Paste";
      typicalApps = ["Paints & automotive coatings", "Industrial coatings", "Printing inks", "Plastic coatings & masterbatch"];
      keyTraits = [
        "Leafing aluminium effect",
        "Bright metallic appearance",
        "Suitable for solvent-borne systems",
        "Consistent metallic finish",
      ];
      shortDesc = `${name} is a leafing aluminium paste used to produce metallic effects in coatings, inks and related formulations.`;
    } else {
      form = "Powder";
      typicalApps = ["Paints & coatings", "Conductive applications", "Metallurgy", "Lightweight fillers"];
      keyTraits = [
        "High aluminium content",
        "Atomised powder form",
        "Controlled particle size",
        "Industrial and technical grades",
      ];
      shortDesc = `${name} is an atomised aluminium powder for metallic effects, conductive uses and industrial applications.`;
    }
  }

  // Nano / metallic / pearl / optical
  if (cat === "nano-powder" || cat === "pearl-powder" || cat === "optical-brightener") {
    if (cat === "optical-brightener") {
      typicalApps = ["Textiles", "Paper", "Plastics"];
      keyTraits = ["Enhances perceived whiteness", "Optical brightening effect", "Industrial grade", "Used at low dosage"];
      shortDesc = `${name} is an optical brightener powder used to improve whiteness and brightness in textiles, paper and plastics.`;
    } else if (cat === "pearl-powder" || /pearl|lithopone/.test(n)) {
      typicalApps = ["Coatings", "Plastics", "Decorative applications"];
      keyTraits = ["Pearl / white effect", "Suitable for decorative systems", "Industrial pigment grade", "Consistent appearance"];
      shortDesc = `${name} is a pearl or white effect powder used in coatings, plastics and decorative applications.`;
    } else {
      typicalApps = ["Plastics", "Decorative coatings", "Printing inks", "Specialty effects"];
      keyTraits = ["Metallic / effect appearance", "Fine particle size", "Suitable for plastics and coatings", "Specialty visual effect"];
      shortDesc = `${name} is a metallic effect powder used for decorative and specialty finishes in plastics, coatings and inks.`;
    }
  }

  // Fallbacks from category if still empty
  if (!typicalApps.length) {
    typicalApps = (categoryById[cat]?.uses || []).slice(0, 4);
  }
  if (!keyTraits.length) {
    keyTraits = (categoryById[cat]?.features || []).slice(0, 4);
  }
  if (!shortDesc) {
    shortDesc = `${name} is supplied by Guruji Colours for industrial use in ${listFormat(typicalApps.slice(0, 3))}.`;
  }

  return {
    form,
    grade,
    process,
    brand,
    color,
    typicalApps,
    keyTraits,
    shortDesc,
  };
}

const build = (row) => {
  const cat = categoryById[row.category];
  const meta = inferProductMeta(row);
  const fallbacks = imageCandidates(row.image);
  const images = row.images?.length ? row.images : fallbacks.slice(0, 1);
  const hasPrice = typeof row.price === "number";
  const showPrice = SHOW_PRICES && hasPrice;

  const specifications = [
    { parameter: "Product", value: row.name },
    { parameter: "Category", value: cat.label },
    { parameter: "Form", value: meta.form },
    ...(meta.grade ? [{ parameter: "Grade / type", value: meta.grade }] : []),
    ...(meta.brand ? [{ parameter: "Brand / producer", value: meta.brand }] : []),
    ...(meta.color ? [{ parameter: "Shade", value: meta.color }] : []),
    ...(meta.process ? [{ parameter: "Process", value: meta.process }] : []),
    ...(showPrice
      ? [
          { parameter: "Indicative price", value: `${formatPrice(row.price)} / ${row.unit}` },
          { parameter: "Sold per", value: row.unit },
        ]
      : [{ parameter: "Price & availability", value: "On request – contact our team" }]),
    { parameter: "Packaging", value: "Typically 25 kg bags (confirm at quote)" },
    { parameter: "Supplied by", value: "Guruji Colours Enterprises, New Delhi" },
  ];

  const supply = [
    { parameter: "Order quantity", value: "Share your required quantity for a firm quote" },
    { parameter: "Delivery", value: "Provide delivery location for timelines and freight" },
    { parameter: "Documents", value: "TDS / COA available on request where applicable" },
    { parameter: "Samples", value: "Sample options can be discussed with the sales team" },
  ];

  const features = meta.keyTraits;
  const uses = meta.typicalApps;

  const overview = meta.shortDesc +
    " Contact Guruji Colours for current grade availability, technical data and pricing for your volume.";

  const about =
    `${row.name} is part of our ${cat.label.toLowerCase()} range. ` +
    (meta.brand ? `It is associated with ${meta.brand} quality levels commonly traded in the Indian market. ` : "") +
    `Typical uses include ${listFormat(uses.slice(0, 3))}. ` +
    "Our team can help you match grade, packing and commercial terms to your process.";

  const faqs = [
    {
      q: `How do I get a quote for ${row.name}?`,
      a: "Share your required quantity, packing preference and delivery location. We will respond with current pricing and availability.",
    },
    {
      q: "Can I get a technical data sheet or sample?",
      a: "Yes. Tell us your application and we will share available technical information and discuss sample options.",
    },
    ...(showPrice
      ? [{
          q: "Is the listed price final?",
          a: "The price is indicative and may vary with quantity, packing, grade and market conditions. Ask us for a confirmed quote.",
        }]
      : [{
          q: "Why is price not shown?",
          a: "Pricing depends on grade, quantity and market conditions. Send your requirement for a current quote.",
        }]),
    {
      q: `What is ${row.name} typically used for?`,
      a: `Common applications include ${listFormat(uses)}.`,
    },
    {
      q: "What packing and MOQ can I expect?",
      a: "Most powders are supplied in standard industrial bags (often 25 kg). MOQ and packing can be confirmed with your enquiry.",
    },
    {
      q: "Do you deliver across India?",
      a: "Yes. Provide your pin code or city and we will confirm dispatch mode and expected delivery timelines.",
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
    image: images[0] || row.image || null,
    ogImage: row.image || images[0] || null,
    summary: meta.shortDesc,
    overview,
    about,
    uses,
    features,
    specifications,
    supply,
    faqs,
    form: meta.form,
    grade: meta.grade,
    brand: meta.brand,
    source: "gurujicolours.com",
    sourceUrl: "https://www.gurujicolours.com/",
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
