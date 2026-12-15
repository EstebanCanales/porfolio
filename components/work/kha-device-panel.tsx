import Image from "next/image";
import TransitionLink from "@/components/transition-link";
import { ArrowUpRight } from "lucide-react";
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

export default function KhaDevicePanel() {
  return (
    <div
      className="h-full overflow-y-auto rounded-lg"
      style={{
        width: "100%",
        border: `1px solid ${accent}60`,
        background: "rgba(250,247,255,0.95)",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* 1. Hero — video con info superpuesta */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16/9", background: "#070b17" }}>
        <video
          autoPlay
          muted
          playsInline
          poster="/kha-device/kha-device-hero.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/kha-device/kha-device-video.mp4" type="video/mp4" />
        </video>

        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(7,11,23,0.1) 0%, transparent 30%, rgba(7,11,23,0.75) 100%)" }}
        />

        <span
          className="absolute top-3 right-3 text-[10px] font-mono px-2 py-0.5 rounded"
          style={{ color: "#fff", backgroundColor: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.2)" }}
        >
          2026
        </span>

        <div className="absolute bottom-0 left-0 right-0 px-6 pb-5">
          <p className="text-[10px] font-mono uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
            Design Engineer & Frontend Developer
          </p>
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-mono font-light tracking-tight mb-0.5" style={{ color: "#fff" }}>
                KHA-DEVICE <span style={{ color: accent }}>01</span>
              </h2>
              <p className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.5)" }}>
                Wearable Telemetry Landing
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <TransitionLink
                href="/kha-device"
                className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded transition-opacity hover:opacity-70"
                style={{ color: "#fff", backgroundColor: "rgba(255,255,255,0.12)", border: `1px solid ${accent}` }}
              >
                Detail
              </TransitionLink>
              <a
                href="https://kha-device.up.railway.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded transition-opacity hover:opacity-70 group"
                style={{ color: "#fff", backgroundColor: "rgba(255,255,255,0.12)", border: `1px solid ${accent}` }}
              >
                Live
                <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Descripción */}
      <div className="px-6 py-5" style={{ borderBottom: `1px solid ${accent}40` }}>
        <p className="text-sm leading-relaxed" style={{ color: "rgba(30,16,48,0.7)" }}>
          {khaDescription}
        </p>
        <p className="text-sm leading-relaxed mt-3" style={{ color: "rgba(30,16,48,0.7)" }}>
          {khaDescriptionMore}
        </p>
      </div>

      {/* 3. Banners — completos, sin recorte */}
      <div className="flex flex-col gap-px" style={{ borderBottom: `1px solid ${accent}40` }}>
        <Image src="/kha-device/kha-device-banner-capturas.jpg" alt="KHA-DEVICE 01 banner with the landing and the analysis app" width={3840} height={2160} sizes="100%" className="w-full h-auto" />
        <div className="flex">
          <Image src="/kha-device/kha-device-analysis.jpg" alt="KHA-DEVICE 01 analysis software" width={1372} height={868} sizes="50%" className="w-1/2 h-auto" />
          <Image src="/kha-device/kha-device-summary.jpg" alt="KHA-DEVICE 01 two readings, one summary" width={1372} height={868} sizes="50%" className="w-1/2 h-auto" />
        </div>
        <Image src="/kha-device/kha-device-banner-titulo.jpg" alt="KHA-DEVICE 01 title in ASCII over the Moon and Saturn V" width={3840} height={2160} sizes="100%" className="w-full h-auto" />
        <div className="flex items-start">
          <Image src="/kha-device/kha-device-poster.jpg" alt="KHA-DEVICE 01 poster" width={3352} height={5079} sizes="50%" className="w-1/2 h-auto" />
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/kha-device/kha-device-sistema-solar.jpg"
            aria-label="KHA-DEVICE 01 solar system banner"
            className="block w-1/2 h-auto"
            style={{ aspectRatio: "5/6", background: "#070b17" }}
          >
            <source src="/kha-device/kha-device-sistema-solar.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* 4. Features / Stack */}
      <div className="px-6 py-6 flex flex-col gap-6">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest mb-3" style={{ color: "rgba(30,16,48,0.45)" }}>
            What was built
          </p>
          <ul className="space-y-2">
            {features.map((f) => (
              <li key={f} className="flex gap-2.5 text-xs leading-relaxed" style={{ color: "rgba(30,16,48,0.8)" }}>
                <span className="shrink-0 w-1 h-1 rounded-full mt-[5px]" style={{ backgroundColor: accentText }} />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest mb-3" style={{ color: "rgba(30,16,48,0.45)" }}>
            What I learned
          </p>
          <ul className="space-y-3">
            {learned.map((l) => {
              const dash = l.indexOf(" — ");
              const title = dash !== -1 ? l.slice(0, dash) : l;
              const body = dash !== -1 ? l.slice(dash + 3) : "";
              return (
                <li key={title}>
                  <span className="font-mono text-[10px] block mb-0.5" style={{ color: accentText }}>
                    {title}
                  </span>
                  {body && (
                    <span className="text-xs leading-relaxed" style={{ color: "rgba(30,16,48,0.75)" }}>{body}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest mb-3" style={{ color: "rgba(30,16,48,0.45)" }}>
            Stack
          </p>
          <div className="flex flex-wrap gap-1.5">
            {tech.map((t) => {
              const slug = TECH_SLUG[t];
              return (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono rounded"
                  style={{ color: accentText, backgroundColor: `${accent}25`, border: `1px solid ${accent}70` }}
                >
                  {slug && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`https://cdn.simpleicons.org/${slug}`} alt="" width={10} height={10} style={{ filter: "brightness(0)", opacity: 0.5 }} />
                  )}
                  {t}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
