export type Product = {
  id: number;
  name: string;
  description: string;
  bgColor: string;
  darkText: boolean;
  image: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "EarLife Quiet",
    description:
      "Abafe o ruído do mundo e encontre o seu foco com até 27dB de redução de ruído. Ideal para dormir ou focar profundamente.",
    bgColor: "#0f172a", // Slate 900
    darkText: false,
    image: "/images/product_quiet.png",
  },
  {
    id: 2,
    name: "EarLife Focus",
    description:
      "Design metálico premium para você trabalhar em qualquer ambiente. Estilo inconfundível, silêncio imbatível.",
    bgColor: "#f1f5f9", // Slate 100
    darkText: true,
    image: "/images/product_focus.png",
  },
  {
    id: 3,
    name: "EarLife Party",
    description:
      "Proteja sua audição sem perder a qualidade do som nos seus shows e festivais favoritos. As cores que combinam com você.",
    bgColor: "#fce7f3", // Pink 100
    darkText: true,
    image: "/images/product_party.png",
  },
  {
    id: 4,
    name: "EarLife Dream",
    description:
      "Maciez extrema feita em silicone flexível. Durma de lado sem nenhum desconforto. Acorde com energia máxima.",
    bgColor: "#f3e8ff", // Purple 100
    darkText: true,
    image: "/images/hero_earplugs.png",
  },
];
