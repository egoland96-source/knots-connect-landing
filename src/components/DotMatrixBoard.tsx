import { useEffect, useRef, useState } from "react";

type Scene = { title: string; tagline: string };

const scenes: Scene[] = [
  { title: "KNOT.S", tagline: "INDEPENDENT RESEARCH & NETWORK ARCHITECTURE" },
  { title: "MOWET", tagline: "THINK TO THINKING — UNKNOWN TO KNOWN" },
  { title: "BENDSWITCH", tagline: "ZERO-OVERHEAD OPEN CONNECTIVITY" },
];

const tickerText = "IN THE WORKS   ·   REASONING AI SYSTEMS   ·   ZERO-OVERHEAD NETWORK ROUTING   ·   INDEPENDENT RESEARCH LAB   ·   OPEN CONNECTIVITY ARCHITECTURE   ·   ";
const scrambleDuration = 560;
const resolveDuration = 1320;

function makeTextMask(width: number, height: number, scene: Scene) {
  const mask = document.createElement("canvas");
  mask.width = Math.max(1, Math.ceil(width));
  mask.height = Math.max(1, Math.ceil(height));
  const ctx = mask.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  const titleSize = Math.min(82, Math.max(36, width * 0.09));
  const taglineSize = Math.max(8, Math.min(14, (width - 40) / (scene.tagline.length * 0.64)));
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${titleSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  ctx.fillText(scene.title, width / 2, height * 0.45, width - 36);
  ctx.font = `600 ${taglineSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  ctx.letterSpacing = `${Math.min(1.4, taglineSize * 0.08)}px`;
  ctx.fillText(scene.tagline, width / 2, height * 0.60, width - 32);
  return ctx.getImageData(0, 0, mask.width, mask.height).data;
}

export default function DotMatrixBoard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeSceneRef = useRef(0);
  const transitionStartedRef = useRef<number | null>(null);
  const [activeScene, setActiveScene] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      const next = (activeSceneRef.current + 1) % scenes.length;
      activeSceneRef.current = next;
      transitionStartedRef.current = performance.now();
      setActiveScene(next);
    }, 10000);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const surface = canvas?.parentElement;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !surface || !context) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let spacing = 10;
    let points: Array<{ x: number; y: number; distance: number; maskIndex: number }> = [];
    let mask: Uint8ClampedArray | null = null;
    let digits: string[] = [];
    let lastDigitRefresh = 0;
    let frame = 0;
    let lastFrame = 0;
    let tickerMaskCanvas: HTMLCanvasElement | null = null;
    let tickerMaskContext: CanvasRenderingContext2D | null = null;
    let tickerMaskData: Uint8ClampedArray | null = null;
    let tickerWidth = 1;

    const rebuild = () => {
      const rect = surface.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.max(1, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      spacing = Math.max(8, Math.min(12, width / 48));

      const centerX = width / 2;
      const centerY = height * 0.47;
      const radius = Math.hypot(width / 2, height / 2);
      points = [];
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          const dx = x - centerX;
          const dy = y - centerY;
          points.push({
            x,
            y,
            distance: radius ? Math.hypot(dx, dy) / radius : 0,
            maskIndex: Math.floor(y) * Math.ceil(width) + Math.floor(x),
          });
        }
      }
      mask = makeTextMask(width, height, scenes[activeSceneRef.current]);
      digits = points.map(() => "0");
      tickerMaskCanvas = document.createElement("canvas");
      tickerMaskContext = tickerMaskCanvas.getContext("2d");
      if (tickerMaskContext) {
        tickerMaskContext.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
        tickerWidth = Math.ceil(tickerMaskContext.measureText(tickerText).width + 36);
        tickerMaskCanvas.width = tickerWidth;
        tickerMaskCanvas.height = 32;
        tickerMaskContext = tickerMaskCanvas.getContext("2d");
        if (tickerMaskContext) {
          tickerMaskContext.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
          tickerMaskContext.textBaseline = "middle";
          tickerMaskContext.fillStyle = "#fff";
          tickerMaskContext.fillText(tickerText, 8, 16);
          tickerMaskData = tickerMaskContext.getImageData(0, 0, tickerMaskCanvas.width, tickerMaskCanvas.height).data;
        }
      }
    };

    const isTextPixel = (data: Uint8ClampedArray | null, index: number) => Boolean(data && data[index * 4 + 3] > 90);

    const draw = (now: number) => {
      frame = window.requestAnimationFrame(draw);
      if (now - lastFrame < 30 || !width || !height) return;
      lastFrame = now;

      const elapsed = transitionStartedRef.current === null ? Number.POSITIVE_INFINITY : now - transitionStartedRef.current;
      const inStorm = !reducedMotion && elapsed < scrambleDuration;
      const inResolve = !reducedMotion && elapsed >= scrambleDuration && elapsed < scrambleDuration + resolveDuration;
      if (transitionStartedRef.current !== null && elapsed >= scrambleDuration + resolveDuration) {
        transitionStartedRef.current = null;
      }
      if (inStorm && now - lastDigitRefresh > 55) {
        digits = points.map(() => String(Math.floor(Math.random() * 10)));
        lastDigitRefresh = now;
      }

      const glow = context.createRadialGradient(width / 2, height * 0.43, 0, width / 2, height * 0.43, Math.max(width, height) * 0.72);
      glow.addColorStop(0, "#202020");
      glow.addColorStop(0.48, "#101010");
      glow.addColorStop(1, "#070707");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      const resolveProgress = inResolve ? Math.max(0, Math.min(1, (elapsed - scrambleDuration) / resolveDuration)) : 0;
      const revealRadius = Math.SQRT2 * (1 - resolveProgress);
      const tickerY = height - 42;
      const tickerOffset = reducedMotion ? 0 : (now * 0.035) % tickerWidth;
      const tickerRowTop = tickerY - 16;

      for (let index = 0; index < points.length; index++) {
        const point = points[index];
        const tickerMaskX = ((point.x + tickerOffset) % tickerWidth + tickerWidth) % tickerWidth;
        const tickerMaskY = Math.floor(point.y - tickerRowTop);
        const tickerMaskIndex = (tickerMaskY * tickerWidth + Math.floor(tickerMaskX)) * 4 + 3;
        const tickerAlpha = tickerMaskY >= 0 && tickerMaskY < 32 && tickerMaskData
          ? tickerMaskData[tickerMaskIndex]
          : 0;
        const tickerPixel = tickerAlpha > 90;
        const targetPixel = isTextPixel(mask, point.maskIndex);
        const resolved = !inResolve || point.distance >= revealRadius;

        if (inStorm || (inResolve && !resolved)) {
          context.font = `${Math.max(7, spacing * 0.82)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillStyle = inStorm ? `rgba(238,238,238,${0.48 + Math.random() * 0.42})` : `rgba(238,238,238,${0.42 + (index % 4) * 0.08})`;
          context.fillText(digits[index], point.x, point.y);
          continue;
        }

        const scenePixel = targetPixel && resolved && point.y < tickerY - 14;
        const dotRadius = scenePixel ? Math.max(1.25, spacing * 0.16) : tickerPixel ? Math.max(1, spacing * 0.12) : Math.max(0.85, spacing * 0.095);
        context.beginPath();
        context.arc(point.x, point.y, dotRadius, 0, Math.PI * 2);
        if (scenePixel) context.fillStyle = "#FFFFFF";
        else if (tickerPixel) context.fillStyle = "rgba(235,235,235,0.9)";
        else context.fillStyle = `rgba(220,220,220,${0.16 + (1 - point.distance) * 0.13})`;
        context.fill();
      }

      const tickerYLine = height - 66;
      context.strokeStyle = "rgba(255,255,255,0.22)";
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(0, tickerYLine);
      context.lineTo(width, tickerYLine);
      context.stroke();
    };

    rebuild();
    const observer = new ResizeObserver(rebuild);
    observer.observe(surface);
    frame = window.requestAnimationFrame(draw);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [activeScene, reducedMotion]);

  const scene = scenes[activeScene];
  return (
    <canvas
      ref={canvasRef}
      className="dot-matrix-board"
      role="img"
      aria-label={`${scene.title}. ${scene.tagline}. Dot-matrix editorial scene. Changes every ten seconds.`}
    >
      {scene.title} — {scene.tagline}
    </canvas>
  );
}
