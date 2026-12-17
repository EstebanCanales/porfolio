import Image from "next/image";
import BannerVideo from "@/components/work/banner-video";
import TransitionLink from "@/components/transition-link";
import { ArrowUpRight } from "lucide-react";
import type { Showcase } from "@/lib/showcase";
import { ProjectStory } from "@/components/work/project-story";

// Panel del inicio para los proyectos de lib/showcase.ts: banner del título arriba,
// descripción, imágenes una debajo de otra y lo que se construyó. El banner grande es un video en loop.
export default function ShowcasePanel({ p }: { p: Showcase }) {
  const { accent, accentText } = p;
  return (
    <div
      className="h-full overflow-y-auto rounded-lg"
      style={{ width: "100%", border: `1px solid ${accent}60`, background: "rgba(250,247,255,0.95)", backdropFilter: "blur(10px)" }}
    >
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16/9", background: p.heroBg }}>
        <BannerVideo src={p.bannerVideo} poster={p.bannerPoster ?? p.titleBanner.src} label={p.titleBanner.alt} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
        <span
          className="absolute top-3 right-3 text-[10px] font-mono px-2 py-0.5 rounded"
          style={{ color: "#fff", backgroundColor: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.2)" }}
        >
          {p.year}
        </span>
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-5">
          <p className="text-[10px] font-mono uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.75)" }}>
            {p.role}
          </p>
          <div className="flex items-end justify-end gap-2">
            <TransitionLink
              href={`/${p.slug}`}
              className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded transition-opacity hover:opacity-70"
              style={{ color: "#fff", backgroundColor: "rgba(0,0,0,0.35)", border: `1px solid ${accent}` }}
            >
              Detail
            </TransitionLink>
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded transition-opacity hover:opacity-70 group"
              style={{ color: "#fff", backgroundColor: "rgba(0,0,0,0.35)", border: `1px solid ${accent}` }}
            >
              {p.linkLabel}
              <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      <div className="px-6 py-5" style={{ borderBottom: `1px solid ${accent}40` }}>
        <p className="text-sm leading-relaxed" style={{ color: "rgba(30,16,48,0.7)" }}>{p.description}</p>
        <p className="text-sm leading-relaxed mt-3" style={{ color: "rgba(30,16,48,0.7)" }}>{p.descriptionMore}</p>
        <ProjectStory slug={p.slug} accent={accent} accentText={accentText} className="mt-5" />
      </div>

      <div className="flex flex-col gap-px" style={{ borderBottom: `1px solid ${accent}40` }}>
        {p.gallery.map((g) => (
          <Image key={g.src} src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(max-width: 768px) 100vw, 50vw" className="w-full h-auto" />
        ))}
      </div>

      <div className="px-6 py-6 flex flex-col gap-6">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest mb-3" style={{ color: "rgba(30,16,48,0.45)" }}>What was built</p>
          <ul className="space-y-2">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-xs leading-relaxed" style={{ color: "rgba(30,16,48,0.8)" }}>
                <span className="shrink-0 w-1 h-1 rounded-full mt-[5px]" style={{ backgroundColor: accentText }} />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <Learned p={p} small />
        <Stack p={p} small />
      </div>
    </div>
  );
}

export function Learned({ p, small }: { p: Showcase; small?: boolean }) {
  return (
    <div>
      <p className={`text-[10px] font-mono uppercase tracking-widest ${small ? "mb-3" : "mb-5"}`} style={{ color: "rgba(30,16,48,0.5)" }}>
        What I learned
      </p>
      <ul className={small ? "space-y-3" : "space-y-5"}>
        {p.learned.map((l) => {
          const dash = l.indexOf(" — ");
          const title = dash !== -1 ? l.slice(0, dash) : l;
          const body = dash !== -1 ? l.slice(dash + 3) : "";
          return (
            <li key={title}>
              <span className={`font-mono block ${small ? "text-[10px] mb-0.5" : "text-[11px] mb-1"}`} style={{ color: p.accentText }}>{title}</span>
              {body && <span className={`${small ? "text-xs" : "text-sm"} leading-relaxed`} style={{ color: "rgba(30,16,48,0.75)" }}>{body}</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Stack({ p, small }: { p: Showcase; small?: boolean }) {
  return (
    <div>
      <p className="text-[10px] font-mono uppercase tracking-widest mb-3" style={{ color: "rgba(30,16,48,0.5)" }}>Stack</p>
      <div className={`flex flex-wrap ${small ? "gap-1.5" : "gap-2"}`}>
        {p.tech.map((t) => {
          const slug = p.techSlug[t];
          return (
            <span
              key={t}
              className={`inline-flex items-center gap-1.5 font-mono rounded ${small ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"}`}
              style={{ color: p.accentText, backgroundColor: `${p.accent}22`, border: `1px solid ${p.accent}60` }}
            >
              {slug && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`https://cdn.simpleicons.org/${slug}`} alt="" width={small ? 10 : 12} height={small ? 10 : 12} style={{ filter: "brightness(0)", opacity: 0.5 }} />
              )}
              {t}
            </span>
          );
        })}
      </div>
    </div>
  );
}
