export interface Project {
  id: number;
  slug: string;
  name: string;
  link: string;
  cover: string; // imagen para la card thumbnail en /work
  preview?: string; // video corto y liviano que se reproduce al pasar el mouse
  accent: string;
  asciiColor: string; // color del borde de la card activa (más oscuro que el accent)
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "qxenith",
    name: "QXENITH",
    link: "https://qxenith.vercel.app",
    cover: "/qxenith/qxenith-banner-titulo.jpg",
    preview: "/qxenith/qxenith-preview.mp4",
    accent: "#06D6A0",
    asciiColor: "#059669",
  },
  {
    id: 2,
    slug: "koenigsegg-cc850",
    name: "KOENIGSEGG CC850",
    link: "https://koenigsegg-cc-850.vercel.app",
    cover: "/koenigsegg/koenigsegg-banner-titulo.jpg",
    preview: "/koenigsegg/koenigsegg-preview.mp4",
    accent: "#B8C6E3",
    asciiColor: "#46598a",
  },
  {
    id: 3,
    slug: "kha-device",
    name: "KHA-DEVICE 01",
    link: "https://kha-device.up.railway.app",
    cover: "/kha-device/kha-device-banner-titulo.jpg",
    accent: "#D8B46A",
    asciiColor: "#a8812f",
  },
  {
    id: 4,
    slug: "agrotico-smart",
    name: "AGRÓTICO SMART",
    link: "https://github.com/EstebanCanales/agrotico-smart-dashboard",
    cover: "/agrotico/agrotico-banner-titulo.jpg",
    accent: "#7FA33A",
    asciiColor: "#3d6a1e",
  },
  {
    id: 5,
    slug: "estela",
    name: "ESTELA",
    link: "https://github.com/EstebanCanales/Estela",
    cover: "/estela/estela-banner-titulo.jpg",
    accent: "#8FA7C4",
    asciiColor: "#4a6382",
  },
];
