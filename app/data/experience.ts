export type ExperienceItem = {
  period: string;
  title: string;
  place: string;
  current?: boolean;
  highlights?: string[];
  note?: string;
};

export const experience: ExperienceItem[] = [
  {
    period: "Fev 2026 — atual",
    title: "Trainee Full Stack",
    place: "Singulari Consultoria",
    current: true,
    highlights: [
      "Funcionalidades web a partir de requisitos técnicos e de negócio.",
      "APIs REST com FastAPI, com atenção a organização, documentação e segurança.",
      "Interfaces em JavaScript e Next.js integradas ao back-end.",
      "Chatbots e agentes de IA com Google ADK.",
      "PostgreSQL e MongoDB conforme o contexto de cada aplicação.",
      "Deploy com Docker no Google Cloud Run (GCP).",
    ],
  },
  {
    period: "Out 2024 — Jan 2026",
    title: "Desenvolvedor Backend Python · Estágio",
    place: "SIDIA",
    highlights: [
      "Aplicações web e APIs REST em Python com Django.",
      "Automações que reduziram processos manuais de cerca de 2 h para cerca de 1 min por modelo.",
      "Aplicações Django para processar, centralizar e visualizar dados.",
      "Correção de bugs com boas práticas de qualidade e segurança.",
    ],
  },
  {
    period: "2024 — 2027",
    title: "Bacharelado em Engenharia de Software",
    place: "FUCAPI",
    note: "7º período, com conclusão prevista para dezembro de 2027.",
  },
];
