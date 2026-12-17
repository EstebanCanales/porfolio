import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  khaAccent as accent,
  khaAccentText as accentText,
  khaDescription,
  khaDescriptionMore,
  khaFeatures as features,
  khaLearned as learned,
  khaTech as tech,
  khaTechSlug as TECH_SLUG,
} from "@/lib/kha-device";
import { ProjectStory } from "@/components/work/project-story";

export const metadata: Metadata = {
  title: "KHA-DEVICE 01",
  description:
    "Landing page for Kha-device 01: two wearables, one summary. ASCII planets, a scroll-built 3D harness and a cinematic presentation video.",
  openGraph: {
    title: "KHA-DEVICE 01",
    description: "Landing page for Kha-device 01: two wearables, one summary.",
    images: ["/kha-device/kha-device-banner.jpg"],
  },
};

export default function KhaDevicePage() {
  return (
    <div className="min-h-screen bg-white pt-20 flex flex-col relative" style={{ color: "#1e1030" }}>
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: [
            `radial-gradient(ellipse 90% 45% at 50% -5%, ${accent}22 0%, transparent 65%)`,
            `radial-gradient(${accent}12 1px, transparent 1px)`,
          ].join(", "),
          backgroundSize: "100% 100%, 28px 28px",
        }}
      />

      <Navbar accent={accent} light bg="rgba(255,255,255,0.92)" borderCol={`${accent}40`} hideLinks />

      <main className="flex-1 flex flex-col px-6 pt-4 pb-6 relative z-10 overflow-x-hidden">
        {/* Header */}
        <div className="mb-6">
          <p className="text-[10px] font-mono uppercase tracking-widest mb-2" style={{ color: accentText }}>
            2026 · Design Engineer & Frontend Developer
          </p>
          <h1 className="text-3xl md:text-5xl font-light font-mono tracking-tight mb-1" style={{ color: "#1e1030" }}>
            KHA-DEVICE <span style={{ color: accentText }}>01</span>
          </h1>
          <p className="text-sm font-mono" style={{ color: "rgba(30,16,48,0.5)" }}>Wearable Telemetry Landing</p>
        </div>

        <div className="w-full h-px mb-10" style={{ backgroundColor: `${accent}30` }} />

        <p className="text-sm leading-relaxed max-w-2xl mb-4" style={{ color: "rgba(30,16,48,0.7)" }}>
          {khaDescription}
        </p>
        <p className="text-sm leading-relaxed max-w-2xl mb-8" style={{ color: "rgba(30,16,48,0.7)" }}>
          {khaDescriptionMore}
        </p>
        <ProjectStory slug="kha-device" accent={accent} accentText={accentText} className="max-w-3xl mb-10" />

        <a
          href="https://kha-device.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-mono px-5 py-2.5 rounded transition-opacity hover:opacity-70 group mb-14 w-fit"
          style={{ color: accentText, backgroundColor: `${accent}25`, border: `1px solid ${accent}60` }}
        >
          View Project
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>

        {/* Gallery — mismo orden que la página del Koenigsegg */}
        <div className="mb-14 space-y-4">
          {/* Banner principal — las dos pantallas con KHA-DEVICE 01 */}
          <div className="-mx-6 md:-mx-10 lg:-mx-30 overflow-hidden">
            <Image
              src="/kha-device/kha-device-banner-capturas.jpg"
              alt="KHA-DEVICE 01 banner with the landing and the analysis app"
              width={3840}
              height={2160}
              sizes="100vw"
              className="w-full h-auto"
              priority
            />
          </div>

          {/* Análisis y resumen, uno debajo de otro */}
          {[
            ["/kha-device/kha-device-analysis.jpg", "KHA-DEVICE 01 analysis software"],
            ["/kha-device/kha-device-summary.jpg", "KHA-DEVICE 01 two readings, one summary"],
          ].map(([src, alt]) => (
            <div key={src} className="overflow-hidden rounded-lg border border-black/10">
              <Image src={src} alt={alt} width={1372} height={868} sizes="(max-width: 1024px) 100vw, 1024px" className="w-full h-auto" />
            </div>
          ))}

          {/* Video de presentación: solo aquí, dentro del proyecto */}
          <div className="relative overflow-hidden rounded-lg border border-black/10" style={{ aspectRatio: "16/9", background: "#070b17" }}>
            <video autoPlay muted loop playsInline poster="/kha-device/kha-device-hero.jpg" className="absolute inset-0 w-full h-full object-cover">
              <source src="/kha-device/kha-device-video.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Banner del título en ASCII sobre la Luna */}
          <div className="overflow-hidden rounded-lg border border-black/10">
            <Image src="/kha-device/kha-device-banner-titulo.jpg" alt="KHA-DEVICE 01 title in ASCII over the Moon and Saturn V" width={3840} height={2160} sizes="100vw" className="w-full h-auto" />
          </div>

          {/* Sistema solar */}
          <div className="overflow-hidden rounded-lg border border-black/10">
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/kha-device/kha-device-sistema-solar.jpg"
              aria-label="KHA-DEVICE 01 solar system banner"
              className="block w-full h-auto"
              style={{ aspectRatio: "5/6", background: "#070b17" }}
            >
              <source src="/kha-device/kha-device-sistema-solar.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Poster */}
          <div className="overflow-hidden rounded-lg border border-black/10">
            <Image src="/kha-device/kha-device-poster.jpg" alt="KHA-DEVICE 01 poster" width={3352} height={5079} sizes="(max-width: 1024px) 100vw, 1024px" className="w-full h-auto" />
          </div>
        </div>

        {/* Technical grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 max-w-4xl">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest mb-5" style={{ color: "rgba(30,16,48,0.55)" }}>
              What was built
            </p>
            <ul className="space-y-3.5">
              {features.map((f) => (
                <li key={f} className="flex gap-3 text-sm leading-relaxed" style={{ color: "rgba(30,16,48,0.85)" }}>
                  <span className="shrink-0 w-1 h-1 rounded-full mt-[7px]" style={{ backgroundColor: accentText }} />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest mb-5" style={{ color: "rgba(30,16,48,0.55)" }}>
              What I learned
            </p>
            <ul className="space-y-5">
              {learned.map((l) => {
                const dash = l.indexOf(" — ");
                const title = dash !== -1 ? l.slice(0, dash) : l;
                const body = dash !== -1 ? l.slice(dash + 3) : "";
                return (
                  <li key={title}>
                    <span className="font-mono text-[11px] block mb-1" style={{ color: accentText }}>
                      {title}
                    </span>
                    {body && (
                      <span className="text-sm leading-relaxed" style={{ color: "rgba(30,16,48,0.75)" }}>{body}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Stack */}
        <div className="mt-12 max-w-4xl">
          <p className="text-[10px] font-mono uppercase tracking-widest mb-3" style={{ color: "rgba(30,16,48,0.55)" }}>
            Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => {
              const slug = TECH_SLUG[t];
              return (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono rounded"
                  style={{ color: accentText, backgroundColor: `${accent}20`, border: `1px solid ${accent}50` }}
                >
                  {slug && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`https://cdn.simpleicons.org/${slug}`}
                      alt=""
                      width={12}
                      height={12}
                      style={{ filter: "brightness(0)", opacity: 0.5 }}
                    />
                  )}
                  {t}
                </span>
              );
            })}
          </div>
        </div>
      </main>

      <Footer accent={accent} light hints={[]} />
    </div>
  );
}
