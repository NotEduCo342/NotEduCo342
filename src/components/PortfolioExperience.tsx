"use client";

import { useCallback, useEffect, useRef } from "react";
import { WEXUN_MEMBERS } from "@/data/portfolio";
import { DisciplinesAtlas } from "./DisciplinesAtlas";
import { EclipseOverlay } from "./EclipseOverlay";
import { HeroEngraving } from "./HeroEngraving";
import { PhilosophySection } from "./PhilosophySection";
import { PortfolioFooter } from "./PortfolioFooter";
import { StudioConstellation } from "./StudioConstellation";

interface DustParticle {
  star: number;
  x: number;
  y: number;
  angle: number;
  radius: number;
  lag: number;
  size: number;
}

const TAU = 2 * Math.PI;
const DATE_KEY = "342:last-tehran-day";
const STAR_POINTS = WEXUN_MEMBERS.map((member) => [member.nx, member.ny] as const);

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const put = (element: HTMLElement | null, prop: string, value: number) => {
  if (!element) return;
  const next = value.toFixed(3);
  if (element.style.getPropertyValue(prop) !== next) {
    element.style.setProperty(prop, next);
  }
};

export function PortfolioExperience() {
  const headerRef = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLImageElement>(null);
  const beneathRef = useRef<HTMLElement>(null);
  const atlasRef = useRef<HTMLElement>(null);
  const studioRef = useRef<HTMLElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  const eclipseStateRef = useRef<{
    glyph: HTMLCanvasElement | null;
    dust: DustParticle[] | null;
    frame: number;
    active: boolean;
    lastDay: string | null;
  }>({
    glyph: null,
    dust: null,
    frame: 0,
    active: false,
    lastDay: null,
  });

  const stopEclipse = useCallback(() => {
    const state = eclipseStateRef.current;
    if (!state.active) return;
    cancelAnimationFrame(state.frame);
    state.active = false;
    const scene = sceneRef.current;
    const veil = veilRef.current;
    const canvas = canvasRef.current;
    if (scene) {
      scene.hidden = true;
      scene.style.opacity = "0";
    }
    if (veil) {
      veil.hidden = true;
      veil.style.opacity = "0";
    }
    if (canvas) {
      canvas.width = 1;
      canvas.height = 1;
    }
  }, []);

  const playEclipse = useCallback(async () => {
    const state = eclipseStateRef.current;
    const scene = sceneRef.current;
    const veil = veilRef.current;
    const canvas = canvasRef.current;
    const mark = markRef.current;

    if (state.active || document.hidden || !scene || !veil || !canvas || !mark) {
      return;
    }
    state.active = true;

    try {
      if (!mark.naturalWidth) await mark.decode();
      if (!state.active) return;

      if (!state.glyph) {
        const image = document.createElement("canvas");
        image.width = 580;
        image.height = 766;
        const g = image.getContext("2d", { willReadFrequently: true });
        if (!g) throw new Error("2D context unavailable");

        g.drawImage(mark, 542, 0, 580, 766, 0, 0, 580, 766);
        g.clearRect(0, 0, 62, 359);
        g.clearRect(505, 500, 75, 266);
        const pixels = g.getImageData(0, 0, 580, 766).data;
        const choices: number[] = [];
        for (let i = 0; i < pixels.length; i += 8) {
          if (pixels[i] > 70) choices.push(i / 4);
        }
        if (!choices.length) throw new Error("Empty engraving");

        // Keep the outside portions more sparsely populated than the spine.
        let seed = 342;
        const random = () => {
          seed = (seed * 16807) % 2147483647;
          return seed / 2147483647;
        };
        state.dust = Array.from({ length: 2052 }, (_, i) => {
          const index = choices[Math.floor(random() * choices.length)];
          return {
            star: i % 6,
            x: index % 580,
            y: Math.floor(index / 580),
            angle: random() * TAU,
            radius: 0.08 + random() * 0.66,
            lag: random() * 0.95,
            size: 0.45 + 1.6 * random(),
          };
        });
        state.glyph = image;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx || !state.glyph || !state.dust) {
        stopEclipse();
        return;
      }

      const glyph = state.glyph;
      const dust = state.dust;
      const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scene.hidden = false;
      veil.hidden = false;

      const start = performance.now();
      let width = 0;
      let height = 0;

      const draw = (now: number) => {
        if (!state.active) return;
        const t = (now - start) / 1000;
        if (t >= (quiet ? 4.5 : 12.5)) {
          stopEclipse();
          return;
        }
        if (width !== window.innerWidth || height !== window.innerHeight) {
          width = window.innerWidth;
          height = window.innerHeight;
          const d = Math.min(
            window.devicePixelRatio || 1,
            2,
            2400 / Math.max(width, height),
          );
          canvas.width = Math.round(width * d);
          canvas.height = Math.round(height * d);
          ctx.setTransform(d, 0, 0, d, 0, 0);
        }
        const scale = Math.min((width * 0.86) / 580, (height * 0.78) / 766);
        const ox = (width - 580 * scale) / 2;
        const oy = (height - 766 * scale) / 2;
        ctx.clearRect(0, 0, width, height);
        ctx.globalAlpha = 1;

        if (quiet) {
          ctx.drawImage(glyph, ox, oy, 580 * scale, 766 * scale);
          scene.style.opacity = "1";
          veil.style.opacity = ".96";
        } else {
          scene.style.opacity = String(
            ease(t / 0.85) * (1 - ease((t - 9.75) / 1.45)),
          );
          veil.style.opacity = String(
            ease((t - 5.8) / 1.45) * (1 - ease((t - 11.2) / 1.3)),
          );
          const span = Math.min(width * 0.89, height * 1.22);
          const nodes = STAR_POINTS.map(
            ([x, y]) =>
              [width / 2 + (x - 0.5) * span, height / 2 + (y - 0.5) * span * 0.35] as const,
          );
          const shine = ease((t - 0.35) / 1.1) * (1 - ease((t - 1.6) / 1.65));
          if (shine > 0) {
            ctx.globalAlpha = shine;
            ctx.strokeStyle = "#888995";
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            nodes.forEach(([x, y], i) =>
              i ? ctx.lineTo(x, y) : ctx.moveTo(x, y),
            );
            ctx.stroke();
            ctx.fillStyle = "#fff";
            for (const [x, y] of nodes) {
              ctx.beginPath();
              ctx.moveTo(x, y - 17);
              ctx.quadraticCurveTo(x, y, x + 10, y);
              ctx.quadraticCurveTo(x, y, x, y + 17);
              ctx.quadraticCurveTo(x, y, x - 10, y);
              ctx.quadraticCurveTo(x, y, x, y - 17);
              ctx.fill();
            }
          }
          const solid = ease((t - 5.05) / 1.18) * (1 - ease((t - 8.3) / 1.12));
          if (solid > 0) {
            ctx.globalAlpha = solid;
            ctx.drawImage(glyph, ox, oy, 580 * scale, 766 * scale);
          }
          if (t > 1 && t < 10.8) {
            ctx.fillStyle = "#f0f0f4";
            for (const p of dust) {
              const launch = ease((t - 1 - p.lag) / 2.6);
              const gather = ease((t - 2.65 - p.lag) / 2.35);
              const burst = ease((t - 8.1 - p.lag) / 1.95);
              const alpha = launch * (1 - burst) * (1 - 0.98 * solid);
              if (alpha < 0.01) continue;
              const source = nodes[p.star];
              const theta = p.angle + launch * 2.7 + gather * 1.4 + burst * 1.6;
              const radius =
                span * p.radius * (launch * (1 - gather) + burst * 1.65);
              const x =
                mix(source[0], ox + scale * p.x, gather) +
                Math.cos(theta) * radius;
              const y =
                mix(source[1], oy + scale * p.y, gather) +
                Math.sin(theta) * radius * 0.83;
              ctx.globalAlpha = alpha * (0.48 + p.lag * 0.51);
              ctx.fillRect(x, y, p.size, p.size);
            }
          }
        }
        state.frame = requestAnimationFrame(draw);
      };

      state.frame = requestAnimationFrame(draw);
    } catch {
      stopEclipse();
    }
  }, [stopEclipse]);

  const handleTehran342 = useCallback(
    (day: string) => {
      const state = eclipseStateRef.current;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (reduce.matches || document.hidden) return;
      let storedDay = state.lastDay;
      try {
        storedDay = sessionStorage.getItem(DATE_KEY) ?? storedDay;
      } catch {}
      if (storedDay === day) {
        state.lastDay = storedDay;
        return;
      }
      state.lastDay = day;
      try {
        sessionStorage.setItem(DATE_KEY, day);
      } catch {}
      void playEclipse();
    },
    [playEclipse],
  );

  // Scroll-driven visual choreography (thread.js parity)
  useEffect(() => {
    const opening = headerRef.current;
    const lead = beneathRef.current;
    const atlas = atlasRef.current;
    const studio = studioRef.current;
    const signature = signatureRef.current;
    if (!opening || !lead || !atlas || !studio || !signature) return;

    const words = [
      ...lead.querySelectorAll<HTMLElement>(".surface h2 > span > span"),
    ];
    const plates = [...atlas.querySelectorAll<HTMLElement>(".still .print")];
    const articles = [...atlas.querySelectorAll<HTMLElement>("article")];
    const mobile = [...atlas.querySelectorAll<HTMLElement>("article .print")];
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stacked = window.matchMedia("(max-width:760px),(max-aspect-ratio:4/5)");

    let rafId = 0;
    let pending = false;

    function paint() {
      pending = false;
      const h = Math.max(1, window.innerHeight);
      const start = opening!.getBoundingClientRect();
      const statement = lead!.getBoundingClientRect();
      const rects = articles.map((el) => el.getBoundingClientRect());
      const teamY = studio!.getBoundingClientRect().top / h;
      const signY = signature!.getBoundingClientRect().top / h;
      const still = motion.matches;

      put(opening, "--ink", still ? 1 : 1 - ease(-start.top / h / 0.85));
      put(opening, "--glint", still ? 1 : 1 - ease(-start.top / h / 0.23));

      // The entire first line is legible when the section's anchor is reached.
      const progress =
        (0.58 * h - statement.top) / Math.max(1, statement.height * 0.65);
      words.forEach((word, index) => {
        const offset = index * 0.085 + (index >= 5 ? 0.09 : 0);
        put(
          word,
          "--word",
          still ? 1 : 0.065 + 0.935 * ease((progress - offset) / 0.16),
        );
      });
      put(lead, "--water", still ? 0.65 : 0.16 + 0.65 * ease(progress));

      const distances = rects.map((rect) =>
        Math.abs((rect.top + rect.height / 2 - h / 2) / Math.max(rect.height, 1)),
      );
      // Keep an illustration visible until the incoming one takes over.
      articles.forEach((article, index) => {
        const near = 1 - ease((distances[index] - 0.2) / 0.6);
        put(plates[index], "--light", near);
        const center =
          (rects[index].top + rects[index].height / 2 - h / 2) /
          Math.max(rects[index].height, 1);
        const arrive = ease((0.86 - center) / 0.65);
        // A settled print fades evenly when leaving. The next one seeps in.
        put(plates[index], "--wet", still ? 1 : arrive);
        const mobileReveal = ease((1.06 - rects[index].top / h) / 0.57);
        put(mobile[index], "--wet", still ? 1 : mobileReveal);
        put(mobile[index], "--mobileInk", still ? 1 : mobileReveal);
        put(
          article,
          "--read",
          still || stacked.matches ? 1 : 0.28 + 0.72 * near,
        );
      });

      put(studio, "--draw", still ? 0 : 1 - ease((0.87 - teamY) / 0.79));
      put(studio, "--reveal", still ? 1 : 0.12 + 0.88 * ease((1 - teamY) / 0.78));
      put(
        signature,
        "--reveal",
        still ? 1 : 0.15 + 0.85 * ease((1 - signY) / 0.72),
      );
    }

    function queue() {
      if (pending) return;
      pending = true;
      rafId = requestAnimationFrame(paint);
    }

    const events = ["resize", "scroll", "pageshow", "load"] as const;
    events.forEach((event) =>
      window.addEventListener(event, queue, { passive: true }),
    );
    motion.addEventListener?.("change", queue);
    stacked.addEventListener?.("change", queue);
    document.fonts?.ready.then(queue);
    paint();

    return () => {
      cancelAnimationFrame(rafId);
      events.forEach((event) => window.removeEventListener(event, queue));
      motion.removeEventListener?.("change", queue);
      stacked.removeEventListener?.("change", queue);
    };
  }, []);

  // Pointer reach, IntersectionObserver sleep gating, keyboard '342', and eclipse lifecycle (night.js parity)
  useEffect(() => {
    const header = headerRef.current;
    const studio = studioRef.current;
    if (!header || !studio) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const state = eclipseStateRef.current;

    // The hands reach in as the pointer approaches the centre, then relax.
    const reach = (event: PointerEvent) => {
      if (reduce.matches) return;
      const rect = header.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.46;
      const strength = 1 - ease(Math.hypot(x * 1.78, y * 1.9));
      header.style.setProperty("--pull", strength.toFixed(2));
    };
    const rest = () => header.style.setProperty("--pull", "0");

    header.addEventListener("pointermove", reach, { passive: true });
    header.addEventListener("pointerdown", reach, { passive: true });
    header.addEventListener("pointerleave", rest);
    header.addEventListener("pointercancel", rest);

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("asleep", !entry.isIntersecting);
        }
      });
      observer.observe(header);
      observer.observe(studio);
    }

    let typed = "";
    let lastKey = 0;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (state.active) {
        if (["Escape", "Tab", "Enter", " "].includes(event.key)) {
          stopEclipse();
        }
        return;
      }
      if (
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.repeat ||
        (event.target instanceof HTMLElement && event.target.isContentEditable)
      ) {
        return;
      }
      const now = performance.now();
      if (now - lastKey > 1600) typed = "";
      lastKey = now;
      typed = (typed + event.key).slice(-3);
      if (typed === "342") {
        typed = "";
        void playEclipse();
      }
    };

    const handleVisibility = () => {
      if (document.hidden) stopEclipse();
    };
    const handleReduceChange = () => {
      stopEclipse();
      rest();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("visibilitychange", handleVisibility);
    reduce.addEventListener?.("change", handleReduceChange);

    return () => {
      stopEclipse();
      header.removeEventListener("pointermove", reach);
      header.removeEventListener("pointerdown", reach);
      header.removeEventListener("pointerleave", rest);
      header.removeEventListener("pointercancel", rest);
      observer?.disconnect();
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("visibilitychange", handleVisibility);
      reduce.removeEventListener?.("change", handleReduceChange);
    };
  }, [playEclipse, stopEclipse]);

  return (
    <>
      <main>
        <HeroEngraving headerRef={headerRef} markRef={markRef} />
        <PhilosophySection sectionRef={beneathRef} />
        <DisciplinesAtlas sectionRef={atlasRef} />
        <StudioConstellation sectionRef={studioRef} />
        <PortfolioFooter
          signatureRef={signatureRef}
          onPlayEclipse={() => {
            void playEclipse();
          }}
          onTehran342={handleTehran342}
        />
      </main>
      <EclipseOverlay
        sceneRef={sceneRef}
        canvasRef={canvasRef}
        veilRef={veilRef}
        onStop={stopEclipse}
      />
    </>
  );
}
