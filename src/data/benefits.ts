export type Benefit = {
  id: number;
  title: string;
  description: string;
};

export type Trust = {
  id: number;
  label: string;
  icon: string;
};

export const benefits: Benefit[] = [
  {
    id: 1,
    title: "Proteção auditiva premium",
    description:
      "Nosso filtro de alta fidelidade reduz os níveis de ruído sem distorcer sons, para que oiça em um ambiente mais calmo.",
  },
  {
    id: 2,
    title: "Mantenha a música clara",
    description:
      "Nosso filtro mantém a clareza e o detalhe da música focada, nada todo desnaturalizado.",
  },
  {
    id: 3,
    title: "Ouça melhor as vozes",
    description:
      "Nossa filtro melhora e clareia as vozes ao seu redor, garantindo que você ouça cada conversa com mais clareza e conforto.",
  },
];

export const trusts: Trust[] = [
  { id: 1, label: "Compra 100% segura", icon: "shield" },
  { id: 2, label: "Garantia de 1 ano", icon: "award" },
  { id: 3, label: "Entrega rápida para todo Brasil", icon: "truck" },
];
