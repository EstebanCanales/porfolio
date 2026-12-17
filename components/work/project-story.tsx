import { stories } from "@/lib/stories";

// Descripción ampliada: bloques cortos con su etiqueta (el problema, qué se hizo, cómo funciona, lo difícil).
export function ProjectStory({
  slug,
  accentText,
  accent,
  className = "",
}: {
  slug: string;
  accentText: string;
  accent: string;
  className?: string;
}) {
  const blocks = stories[slug];
  if (!blocks) return null;
  return (
    <dl className={`grid gap-4 sm:grid-cols-2 ${className}`}>
      {blocks.map((b) => (
        <div key={b.label} className="pl-3" style={{ borderLeft: `2px solid ${accent}70` }}>
          <dt className="font-mono text-[10px] uppercase tracking-widest mb-1" style={{ color: accentText }}>
            {b.label}
          </dt>
          <dd className="text-xs leading-relaxed" style={{ color: "rgba(30,16,48,0.72)" }}>
            {b.text}
          </dd>
        </div>
      ))}
    </dl>
  );
}
