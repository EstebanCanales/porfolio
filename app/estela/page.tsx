import type { Metadata } from "next";
import ShowcasePage from "@/components/work/showcase-page";
import { estela } from "@/lib/showcase";

export const metadata: Metadata = {
  title: "Estela",
  description: "Estela: one memory for all your AIs, with a graph of where each memory came from.",
  openGraph: { title: "Estela", description: "Estela: one memory for all your AIs, with a graph of where each memory came from.", images: [estela.titleBanner.src] },
};

export default function Page() {
  return <ShowcasePage p={estela} />;
}
