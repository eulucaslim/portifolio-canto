import type { TechName } from "./techIcons";

export type Project = {
  name: string;
  tag: string;
  logo: { src: string; width: number; height: number };
  tint: string;
  summary: string;
  features: string[];
  techs: TechName[];
};

export const projects: Project[] = [
  {
    name: "Conflu",
    tag: "Gestão de cursos e certificados",
    logo: { src: "/projects/conflu.png", width: 498, height: 498 },
    tint: "#f1ece1",
    summary:
      "Plataforma que cobre o ciclo completo de uma operação de cursos: empresas, turmas, matrículas, frequência, financeiro e certificados.",
    features: [
      "Importação de participantes por texto ou planilha, com extração por IA.",
      "Controle de frequência, pagamentos e acompanhamento de NPS.",
      "Emissão e envio de certificados assíncronos, por fila.",
      "Conector MCP para consultar e operar a plataforma pelo Claude e pelo ChatGPT.",
    ],
    techs: [
      "Django",
      "Next.js",
      "PostgreSQL",
      "Redis",
      "Celery",
      "Gemini",
      "Google Cloud",
      "Docker",
    ],
  },
  {
    name: "SinguSurvey",
    tag: "Pesquisas de satisfação",
    logo: { src: "/projects/singusurvey.png", width: 700, height: 700 },
    tint: "#e4e9f3",
    summary:
      "Plataforma de pesquisas criada para substituir uma ferramenta externa de alto custo, integrada ao Conflu e a outros sistemas internos.",
    features: [
      "Construtor de pesquisas com arrastar e soltar.",
      "Perguntas ancoradas em metodologias como NPS e Likert.",
      "Coleta por link, e-mail e QR code, com respostas anônimas segmentáveis.",
      "Resultados por pesquisa e integração com chave de API.",
    ],
    techs: ["NestJS", "TypeScript", "PostgreSQL", "Vite", "Google OAuth", "Docker"],
  },
  {
    name: "Mentor.ia",
    tag: "Mentorias com IA",
    logo: { src: "/projects/mentoria.png", width: 440, height: 326 },
    tint: "#eef3d4",
    summary:
      "Plataforma fullstack para gerir programas de mentoria, com classificação de sessões e relatórios gerados por IA.",
    features: [
      "Gestão de programas e sessões de mentoria.",
      "Classificação de sessões e geração de relatórios com Gemini.",
      "Transcrição de áudio local e offline com Whisper.",
    ],
    techs: ["React", "Vite", "Express", "SQLite", "Gemini", "Whisper", "Docker"],
  },
];
