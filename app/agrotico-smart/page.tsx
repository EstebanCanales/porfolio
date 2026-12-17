import type { Metadata } from "next";
import ShowcasePage from "@/components/work/showcase-page";
import { agrotico } from "@/lib/showcase";

export const metadata: Metadata = {
  title: "Agrótico Smart",
  description: "Agrótico Smart: a sensor robot in every plot and a dashboard that says what to do today.",
  openGraph: { title: "Agrótico Smart", description: "Agrótico Smart: a sensor robot in every plot and a dashboard that says what to do today.", images: [agrotico.titleBanner.src] },
};

export default function Page() {
  return <ShowcasePage p={agrotico} />;
}
