// Descripción ampliada de cada proyecto: el problema, qué se construyó, cómo funciona y lo difícil.
// Se muestra debajo de la descripción corta, en el panel de inicio y en la página de detalle.
export type StoryBlock = { label: string; text: string };

export const stories: Record<string, StoryBlock[]> = {
  qxenith: [
    {
      label: "The brief",
      text: "QXENITH is a digital studio for brands that refuse to be ordinary, so its own site had to prove the point. A static grid of logos and a contact form would have said the opposite of what the studio sells.",
    },
    {
      label: "What I built",
      text: "The whole production site, from the first sketch to deploy: services, about, projects, process and contact, all tied together by bands of color that run from one section into the next with numbered badges moving along them.",
    },
    {
      label: "How it works",
      text: "The hero is a 6×6 grid of cards that flip on a timer and open up as you scroll. A circular menu morphs open from the corner, a ring of text follows the scroll, and the color bands are drawn as SVG paths whose thickness follows the width of the screen. GSAP drives every timed movement.",
    },
    {
      label: "The hard part",
      text: "Keeping the bands continuous. Each bend has to stay concentric at any screen size, the badges have to keep the same spacing along curves and straight lines, and all of it has to hold on a phone as well as on a wide monitor.",
    },
  ],
  "koenigsegg-cc850": [
    {
      label: "The idea",
      text: "A concept page for the Koenigsegg CC850 that reads like a magazine feature instead of a spec sheet. The goal was to make the car felt before it is explained: 1,385 hp on E85, a gearbox that is a 6-speed manual and a 9-speed automatic at once, and only 70 units built.",
    },
    {
      label: "What I built",
      text: "The design and the front end of the whole experience, in five chapters: Heritage, Engineering Emotion, The Aerodynamic Blueprint, Precision Beyond the Possible and Allocated. Serif titles, large numbers and full-screen photography carry the story.",
    },
    {
      label: "How it works",
      text: "Two scroll sequences of 354 frames are painted on a canvas, so the car turns and opens up as you scroll instead of playing a video. A frame loader downloads the frames closest to the one on screen first, then fills the rest of the sequence, with a lighter set for phones.",
    },
    {
      label: "The hard part",
      text: "Weight against sharpness. The first version shipped about 520 MB of PNG frames. Moving them to AVIF with a WebP fallback and loading them in order of need brought that down to about 46 MB on desktop, at native resolution, so the car still looks sharp.",
    },
  ],
  "kha-device": [
    {
      label: "The problem",
      text: "Astronauts need to know how their body and their environment change during a mission. Kha-device 01 is a prototype for that: one wearable reads vital signs, another is an active dosimeter for ionizing radiation, and each reading is compared with that same person's own baseline.",
    },
    {
      label: "What it includes",
      text: "A Django backend that receives and stores the telemetry from both devices, the dashboard that compares the latest readings with earlier ones, a summary module with a health specialist, a space specialist and a step that joins both, and this landing page that tells the story.",
    },
    {
      label: "How it works",
      text: "Devices send packets over HTTP with their own revocable credentials. The backend keeps every reading as received, with its sensor, unit and capture time, and never adds counters from different resets together. The landing is a separate static Astro site with ASCII scenes on a 2D canvas and a Three.js harness that assembles as you scroll.",
    },
    {
      label: "Honest limits",
      text: "Everything runs on simulated data. No hardware, firmware or sampling rate is confirmed, and the project makes no diagnosis and computes no radiological risk. Saying that clearly was part of the design.",
    },
  ],
  "agrotico-smart": [
    {
      label: "The problem",
      text: "Small farms in Costa Rica make decisions by eye: when to water, when to protect a plot from heavy rain, when a crop is under stress. The data exists in the soil and the air, but nobody is there to read it every few minutes.",
    },
    {
      label: "What we built",
      text: "Sensor robots that sit in each plot and measure soil moisture, temperature, humidity, light, rain and CO2 every five minutes, and a web dashboard that turns those readings into what the farm needs today. The project came out of Colegio Técnico Profesional Don Bosco.",
    },
    {
      label: "How it works",
      text: "The dashboard shows each robot live with its last 24 hours, places them on a map of Costa Rica, and gives a 72-hour and seven-day forecast for the exact spot of each plot. Alerts like dry soil, low battery or heavy rain come with what to do, and an assistant answers questions about the farm in Spanish using the robots' own data.",
    },
    {
      label: "The result",
      text: "Agrótico Smart was named Regional Champion for Latin America at Samsung Solve for Tomorrow 2025. The landing opens on a valley rendered in Blender and leads straight into the real app.",
    },
  ],
  estela: [
    {
      label: "The problem",
      text: "Every new chat starts from zero. Your AI does not know who you are, what you work on or what you decided last week, and each tool you use keeps its own partial idea of you.",
    },
    {
      label: "What it is",
      text: "A memory layer that sits between you and every AI. You save a conversation from any of them, Estela keeps what is worth remembering about you, and gives it back to Claude, Cursor, ChatGPT or your own agent when they need it.",
    },
    {
      label: "How it works",
      text: "From each session it pulls only what the person said, as facts, preferences, decisions, projects and people. A newer memory that corrects an old one replaces it and keeps the old version. Recall uses BM25 with related words and a boost for recent memories, so a question about the database finds Postgres. AIs connect through an MCP server with four tools or a REST API with twelve routes.",
    },
    {
      label: "Your memory, your call",
      text: "Every memory shows which AI and which session it came from and how often it was used. You can correct or forget a single one, export everything as Markdown or JSON, or delete it all.",
    },
  ],
};
