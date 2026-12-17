import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import type { Showcase } from "@/lib/showcase";
import { Learned, Stack } from "@/components/work/showcase-panel";
import { ProjectStory } from "@/components/work/project-story";

// Página de detalle para los proyectos de lib/showcase.ts, con el mismo orden que KHA-DEVICE:
// banner de capturas, imágenes apiladas, el video (solo aquí), el banner del título y el poster.
export default function ShowcasePage({ p }: { p: Showcase }) {
  const { accent, accentText } = p;
  const [capturas, ...rest] = p.gallery;
  const poster = rest[rest.length - 1];
  const middle = rest.slice(0, -1);
  return (
    <div className="min-h-screen bg-white pt-20 flex flex-col relative" style={{ color: "#1e1030" }}>
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: [`radial-gradient(ellipse 90% 45% at 50% -5%, ${accent}22 0%, transparent 65%)`, `radial-gradient(${accent}12 1px, transparent 1px)`].join(", "),
          backgroundSize: "100% 100%, 28px 28px",
        }}
      />
      <Navbar accent={accent} light bg="rgba(255,255,255,0.92)" borderCol={`${accent}40`} hideLinks />

      <main className="flex-1 flex flex-col px-6 pt-4 pb-6 relative z-10 overflow-x-hidden">
        <div className="mb-6">
          <p className="text-[10px] font-mono uppercase tracking-widest mb-2" style={{ color: accentText }}>
            {p.year} · {p.role}
          </p>
          <h1 className="text-3xl md:text-5xl font-light font-mono tracking-tight mb-1" style={{ color: "#1e1030" }}>{p.name}</h1>
          <p className="text-sm font-mono" style={{ color: "rgba(30,16,48,0.5)" }}>{p.subtitle}</p>
        </div>

        <div className="w-full h-px mb-10" style={{ backgroundColor: `${accent}30` }} />

        <p className="text-sm leading-relaxed max-w-2xl mb-4" style={{ color: "rgba(30,16,48,0.7)" }}>{p.description}</p>
        <p className="text-sm leading-relaxed max-w-2xl mb-8" style={{ color: "rgba(30,16,48,0.7)" }}>{p.descriptionMore}</p>
        <ProjectStory slug={p.slug} accent={accent} accentText={accentText} className="max-w-3xl mb-10" />

        <a
          href={p.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-mono px-5 py-2.5 rounded transition-opacity hover:opacity-70 group mb-14 w-fit"
          style={{ color: accentText, backgroundColor: `${accent}25`, border: `1px solid ${accent}60` }}
        >
          View {p.linkLabel}
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>

        <div className="mb-14 space-y-4">
          <div className="-mx-6 overflow-hidden">
            <Image src={capturas.src} alt={capturas.alt} width={capturas.width} height={capturas.height} sizes="100vw" className="w-full h-auto" priority />
          </div>

          {/* capturas lado a lado y nunca más anchas que su tamaño real, para que no se vean borrosas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {middle.map((g) => (
              <div key={g.src} className="overflow-hidden rounded-lg border border-black/10 mx-auto w-full" style={{ maxWidth: g.width }}>
                <Image src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(max-width: 768px) 100vw, 50vw" className="w-full h-auto" />
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-lg border border-black/10" style={{ aspectRatio: `${p.video.width}/${p.video.height}`, background: p.heroBg }}>
            <video autoPlay muted loop playsInline poster={p.video.src} aria-label={p.video.alt} className="absolute inset-0 w-full h-full object-cover">
              <source src={p.video.video} type="video/mp4" />
            </video>
          </div>

          <div className="overflow-hidden rounded-lg border border-black/10">
            <Image src={p.titleBanner.src} alt={p.titleBanner.alt} width={p.titleBanner.width} height={p.titleBanner.height} sizes="100vw" className="w-full h-auto" />
          </div>

          <div className="overflow-hidden rounded-lg border border-black/10">
            <Image src={poster.src} alt={poster.alt} width={poster.width} height={poster.height} sizes="(max-width: 1024px) 100vw, 1024px" className="w-full h-auto" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 max-w-4xl">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest mb-5" style={{ color: "rgba(30,16,48,0.55)" }}>What was built</p>
            <ul className="space-y-3.5">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm leading-relaxed" style={{ color: "rgba(30,16,48,0.85)" }}>
                  <span className="shrink-0 w-1 h-1 rounded-full mt-[7px]" style={{ backgroundColor: accentText }} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <Learned p={p} />
        </div>

        <div className="mt-12 max-w-4xl">
          <Stack p={p} />
        </div>
      </main>

      <Footer accent={accent} light hints={[]} />
    </div>
  );
}
