export interface Project {
  id: number;
  slug: string;
  name: string;
  link: string;
  cover: string; // imagen para la card thumbnail en /work
  preview?: string; // video corto y liviano que se reproduce al pasar el mouse
  accent: string;
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "qxenith",
    name: "QXENITH",
    link: "https://qxenith.vercel.app",
    cover: "/qxenith/qxenith-home.png",
    preview: "/qxenith/qxenith-preview.mp4",
    accent: "#06D6A0",
  },
  {
    id: 2,
    slug: "koenigsegg-cc850",
    name: "KOENIGSEGG CC850",
    link: "https://koenigsegg-cc-850.vercel.app",
    cover: "/koenigsegg/koenigsegg-hero.png",
    preview: "/koenigsegg/koenigsegg-preview.mp4",
    accent: "#B8C6E3",
  },
  {
    id: 3,
    slug: "kha-device",
    name: "KHA-DEVICE 01",
    link: "https://kha-device.up.railway.app",
    cover: "/kha-device/kha-device-hero.jpg",
    preview: "/kha-device/kha-device-preview.mp4",
    accent: "#D8B46A",
  },
];
