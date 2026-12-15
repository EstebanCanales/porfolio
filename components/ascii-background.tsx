"use client";

import { useEffect, useRef } from "react";

// Fondo de caracteres ASCII en morado, en la misma línea que los landings de
// kha-device y Tacto: un campo de ruido que se mueve despacio, se ilumina cerca
// del mouse y lanza ondas cuando alguien pulsa "b".

type Ripple = { x: number; y: number; t0: number };

interface AsciiBackgroundProps {
  color?: string; // color de los caracteres (hex)
  cell?: number; // tamaño de la letra en px
  rippleTriggerRef?: React.MutableRefObject<((positions: { nx: number; ny: number }[]) => void) | null>;
}

const RAMP = " .·:-=+*#%";


// ruido de valor 3D barato: suficiente para un campo que fluye
function hash(x: number, y: number, z: number) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}
function smooth(t: number) {
  return t * t * (3 - 2 * t);
}
function noise(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = smooth(x - xi), yf = smooth(y - yi), zf = smooth(z - zi);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const c = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz);
  return lerp(
    lerp(lerp(c(0, 0, 0), c(1, 0, 0), xf), lerp(c(0, 1, 0), c(1, 1, 0), xf), yf),
    lerp(lerp(c(0, 0, 1), c(1, 0, 1), xf), lerp(c(0, 1, 1), c(1, 1, 1), xf), yf),
    zf,
  );
}

function hexToRgb(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export default function AsciiBackground({ color = "#6d28d9", cell = 12, rippleTriggerRef }: AsciiBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const [r, g, b] = hexToRgb(color);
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

    const draw = (now: number) => {
      const t = now / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.font = font();
      ctx.textBaseline = "top";
      mouse.a += ((mouse.x > -999 ? 1 : 0) - mouse.a) * 0.08;
      const live = ripples.filter((rp) => t - rp.t0 < 2.4);
      ripples.length = 0;
      ripples.push(...live);
      const R = 150; // radio del brillo del mouse

      for (let j = 0; j < rows; j++) {
        const y = j * ch;
        const edge = Math.min(1, Math.min(y, H - y) / (H * 0.18) + 0.25); // desvanece arriba y abajo
        for (let i = 0; i < cols; i++) {
          const x = i * cw;
          // curvas de nivel que fluyen, como un mapa topográfico hecho de caracteres
          const u = x * 0.0042 + y * 0.0021, w = y * 0.0042 - x * 0.0021; // ejes girados: sin cuadrícula visible
          const f = 0.5 + 0.25 * Math.sin(u * 1.8 + Math.sin(w * 1.3 + t * 0.18) * 1.6 + t * 0.1) + 0.25 * Math.sin(w * 1.6 - t * 0.12 + Math.sin(u * 1.1 - t * 0.07) * 1.3); // ondas deformadas: curvas suaves
          const band = Math.abs(((f * 4) % 1) - 0.5) * 2; // 0 en la línea, 1 entre líneas
          let v = Math.max(0, 1 - band * 2.4) * 0.8;
          const dx = x - mouse.x, dy = y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R) v += (1 - Math.sqrt(d2) / R) * 0.55 * mouse.a;
          for (const rp of live) {
            const age = t - rp.t0;
            const rad = age * 520;
            const dd = Math.abs(Math.hypot(x - rp.x, y - rp.y) - rad);
            if (dd < 40) v += (1 - dd / 40) * 0.7 * (1 - age / 2.4);
          }
          v *= edge;
          if (v < 0.08) continue;
          const k = Math.min(RAMP.length - 1, Math.max(1, Math.round(v * (RAMP.length - 1))));
          ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(0.5, 0.06 + v * 0.32).toFixed(3)})`;
          ctx.fillText(RAMP[k], x, y);
        }
      }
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
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      if (rippleTriggerRef) rippleTriggerRef.current = null;
    };
  }, [color, cell, rippleTriggerRef]);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 w-full h-full pointer-events-none" />;
}
