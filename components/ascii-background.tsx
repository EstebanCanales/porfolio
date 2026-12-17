"use client";

import { useEffect, useRef } from "react";

// Fondo de caracteres ASCII que cambia según el proyecto abierto. Cada proyecto
// tiene su propio dibujo y color; al cambiar, uno se funde en el otro. Todos se
// iluminan cerca del mouse y lanzan ondas cuando alguien pulsa "b".
//   topo   → curvas de nivel (fondo general)
//   rain   → lluvia de datos en columnas (Qxenith)
//   speed  → líneas de velocidad horizontales (Koenigsegg)
//   stars  → estrellas con órbitas y planetas (KHA-DEVICE)
//   field  → surcos de cultivo que se mecen con el viento (Agrótico Smart)
//   graph  → constelación de nodos unidos, con pulsos que viajan (Estela)

export type AsciiVariant = "topo" | "rain" | "speed" | "stars" | "field" | "graph";

type Ripple = { x: number; y: number; t0: number };
type Look = { variant: AsciiVariant; rgb: [number, number, number] };

interface AsciiBackgroundProps {
  color?: string; // color de los caracteres (hex)
  variant?: AsciiVariant;
  cell?: number; // tamaño de la letra en px
  rippleTriggerRef?: React.MutableRefObject<((positions: { nx: number; ny: number }[]) => void) | null>;
}

const GLYPHS: Record<AsciiVariant, string> = {
  topo: " .·:-=+*#%",
  rain: " .:01+=*#%",
  speed: " ·-=≡≡≡",
  stars: " ·.:*@",
  field: " .,:;|",
  graph: " ·.-o@",
};
const RAIN_SET = "01<>/\\{}[]=+*#$";
const FADE = 0.7; // segundos del fundido entre proyectos

function hash(x: number, y: number, z = 0) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// intensidad 0..1 de cada dibujo en la celda (i, j)
function field(v: AsciiVariant, i: number, j: number, x: number, y: number, t: number, W: number, H: number, cols: number, rows: number) {
  if (v === "topo") {
    const u = x * 0.0042 + y * 0.0021, w = y * 0.0042 - x * 0.0021;
    const f = 0.5 + 0.25 * Math.sin(u * 1.8 + Math.sin(w * 1.3 + t * 0.18) * 1.6 + t * 0.1) + 0.25 * Math.sin(w * 1.6 - t * 0.12 + Math.sin(u * 1.1 - t * 0.07) * 1.3);
    const band = Math.abs(((f * 4) % 1) - 0.5) * 2;
    return Math.max(0, 1 - band * 2.4) * 0.8;
  }
  if (v === "rain") {
    if (hash(i, 7.3) < 0.35) return 0; // columnas vacías para que respire
    const speed = 4 + hash(i, 1.7) * 9; // filas por segundo
    const len = 8 + hash(i, 3.1) * 16;
    const span = rows + len + 10;
    const head = (t * speed + hash(i, 5.9) * span) % span;
    const d = head - j; // filas por detrás de la cabeza
    if (d < 0 || d > len) return 0;
    return d < 1 ? 1 : 0.85 * (1 - d / len);
  }
  if (v === "speed") {
    if (hash(j, 2.2) < 0.45) return 0; // solo algunas filas llevan líneas
    const speed = 0.35 + hash(j, 4.4) * 0.9; // anchos de pantalla por segundo
    const len = 6 + hash(j, 6.6) * 26;
    const span = cols + len + 20;
    const head = (t * speed * cols + hash(j, 8.8) * span) % span;
    const d = head - i;
    if (d < 0 || d > len) return 0;
    return 0.75 * (1 - d / len) + 0.3;
  }
  // stars: estrellas que titilan + órbitas con planetas, centradas a la derecha
  let s = 0;
  const h = hash(i, j, 3.3);
  if (h > 0.978) s = 0.45 + 0.45 * (0.5 + 0.5 * Math.sin(t * (1 + h * 3) + h * 50));
  const cx = W * 0.64, cy = H * 0.52;
  const dx = (x - cx) / 1, dy = (y - cy) / 0.42; // elipses inclinadas
  const dist = Math.hypot(dx, dy);
  const ORBITS = [110, 190, 280, 380, 500];
  for (let k = 0; k < ORBITS.length; k++) {
    const r = ORBITS[k];
    const dd = Math.abs(dist - r);
    if (dd < 14) s = Math.max(s, 0.62 * (1 - dd / 20));
    const ang = t * (0.5 / (k + 1)) + k * 1.9;
    const px = cx + Math.cos(ang) * r, py = cy + Math.sin(ang) * r * 0.42;
    const pd = Math.hypot(x - px, y - py);
    if (pd < 22) s = Math.max(s, 1.1 - pd / 22);
  }
  const sd = Math.hypot(x - cx, y - cy);
  if (sd < 44) s = Math.max(s, 1.1 - sd / 44); // el sol
  return s;
}

// dibujos que eligen su propio carácter: devuelven [intensidad, carácter]
function shaped(v: AsciiVariant, i: number, j: number, x: number, y: number, t: number, W: number, H: number): [number, string] | null {
  if (v === "field") {
    // filas de plantas en la mitad de abajo; más juntas y claras hacia el frente
    const top = H * 0.3;
    if (y < top) return null;
    const depth = (y - top) / (H - top); // 0 lejos, 1 cerca
    const gap = depth < 0.35 ? 3 : 2;
    if (j % gap !== 0) return null;
    if (hash(i, j, 1.3) < 0.18) return null; // huecos entre plantas
    const wind = Math.sin(x * 0.009 - t * 1.3 + j * 0.18) + 0.5 * Math.sin(x * 0.021 + t * 0.7);
    const gust = 0.5 + 0.5 * Math.sin(x * 0.004 - t * 0.9 + y * 0.002);
    const g = wind > 0.55 ? "/" : wind < -0.55 ? "\\" : hash(i, j, 2.1) > 0.9 ? "ψ" : "|";
    return [0.22 + depth * 0.5 + gust * 0.25, g];
  }
  // graph: nodos en una red irregular unidos por líneas, con pulsos que las recorren
  const SX = 120, SY = 90;
  const node = (a: number, b: number): [number, number] | null => {
    if (hash(a, b, 4.4) < 0.42) return null;
    return [a * SX + (hash(a, b, 5.5) - 0.5) * SX * 0.7, b * SY + (hash(a, b, 6.6) - 0.5) * SY * 0.7];
  };
  const a0 = Math.floor(x / SX), b0 = Math.floor(y / SY);
  let best: [number, string] | null = null;
  for (let a = a0 - 1; a <= a0 + 1; a++)
    for (let b = b0 - 1; b <= b0 + 1; b++) {
      const p = node(a, b);
      if (!p) continue;
      const dn = Math.hypot(x - p[0], y - p[1]);
      if (dn < 5) return [1, hash(a, b, 7.7) > 0.7 ? "@" : "o"];
      for (const [da, db] of [[1, 0], [0, 1], [1, 1]] as const) {
        if (hash(a * 3 + da, b * 3 + db, 8.8) < 0.45) continue;
        const q = node(a + da, b + db);
        if (!q) continue;
        const ex = q[0] - p[0], ey = q[1] - p[1], L2 = ex * ex + ey * ey;
        const u = Math.max(0, Math.min(1, ((x - p[0]) * ex + (y - p[1]) * ey) / L2));
        const d = Math.hypot(x - p[0] - u * ex, y - p[1] - u * ey);
        if (d > 6) continue;
        const pulse = (t * 0.25 + hash(a, b + db, 9.9)) % 1;
        const hot = Math.abs(u - pulse) < 0.05;
        const val = hot ? 0.95 : 0.4;
        if (!best || val > best[0]) best = [val, hot ? "*" : Math.abs(ey) < Math.abs(ex) * 0.4 ? "-" : Math.abs(ex) < Math.abs(ey) * 0.4 ? "|" : "."];
      }
    }
  return best;
}

export default function AsciiBackground({ color = "#6d28d9", variant = "topo", cell = 12, rippleTriggerRef }: AsciiBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lookRef = useRef<{ cur: Look; prev: Look | null; t0: number }>({ cur: { variant, rgb: hexToRgb(color) }, prev: null, t0: 0 });
  const redrawRef = useRef<(() => void) | null>(null);

  // al cambiar de proyecto, el dibujo anterior se funde con el nuevo
  useEffect(() => {
    const L = lookRef.current;
    const next: Look = { variant, rgb: hexToRgb(color) };
    if (L.cur.variant === next.variant && L.cur.rgb.join() === next.rgb.join()) return;
    L.prev = L.cur;
    L.cur = next;
    L.t0 = performance.now() / 1000;
    redrawRef.current?.();
  }, [variant, color]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, cols = 0, rows = 0, cw = 0, ch = 0;
    const mouse = { x: -9999, y: -9999, a: 0 };
    const ripples: Ripple[] = [];
    const family = getComputedStyle(document.body).fontFamily || "ui-monospace, monospace";
    const font = () => `500 ${cell}px ${family}`;
    let raf = 0;
    let last = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = font();
      ctx.textBaseline = "top";
      cw = ctx.measureText("M").width;
      ch = Math.round(cell * 1.25);
      cols = Math.ceil(W / cw);
      rows = Math.ceil(H / ch);
    };

    const layer = (look: Look, alpha: number, t: number, live: Ripple[]) => {
      const [r, g, b] = look.rgb;
      const ramp = GLYPHS[look.variant];
      const R = 150; // radio del brillo del mouse
      for (let j = 0; j < rows; j++) {
        const y = j * ch;
        const edge = Math.min(1, Math.min(y, H - y) / (H * 0.18) + 0.25); // desvanece arriba y abajo
        for (let i = 0; i < cols; i++) {
          const x = i * cw;
          let shapedGlyph = "";
          let v = 0;
          if (look.variant === "field" || look.variant === "graph") {
            const sg = shaped(look.variant, i, j, x, y, t, W, H);
            if (sg) { v = sg[0]; shapedGlyph = sg[1]; }
          } else {
            v = field(look.variant, i, j, x, y, t, W, H, cols, rows);
          }
          const dx = x - mouse.x, dy = y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R) v += (1 - Math.sqrt(d2) / R) * 0.55 * mouse.a;
          for (const rp of live) {
            const age = t - rp.t0;
            const dd = Math.abs(Math.hypot(x - rp.x, y - rp.y) - age * 520);
            if (dd < 40) v += (1 - dd / 40) * 0.7 * (1 - age / 2.4);
          }
          v *= edge;
          if (v < 0.08) continue;
          const k = Math.min(ramp.length - 1, Math.max(1, Math.round(v * (ramp.length - 1))));
          let glyph = ramp[k];
          if (look.variant === "rain" && k > 1) glyph = RAIN_SET[Math.floor(hash(i, j, Math.floor(t * 6)) * RAIN_SET.length)];
          if (shapedGlyph) glyph = shapedGlyph;
          ctx.fillStyle = `rgba(${r},${g},${b},${(Math.min(0.55, 0.07 + v * 0.36) * alpha).toFixed(3)})`;
          ctx.fillText(glyph, x, y);
        }
      }
    };

    const draw = (now: number) => {
      const t = now / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.font = font();
      ctx.textBaseline = "top";
      mouse.a += ((mouse.x > -999 ? 1 : 0) - mouse.a) * 0.08;
      const live = ripples.filter((rp) => t - rp.t0 < 2.4);
      ripples.length = 0;
      ripples.push(...live);
      const L = lookRef.current;
      const m = reduce || !L.prev ? 1 : Math.min(1, (t - L.t0) / FADE);
      if (L.prev && m < 1) layer(L.prev, 1 - m, t, live);
      else L.prev = null;
      layer(L.cur, m, t, live);
    };
    redrawRef.current = () => {
      if (reduce) draw(performance.now());
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 40) return; // ~25 fps alcanza para un fondo
      last = now;
      draw(now);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      if (reduce) draw(performance.now());
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onVis = () => {
      visible = document.visibilityState === "visible";
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);

    if (rippleTriggerRef) {
      rippleTriggerRef.current = (positions) => {
        const t = performance.now() / 1000;
        for (const p of positions) ripples.push({ x: p.nx * W, y: p.ny * H, t0: t });
      };
    }

    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      redrawRef.current = null;
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      if (rippleTriggerRef) rippleTriggerRef.current = null;
    };
  }, [cell, rippleTriggerRef]);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 w-full h-full pointer-events-none" />;
}
