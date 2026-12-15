// Contenido compartido entre el panel de inicio y la página de detalle de KHA-DEVICE 01.
export const khaAccent = "#D8B46A"; // dorado de la paleta de la landing
export const khaAccentText = "#8A6A24"; // versión oscura para texto sobre blanco

export const khaDescription =
  "Landing page for Kha-device 01, a prototype that reads two wearables, a vital-signs harness and an active radiation dosimeter, compares each person with their own baseline and joins both readings in one summary. The page tells that story with ASCII-rendered planets, a 3D harness that assembles as you scroll, a cinematic presentation video and a journey across the solar system, in English and Spanish.";

export const khaTechSlug: Record<string, string> = {
  "Astro 7": "astro",
  "Three.js": "threedotjs",
  TypeScript: "typescript",
  "Django 5.2": "django",
  PostgreSQL: "postgresql",
  Railway: "railway",
};

export const khaTech = [
  "Astro 7",
  "Three.js",
  "TypeScript",
  "Canvas 2D",
  "IntersectionObserver",
  "Django 5.2",
  "PostgreSQL",
  "Railway",
];

export const khaFeatures = [
  "Shared ASCII engine that draws the Earth, the Moon and the planets with a symbol-only ramp",
  "Scroll-driven Three.js scene where the harness straps, buckles and both devices assemble on a mannequin",
  "Camera that focuses on each device while its spec card is being read, with drag to rotate",
  "Cinematic presentation video with the astronaut wearing the harness",
  "ASCII journey from Mercury to Neptune, the same animation as the dashboard sign-in screens",
  "Section reveals on first view and a bilingual page, English at / and Spanish at /es/",
];


export const khaDescriptionMore =
  "Every scene is drawn on a 2D canvas with characters only, from the Apollo 8 Earthrise on the first screen to a Saturn V passing the Moon and the International Space Station over the Earth. The same engine draws the journey across the solar system, so the landing and the dashboard share one visual language.";

export const khaLearned = [
  "One engine for every scene — The Earth, the Moon, the rocket and the station share one renderer built on a character ramp, value noise and fbm, which keeps the whole page in the same style and makes a new scene a single draw function.",
  "Animate only what is seen — Each canvas runs at a capped frame rate, pauses when it leaves the viewport and holds a still frame for visitors who ask for less motion.",
  "Scroll that tells the story — The harness assembles on the mannequin as you scroll, and the camera stops on each device while its spec card is read.",
  "Small details for the visitor — The Earthrise plays once per tab, and the video player falls back to the browser's own controls if the custom ones fail to load.",
];
