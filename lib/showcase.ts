// Contenido de los proyectos que usan el panel y la página genéricos (Agrótico Smart y Estela).
export type ShowcaseImage = { src: string; alt: string; width: number; height: number; video?: string; poster?: string };

export interface Showcase {
  slug: string;
  name: string;
  subtitle: string;
  year: string;
  role: string;
  accent: string; // color de la marca del proyecto
  accentText: string; // versión oscura para texto sobre blanco
  heroBg: string; // color detrás del banner mientras carga
  link: string;
  linkLabel: string;
  titleBanner: ShowcaseImage; // banner fijo de la card chica, y poster del banner grande
  bannerVideo: string; // video en loop del banner grande del panel
  bannerPoster?: string; // primer cuadro del video, si no es el banner fijo
  gallery: ShowcaseImage[]; // imágenes del panel, una debajo de otra
  video: ShowcaseImage; // solo dentro de la página del proyecto
  description: string;
  descriptionMore: string;
  features: string[];
  learned: string[];
  tech: string[];
  techSlug: Record<string, string>;
}

export const agrotico: Showcase = {
  slug: "agrotico-smart",
  name: "AGRÓTICO SMART",
  subtitle: "Smart Farm Monitoring",
  year: "2025",
  role: "Full Stack Developer",
  accent: "#7FA33A",
  accentText: "#3D6A1E",
  heroBg: "#24391a",
  link: "https://github.com/EstebanCanales/agrotico-smart-dashboard",
  linkLabel: "Code",
  bannerVideo: "/agrotico/agrotico-banner-video.mp4",
  bannerPoster: "/agrotico/agrotico-banner-poster.jpg",
  titleBanner: { src: "/agrotico/agrotico-banner-titulo.jpg", alt: "Agrótico Smart title over a Costa Rican valley rendered in Blender", width: 3840, height: 2160 },
  gallery: [
    { src: "/agrotico/agrotico-banner-capturas.jpg", alt: "Agrótico Smart banner with the landing and the dashboard", width: 3840, height: 2160 },
    { src: "/agrotico/agrotico-app.jpg", alt: "Agrótico Smart dashboard: field status, readings and alerts", width: 1389, height: 868 },
    { src: "/agrotico/agrotico-montana.jpg", alt: "Agrótico Smart landing: the valley hero", width: 1389, height: 868 },
    { src: "/agrotico/agrotico-poster.jpg", alt: "Agrótico Smart poster", width: 3352, height: 5079 },
  ],
  video: { src: "/agrotico/agrotico-video-poster.jpg", video: "/agrotico/agrotico-video.mp4", alt: "Agrótico Smart landing: valley intro and scroll", width: 1280, height: 720 },
  description:
    "Agrótico Smart puts a sensor robot in every plot of a farm. It reads soil moisture, temperature, humidity, light, rain and CO2 every five minutes, and a dashboard tells the farmer what is worth doing today. The project was born at Colegio Técnico Profesional Don Bosco in Costa Rica and was named Regional Champion for Latin America at Samsung Solve for Tomorrow 2025.",
  descriptionMore:
    "The landing opens on a Costa Rican valley rendered in Blender, with the wind moving the grass, and then scrolls normally into the real dashboard: field status, the last 24 hours of readings, robots on a map of Costa Rica, weather and an AI assistant.",
  features: [
    "Landing hero with a Costa Rican valley rendered in Blender that opens to full screen on the first scroll",
    "Dashboard for linked robots with live readings, alerts and a 24-hour chart per plot",
    "Robots placed on a map of Costa Rica with the state of each plot",
    "AI assistant chat built with the Vercel AI SDK",
    "Weather and forecast per farm",
    "Server Actions between the MySQL database and the app",
  ],
  learned: [
    "Numbers with a verdict — Every reading comes with a plain verdict like in range or low, so the dashboard is useful at a glance.",
    "One story from landing to app — The landing and the dashboard share the same valley, palette and type, so the product feels like one place.",
    "Server Actions over a REST layer — Reading sensors and reports through Server Actions kept the data path short and typed.",
  ],
  tech: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Radix UI", "Recharts", "Vercel AI SDK", "MySQL", "Blender"],
  techSlug: {
    "Next.js 14": "nextdotjs",
    React: "react",
    TypeScript: "typescript",
    "Tailwind CSS": "tailwindcss",
    "Radix UI": "radixui",
    "Vercel AI SDK": "vercel",
    MySQL: "mysql",
    Blender: "blender",
  },
};

export const estela: Showcase = {
  slug: "estela",
  name: "ESTELA",
  subtitle: "Memory for your AIs",
  year: "2026",
  role: "Full Stack Developer",
  accent: "#8FA7C4",
  accentText: "#4A6382",
  heroBg: "#0e0e0f",
  link: "https://estela-eight-orpin.vercel.app",
  linkLabel: "Live",
  bannerVideo: "/estela/estela-banner-video.mp4",
  titleBanner: { src: "/estela/estela-banner-titulo.jpg", alt: "Estela title next to its roots drawn with its own dot filter", width: 3840, height: 2160 },
  gallery: [
    { src: "/estela/estela-banner-capturas.jpg", alt: "Estela banner with the graph on desktop and on a phone", width: 3840, height: 2160 },
    { src: "/estela/estela-memoria.jpg", alt: "Estela memory view", width: 1440, height: 900 },
    { src: "/estela/estela-recuerdo.jpg", alt: "Estela memory detail", width: 1440, height: 900 },
    { src: "/estela/estela-poster.jpg", alt: "Estela poster", width: 3352, height: 3950 },
  ],
  video: { src: "/estela/estela-memoria.jpg", video: "/estela/estela-video.mp4", alt: "Estela app walkthrough", width: 1280, height: 800 },
  description:
    "Estela is one memory for all your AIs. What ChatGPT, Claude, Cursor or Gemini learn about you is saved in one place, with the session it came from, so any of them can recall it later instead of asking again.",
  descriptionMore:
    "The graph shows every memory, which AI and which session it came from, and which topics it shares with others. You can ask your memory the way your AI would, correct or forget a single memory, and take everything with you as Markdown or JSON.",
  features: [
    "Memory graph from you to each AI, each session and each memory, with arcs between shared topics",
    "Memory table with type, source, usage and when each memory was last updated",
    "Recall box that answers the way a connected AI would ask",
    "MCP server with recall, remember, save session and forget, plus a REST API with keys",
    "Correct or forget a single memory, export everything as Markdown or JSON, or delete it all",
    "Phone layout for the graph and the menu",
  ],
  learned: [
    "Show where each memory came from — Linking every memory to its AI and session makes it easy to trust, correct or delete.",
    "One memory, many clients — The same store answers the dashboard, the REST API and the MCP tools, so every AI sees the same facts.",
    "Give people the exit — Export and delete live next to the data, not buried in settings.",
  ],
  tech: ["Next.js", "React", "TypeScript", "MCP", "REST API"],
  techSlug: { "Next.js": "nextdotjs", React: "react", TypeScript: "typescript" },
};
