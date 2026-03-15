import type { Product } from "@/types/store";

const productImages: Product[] = [
  "image00003",
  "image00005",
  "image00006",
  "image00009",
  "image00010",
  "image00011",
  "image00021",
  "image00022",
  "image00023",
  "image00024",
  "image00025",
  "image00026",
  "image00029",
].map((imageId, index) => ({
  id: `fs-part-${imageId}`,
  name: `F&S Del ${index + 1}`,
  category: "parts",
  subtitle: "Original crosskart-del",
  description:
    "Premium komponent for crosskart. Endelig pris og kompatibilitet bekreftes ved bestillingsforespørsel.",
  priceNok: 0,
  leadTime: "2-6 virkedager",
  specs: ["Original F&S-komponent", "Bygget for racing", "Faktura på forespørsel"],
  imageGradient: "from-zinc-500 via-zinc-700 to-zinc-950",
  imagePath: `/produkt/${imageId}.jpeg`,
}));

export const products: Product[] = [
  {
    id: "fs-xr1000",
    name: "F&S XR-1000 Chassis",
    category: "chassis",
    subtitle: "Super Crosskart 1000cc",
    description:
      "Race-klar chassis med høy torsjonsstivhet og geometri finjustert for raske retningsendringer.",
    priceNok: 94900,
    leadTime: "8-12 virkedager",
    specs: ["95'' wheelbase", "1000cc driveline", "4x justerbar hjuloppheng"],
    imageGradient: "from-orange-500 via-red-500 to-zinc-950",
  },
  {
    id: "fs-fx750",
    name: "F&S FX-750 Chassis",
    category: "chassis",
    subtitle: "Crosskart 600-750cc",
    description:
      "Lettvektsplattform utviklet for høy smidighet med robust ramme for hard bruk.",
    priceNok: 78900,
    leadTime: "6-10 virkedager",
    specs: ["87'' wheelbase", "10'' hjul", "Optimal vektbalanse"],
    imageGradient: "from-cyan-500 via-blue-600 to-zinc-950",
  },
  {
    id: "fs-mini125",
    name: "F&S Mini 125 Platform",
    category: "chassis",
    subtitle: "Junior 125cc",
    description:
      "Kompakt og trygg plattform for juniorfører, med lavt tyngdepunkt og stabil kjørefølelse.",
    priceNok: 34900,
    leadTime: "5-8 virkedager",
    specs: ["Justerbare seter", "Hydrauliske bremser", "8'' asymmetriske hjul"],
    imageGradient: "from-fuchsia-500 via-violet-600 to-zinc-950",
  },
  {
    id: "fs-steering-pro",
    name: "Styre Snekke Pro",
    category: "parts",
    subtitle: "Presis styringsenhet",
    description:
      "Komplett styringsmodul med lineær respons for høy kontroll i tekniske seksjoner.",
    priceNok: 6200,
    leadTime: "2-4 virkedager",
    specs: ["CNC-frest", "Lav slark", "Plug-and-play montering"],
    imageGradient: "from-emerald-500 via-teal-500 to-zinc-950",
  },
  {
    id: "fs-diff-kit",
    name: "Differensial Kit",
    category: "parts",
    subtitle: "Bakre drivlinje",
    description:
      "Slitesterkt differensial-kit for høy belastning og jevn kraftfordeling på løst underlag.",
    priceNok: 12900,
    leadTime: "3-5 virkedager",
    specs: ["Heat-treated stål", "Forsterkede lagre", "Servicevennlig design"],
    imageGradient: "from-amber-400 via-orange-500 to-zinc-950",
  },
  {
    id: "fs-floor-pack",
    name: "Aluminium Plate Pack",
    category: "parts",
    subtitle: "Tak, gulv og brannvegg",
    description:
      "Komplett platesett i aluminium med lav vekt og god beskyttelse for krevende forhold.",
    priceNok: 8900,
    leadTime: "2-4 virkedager",
    specs: ["Laserkuttet", "Høy passform", "Korrosjonsbestandig"],
    imageGradient: "from-slate-400 via-zinc-500 to-zinc-950",
  },
  ...productImages,
];
