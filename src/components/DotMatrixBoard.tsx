import { useEffect, useRef, useState } from "react";

type Scene = {
  kind: "mowet" | "bendswitch" | "knot";
  title: string;
  tagline: string;
  mobileTagline: [string, string];
  motif: "network" | "spark" | "packets";
};
type Phase = "hold" | "exit" | "enter";
type Point = {
  x: number;
  y: number;
  distance: number;
  noise: number;
  maskIndex: number;
  row: number;
  column: number;
};
type Ripple = { x: number; y: number; started: number };
type PointerInteraction = {
  x: number;
  y: number;
  active: boolean;
  pressing: boolean;
  lastMove: number;
  ripples: Ripple[];
};

const scenes: Scene[] = [
  { kind: "mowet", title: "Mowet.", tagline: "Built to reason, not just reply.", mobileTagline: ["Built to reason,", "not just reply."], motif: "spark" },
  { kind: "bendswitch", title: "BendSwitch.", tagline: "When the path blocks, the network bends.", mobileTagline: ["When the path blocks,", "the network bends."], motif: "packets" },
  { kind: "knot", title: "Knot.s", tagline: "Intelligence needs a path to travel.", mobileTagline: ["Intelligence needs a", "path to travel."], motif: "network" },
];

const tickerText = "IN THE WORKS   ·   REASONING AI SYSTEMS   ·   ZERO-OVERHEAD NETWORK ROUTING   ·   INDEPENDENT RESEARCH LAB   ·   OPEN CONNECTIVITY ARCHITECTURE   ·   ";
const displayDuration = 5600;
const exitDuration = 1050;
const enterDuration = 1250;

function clamp(value: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = clamp((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function seededNoise(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function makeTextMask(width: number, height: number, scene: Scene) {
  const mask = document.createElement("canvas");
  mask.width = Math.max(1, Math.ceil(width));
  mask.height = Math.max(1, Math.ceil(height));
  const ctx = mask.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  const titleSize = Math.min(94, Math.max(38, width * 0.105));
  const taglineLines = width <= 520 ? scene.mobileTagline : [scene.tagline];
  const longestTaglineLine = Math.max(...taglineLines.map((line) => line.length));
  const taglineSize = width <= 520
    ? Math.min(17, Math.max(14, (width - 40) / (longestTaglineLine * 0.62 + 2)))
    : Math.min(18, Math.max(13, (width - 36) / (scene.tagline.length * 0.62)));
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${titleSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  ctx.fillText(scene.title, width / 2, height * 0.45, width - 28);
  ctx.font = `600 ${taglineSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  ctx.letterSpacing = `${Math.min(1.5, taglineSize * 0.08)}px`;
  const taglineLineHeight = taglineSize * 1.45;
  const taglineStartY = height * 0.60 - ((taglineLines.length - 1) * taglineLineHeight) / 2;
  taglineLines.forEach((line, index) => {
    ctx.fillText(line, width / 2, taglineStartY + index * taglineLineHeight, width - 24);
  });
  return ctx.getImageData(0, 0, mask.width, mask.height).data;
}

function makeSingleLineMask(width: number, height: number, text: string) {
  const mask = document.createElement("canvas");
  mask.width = Math.max(1, Math.ceil(width));
  mask.height = Math.max(1, Math.ceil(height));
  const ctx = mask.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  const fontSize = Math.min(25, Math.max(12, (width - 36) / (text.length * 0.62)));
  ctx.fillStyle = "#fff";
  ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, width / 2, height * 0.51, width - 32);
  return ctx.getImageData(0, 0, mask.width, mask.height).data;
}

export default function DotMatrixBoard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeSceneRef = useRef(0);
  const interactionRef = useRef<PointerInteraction>({ x: 0, y: 0, active: false, pressing: false, lastMove: 0, ripples: [] });
  const [activeScene, setActiveScene] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const surface = canvas?.parentElement;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !surface || !context) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let spacing = 7;
    let columns = 0;
    let points: Point[] = [];
    let rows: number[][] = [];
    let packetPoints: Array<{ index: number; lane: number }> = [];
    let glyphIndices: number[] = [];
    let glyphFlags = new Uint8Array(0);
    let noiseFlags = new Uint8Array(0);
    let digits = new Uint8Array(0);
    let digitSprites: HTMLCanvasElement[] = [];
    let baseCanvas: HTMLCanvasElement | null = null;
    let baseContext: CanvasRenderingContext2D | null = null;
    let tickerMaskCanvas: HTMLCanvasElement | null = null;
    let tickerMaskData: Uint8ClampedArray | null = null;
    let tickerWidth = 1;
    let lastDigitRefresh = 0;
    let lastFrame = 0;
    let drawTime = 0;
    let lightX = 0;
    let lightY = 0;
    let lightInitialized = false;
    let frame = 0;
    let phase: Phase = "hold";
    let phaseStarted = 0;
    let storyStarted = 0;
    let bendRouteOpened = false;
    let pendingScene = 1;

    const buildGlyphMap = (sceneIndex: number) => {
      const mask = makeTextMask(width, height, scenes[sceneIndex]);
      glyphIndices = [];
      glyphFlags = new Uint8Array(points.length);
      noiseFlags = new Uint8Array(points.length);
      if (!mask) return;
      const noiseMask = scenes[sceneIndex].kind === "mowet" ? makeSingleLineMask(width, height, "Most answers are just noise.") : null;
      for (let index = 0; index < points.length; index++) {
        const point = points[index];
        const alphaIndex = point.maskIndex * 4 + 3;
        if (mask[alphaIndex] > 90 && point.y < height - 82) {
          glyphIndices.push(index);
          glyphFlags[index] = 1;
        }
        if (noiseMask && noiseMask[alphaIndex] > 100 && point.y < height - 82) noiseFlags[index] = 1;
      }
    };

    const buildDigitSprites = () => {
      const spriteSize = spacing * 1.28;
      const fontSize = Math.max(5, spacing * 0.9);
      digitSprites = Array.from({ length: 10 }, (_, digit) => {
        const sprite = document.createElement("canvas");
        sprite.width = Math.ceil(spriteSize * dpr);
        sprite.height = Math.ceil(spriteSize * dpr);
        const spriteContext = sprite.getContext("2d");
        if (spriteContext) {
          spriteContext.setTransform(dpr, 0, 0, dpr, 0, 0);
          spriteContext.fillStyle = "#f4f4f4";
          spriteContext.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
          spriteContext.textAlign = "center";
          spriteContext.textBaseline = "middle";
          spriteContext.fillText(String(digit), spriteSize / 2, spriteSize / 2);
        }
        return sprite;
      });
    };

    const rebuild = () => {
      const rect = surface.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      spacing = Math.max(5, Math.min(7.5, width / 62));

      points = [];
      rows = [];
      columns = 0;
      const centerX = width / 2;
      const centerY = height * 0.47;
      const radius = Math.hypot(width / 2, height / 2);
      for (let y = spacing / 2, rowIndex = 0; y < height; y += spacing, rowIndex++) {
        const row: number[] = [];
        for (let x = spacing / 2, columnIndex = 0; x < width; x += spacing, columnIndex++) {
          const index = points.length;
          const dx = x - centerX;
          const dy = y - centerY;
          row.push(index);
          points.push({
            x,
            y,
            distance: radius ? Math.hypot(dx, dy) / radius : 0,
            noise: seededNoise(index + rowIndex * 31),
            maskIndex: Math.floor(y) * Math.ceil(width) + Math.floor(x),
            row: rowIndex,
            column: columnIndex,
          });
        }
        columns = Math.max(columns, row.length);
        rows.push(row);
      }

      digits = new Uint8Array(points.length);
      for (let index = 0; index < digits.length; index++) digits[index] = Math.floor(Math.random() * 10);
      buildDigitSprites();
      buildGlyphMap(activeSceneRef.current);

      baseCanvas = document.createElement("canvas");
      baseCanvas.width = Math.round(width * dpr);
      baseCanvas.height = Math.round(height * dpr);
      baseContext = baseCanvas.getContext("2d", { alpha: false });
      if (baseContext) {
        baseContext.setTransform(dpr, 0, 0, dpr, 0, 0);
        const glow = baseContext.createRadialGradient(width / 2, height * 0.43, 0, width / 2, height * 0.43, Math.max(width, height) * 0.72);
        glow.addColorStop(0, "#202020");
        glow.addColorStop(0.48, "#101010");
        glow.addColorStop(1, "#070707");
        baseContext.fillStyle = glow;
        baseContext.fillRect(0, 0, width, height);
        for (const point of points) {
          baseContext.beginPath();
          baseContext.arc(point.x, point.y, Math.max(0.9, spacing * 0.105), 0, Math.PI * 2);
          baseContext.fillStyle = "rgba(255,255,255,0.12)";
          baseContext.fill();
        }
      }

      const lanePositions = [0.16, 0.29, 0.42, 0.62, 0.75, 0.87].map((fraction) => height * fraction);
      packetPoints = [];
      points.forEach((point, index) => {
        let nearestLane = 0;
        let nearestDistance = Number.POSITIVE_INFINITY;
        lanePositions.forEach((laneY, lane) => {
          const distance = Math.abs(point.y - laneY);
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestLane = lane;
          }
        });
        if (nearestDistance <= spacing * 0.72) packetPoints.push({ index, lane: nearestLane });
      });

      tickerMaskCanvas = document.createElement("canvas");
      const measureContext = tickerMaskCanvas.getContext("2d");
      if (measureContext) {
        measureContext.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
        tickerWidth = Math.ceil(measureContext.measureText(tickerText).width + 36);
        tickerMaskCanvas.width = tickerWidth;
        tickerMaskCanvas.height = 32;
        const tickerContext = tickerMaskCanvas.getContext("2d");
        if (tickerContext) {
          tickerContext.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
          tickerContext.textBaseline = "middle";
          tickerContext.fillStyle = "#fff";
          tickerContext.fillText(tickerText, 8, 16);
          tickerMaskData = tickerContext.getImageData(0, 0, tickerMaskCanvas.width, tickerMaskCanvas.height).data;
        }
      }
    };

    const getRippleOffset = (point: Pick<Point, "x" | "y">) => {
      if (reducedMotion) return { x: 0, y: 0 };
      let offsetX = 0;
      let offsetY = 0;
      for (const ripple of interactionRef.current.ripples) {
        const age = (drawTime - ripple.started) / 1250;
        if (age < 0 || age >= 1) continue;
        const dx = point.x - ripple.x;
        const dy = point.y - ripple.y;
        const distance = Math.hypot(dx, dy);
        const waveRadius = age * Math.max(width, height) * 0.43;
        const thickness = Math.max(9, spacing * 2.4);
        const band = Math.max(0, 1 - Math.abs(distance - waveRadius) / thickness);
        const push = band * (1 - age) * 5.5;
        if (distance > 0.01) {
          offsetX += dx / distance * push;
          offsetY += dy / distance * push;
        }
      }
      return { x: offsetX, y: offsetY };
    };

    const drawDot = (point: Point, radius: number, color: string, alpha = 1) => {
      const offset = getRippleOffset(point);
      context.globalAlpha = alpha;
      context.fillStyle = color;
      context.beginPath();
      context.arc(point.x + offset.x, point.y + offset.y, radius, 0, Math.PI * 2);
      context.fill();
      context.globalAlpha = 1;
    };

    const drawDigit = (point: Point, index: number, alpha: number) => {
      if (alpha <= 0.025 || digitSprites.length === 0) return;
      const sprite = digitSprites[digits[index]];
      const spriteSize = spacing * 1.28;
      const offset = getRippleOffset(point);
      context.globalAlpha = alpha;
      context.drawImage(sprite, point.x + offset.x - spriteSize / 2, point.y + offset.y - spriteSize / 2, spriteSize, spriteSize);
      context.globalAlpha = 1;
    };

    const drawNetworkMotif = (time: number, opacity: number) => {
      if (opacity <= 0.01) return;
      const centerX = width / 2;
      const titleY = height * 0.45;
      const breath = 0.5 + 0.5 * Math.sin(time * 0.0022);
      context.beginPath();
      for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
        const row = rows[rowIndex];
        for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
          const index = row[columnIndex];
          const point = points[index];
          const dx = Math.abs(point.x - centerX);
          const dy = Math.abs(point.y - titleY);
          if (dx < width * 0.18 || dx > width * 0.43 || dy > height * 0.2) continue;
          const pulse = 0.5 + 0.5 * Math.sin(time * 0.003 + point.x * 0.018 + point.y * 0.025);
          if (pulse < 0.55) continue;
          const right = row[columnIndex + 1];
          if (right !== undefined) {
            context.moveTo(point.x, point.y);
            context.lineTo(points[right].x, points[right].y);
          }
          const below = rows[rowIndex + 1]?.[columnIndex];
          if (below !== undefined && pulse > 0.76) {
            context.moveTo(point.x, point.y);
            context.lineTo(points[below].x, points[below].y);
          }
        }
      }
      context.strokeStyle = `rgba(255,255,255,${(0.08 + breath * 0.12) * opacity})`;
      context.lineWidth = 0.75;
      context.stroke();
    };

    const drawSparkMotif = (time: number, opacity: number) => {
      if (opacity <= 0.01) return;
      const originX = width / 2;
      const originY = height * 0.285;
      const maxRadius = Math.min(width * 0.38, height * 0.24);
      const cycle = Math.max(60, maxRadius);
      const firstRadius = ((time * 0.075) % cycle);
      const secondRadius = (firstRadius + cycle * 0.5) % cycle;
      for (const point of points) {
        if (point.y > height * 0.45 || Math.abs(point.x - originX) > width * 0.4) continue;
        const distance = Math.hypot(point.x - originX, point.y - originY);
        const firstWave = Math.max(0, 1 - Math.abs(distance - firstRadius) / Math.max(5, spacing * 1.5));
        const secondWave = Math.max(0, 1 - Math.abs(distance - secondRadius) / Math.max(5, spacing * 1.15)) * 0.62;
        const pulse = Math.max(firstWave, secondWave);
        if (pulse > 0.05) drawDot(point, Math.max(1.1, spacing * 0.19), "#fff", pulse * opacity * 0.82);
      }
      drawDot({ x: originX, y: originY } as Point, Math.max(2, spacing * 0.36), "#fff", opacity * 0.92);
    };

    const drawPacketMotif = (time: number, opacity: number) => {
      if (opacity <= 0.01) return;
      const laneCount = 6;
      const trailLength = Math.max(44, width * 0.12);
      const speed = Math.max(0.42, width * 0.0012);
      for (const packet of packetPoints) {
        const point = points[packet.index];
        const headX = ((time * speed + packet.lane * (width / laneCount)) % (width + trailLength * 2)) - trailLength;
        const behindHead = headX - point.x;
        if (behindHead < -spacing || behindHead > trailLength) continue;
        const trail = clamp(1 - Math.max(0, behindHead) / trailLength);
        const headGlow = Math.max(0, 1 - Math.abs(behindHead) / (spacing * 1.8));
        const strength = Math.max(trail * 0.45, headGlow);
        drawDot(point, Math.max(1.1, spacing * (0.16 + strength * 0.11)), "#fff", strength * opacity * 0.9);
      }
    };

    const drawTicker = (time: number, staticMode: boolean) => {
      if (!tickerMaskData) return;
      const tickerY = height - 42;
      const offset = staticMode ? 0 : (time * 0.035) % tickerWidth;
      const tickerTop = tickerY - 16;
      for (const point of points) {
        const maskY = Math.floor(point.y - tickerTop);
        if (maskY < 0 || maskY >= 32) continue;
        const maskX = ((point.x - offset) % tickerWidth + tickerWidth) % tickerWidth;
        const alphaIndex = (maskY * tickerWidth + Math.floor(maskX)) * 4 + 3;
        if (tickerMaskData[alphaIndex] > 90) {
          drawDot(point, Math.max(1.15, spacing * 0.19), "#f5f5f5", 0.94);
        }
      }
      context.strokeStyle = "rgba(255,255,255,0.26)";
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(0, tickerY - 24);
      context.lineTo(width, tickerY - 24);
      context.stroke();
    };

    const pointerVisibility = (now: number) => {
      const pointer = interactionRef.current;
      if (pointer.active) return 1;
      return clamp(1 - (now - pointer.lastMove) / 850);
    };

    const drawInteractionGeometry = (now: number) => {
      const pointer = interactionRef.current;
      let rippleStrength = 0;
      for (const ripple of pointer.ripples) {
        const age = clamp((now - ripple.started) / 1450);
        rippleStrength = Math.max(rippleStrength, 1 - age);
      }
      const reveal = reducedMotion
        ? (pointer.pressing ? 0.72 : 0)
        : Math.max(pointer.pressing ? 0.88 : 0, rippleStrength * 0.78) * pointerVisibility(now);
      if (reveal <= 0.02) return;

      const centerX = lightInitialized ? lightX : pointer.x;
      const centerY = lightInitialized ? lightY : pointer.y;
      const radius = Math.min(250, Math.max(105, Math.max(width, height) * 0.29));
      context.save();
      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.clip();
      context.lineWidth = 0.8;
      context.strokeStyle = `rgba(238,242,248,${0.12 + reveal * 0.43})`;
      context.fillStyle = `rgba(245,247,250,${0.28 + reveal * 0.42})`;

      if (scenes[activeSceneRef.current].motif === "network") {
        context.beginPath();
        for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
          const row = rows[rowIndex];
          for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
            const point = points[row[columnIndex]];
            if (Math.hypot(point.x - centerX, point.y - centerY) > radius) continue;
            if ((rowIndex + columnIndex) % 2 === 0 && row[columnIndex + 1] !== undefined) {
              context.moveTo(point.x, point.y);
              context.lineTo(points[row[columnIndex + 1]].x, points[row[columnIndex + 1]].y);
            }
            const below = rows[rowIndex + 1]?.[columnIndex];
            if (below !== undefined && (rowIndex + columnIndex) % 3 === 0) {
              context.moveTo(point.x, point.y);
              context.lineTo(points[below].x, points[below].y);
            }
          }
        }
        context.stroke();
        for (let index = 0; index < points.length; index += 9) {
          const point = points[index];
          if (Math.hypot(point.x - centerX, point.y - centerY) > radius) continue;
          context.beginPath();
          context.arc(point.x, point.y, 1.2, 0, Math.PI * 2);
          context.fill();
        }
      } else if (scenes[activeSceneRef.current].motif === "spark") {
        const pulse = reducedMotion ? 0 : Math.sin(now * 0.002) * 0.025;
        context.beginPath();
        for (let ring = 1; ring <= 4; ring++) {
          const ringRadius = radius * (ring / 4 + pulse);
          context.moveTo(centerX + ringRadius, centerY);
          context.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
        }
        context.stroke();
        context.beginPath();
        for (let ray = 0; ray < 24; ray++) {
          const angle = ray * Math.PI / 12;
          const inner = radius * (0.14 + (ray % 3) * 0.035);
          context.moveTo(centerX + Math.cos(angle) * inner, centerY + Math.sin(angle) * inner);
          context.lineTo(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius);
        }
        context.stroke();
      } else {
        const step = spacing * 4;
        context.beginPath();
        for (let offset = -radius; offset <= radius; offset += step) {
          const y = centerY + offset;
          const x = centerX + offset;
          context.moveTo(centerX - radius, y);
          context.lineTo(centerX + radius, y);
          context.moveTo(x, centerY - radius);
          context.lineTo(x, centerY + radius);
          context.moveTo(centerX - radius, y + step * 0.48);
          context.lineTo(centerX - radius * 0.28, y + step * 0.48);
          context.lineTo(centerX, y);
          context.lineTo(centerX + radius, y);
        }
        context.stroke();
        for (let x = centerX - radius; x <= centerX + radius; x += step) {
          for (let y = centerY - radius; y <= centerY + radius; y += step) {
            if (Math.hypot(x - centerX, y - centerY) > radius) continue;
            context.beginPath();
            context.arc(x, y, 1.35, 0, Math.PI * 2);
            context.fill();
          }
        }
      }
      context.restore();
    };

    const drawSpotlight = (now: number) => {
      const pointer = interactionRef.current;
      const visibility = pointerVisibility(now);
      if (visibility <= 0.01) return;
      if (!lightInitialized) {
        lightX = pointer.x;
        lightY = pointer.y;
        lightInitialized = true;
      } else if (reducedMotion) {
        lightX = pointer.x;
        lightY = pointer.y;
      } else {
        lightX += (pointer.x - lightX) * 0.24;
        lightY += (pointer.y - lightY) * 0.24;
      }

      const radius = Math.min(285, Math.max(120, Math.max(width, height) * 0.34));
      const glow = context.createRadialGradient(lightX, lightY, 0, lightX, lightY, radius);
      glow.addColorStop(0, `rgba(245,248,255,${0.15 * visibility})`);
      glow.addColorStop(0.32, `rgba(225,230,240,${0.085 * visibility})`);
      glow.addColorStop(0.72, `rgba(205,212,224,${0.025 * visibility})`);
      glow.addColorStop(1, "rgba(200,208,220,0)");
      context.fillStyle = glow;
      context.fillRect(lightX - radius, lightY - radius, radius * 2, radius * 2);

      for (const point of points) {
        const distance = Math.hypot(point.x - lightX, point.y - lightY);
        if (distance > radius) continue;
        const strength = (1 - smoothstep(radius * 0.18, radius, distance)) * visibility;
        if (strength < 0.025) continue;
        const dotRadius = Math.max(1.1, spacing * (0.12 + strength * 0.19));
        drawDot(point, dotRadius, "#FFFFFF", strength * 0.88);
      }
    };

    const drawRippleRings = (now: number) => {
      if (reducedMotion) return;
      const ripples = interactionRef.current.ripples;
      for (const ripple of ripples) {
        const age = (now - ripple.started) / 1450;
        if (age < 0 || age >= 1) continue;
        const radius = 8 + age * Math.max(width, height) * 0.45;
        context.beginPath();
        context.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
        context.strokeStyle = `rgba(245,248,255,${(1 - age) * 0.38})`;
        context.lineWidth = 0.8 + (1 - age) * 0.75;
        context.stroke();
      }
    };

    const drawStoryMask = (flags: Uint8Array, opacity: number, onlyInLight = false) => {
      const pointer = interactionRef.current;
      const spotRadius = Math.min(285, Math.max(120, Math.max(width, height) * 0.34));
      for (let index = 0; index < flags.length; index++) {
        if (!flags[index]) continue;
        const point = points[index];
        const distance = Math.hypot(point.x - lightX, point.y - lightY);
        const inSpot = pointerVisibility(drawTime) * (1 - smoothstep(spotRadius * 0.45, spotRadius, distance));
        const alpha = opacity * (onlyInLight ? inSpot : 1);
        if (alpha > 0.025) drawDot(point, Math.max(1.7, spacing * 0.31), "#FFFFFF", alpha);
      }
    };

    const drawMowetStory = (now: number, elapsed: number) => {
      const pointer = interactionRef.current;
      const cx = width / 2;
      const cy = height * 0.46;
      const lightRadius = Math.min(285, Math.max(120, Math.max(width, height) * 0.34));
      const reveal = pointerVisibility(now);
      const resolve = smoothstep(displayDuration * 0.68, displayDuration * 0.9, elapsed);
      const maxScanRadius = Math.hypot(width / 2, height / 2);
      const scanRadius = (now * 0.055) % (maxScanRadius + spacing * 5);
      const scanBand = Math.max(12, spacing * 3.5);

      for (let index = 0; index < points.length; index++) {
        const point = points[index];
        const phaseA = now * (0.0015 + point.noise * 0.002) + point.noise * 50;
        const scatterX = Math.sin(phaseA * 2.1 + point.row) * spacing * 3.1;
        const scatterY = Math.cos(phaseA * 1.7 + point.column) * spacing * 2.3;
        const pull = resolve;
        const x = point.x + scatterX * (1 - pull) + (cx - point.x) * pull * 0.86;
        const y = point.y + scatterY * (1 - pull) + (cy - point.y) * pull * 0.86;
        const lightDistance = Math.hypot(point.x - lightX, point.y - lightY);
        const settled = pointer.active && reveal > 0 && lightDistance < lightRadius * 0.78;
        const chaos = 0.12 + point.noise * 0.08;
        const dotAlpha = settled ? 0.74 : chaos * (1 - pull * 0.35);
        const radius = settled ? spacing * 0.2 : spacing * (0.1 + point.noise * 0.06);
        drawDot({ ...point, x: settled ? point.x : x, y: settled ? point.y : y }, radius, settled ? "#FFFFFF" : "#C7C7C7", dotAlpha);
        const distanceFromCenter = Math.hypot(point.x - cx, point.y - cy);
        const scanStrength = Math.max(0, 1 - Math.abs(distanceFromCenter - scanRadius) / scanBand);
        const pointerStrength = pointer.active ? Math.max(0, 1 - lightDistance / (lightRadius * 0.58)) : 0;
        if (!settled && point.noise > 0.94 && (scanStrength > 0 || pointerStrength > 0)) {
          drawDigit({ ...point, x, y }, index, Math.max(scanStrength * 0.14, pointerStrength * 0.1) * (1 - pull));
        }
        if (resolve > 0.88 && point.distance < 0.07) drawDot(point, spacing * 0.25 * (1 - resolve * 0.12), "#FFFFFF", resolve * 0.82);
      }

      if (pointer.active && reveal > 0.02) drawStoryMask(noiseFlags, 1, true);
      if (resolve > 0.58) drawStoryMask(glyphFlags, smoothstep(0.58, 0.82, resolve));
      if (resolve > 0.72) {
        const sparkAlpha = smoothstep(0.72, 0.91, resolve);
        const sparkRadius = Math.min(46, spacing * 7);
        const spark = context.createRadialGradient(cx, cy, 0, cx, cy, sparkRadius);
        spark.addColorStop(0, `rgba(255,255,255,${sparkAlpha * 0.48})`);
        spark.addColorStop(0.2, `rgba(255,255,255,${sparkAlpha * 0.22})`);
        spark.addColorStop(0.6, `rgba(255,255,255,${sparkAlpha * 0.035})`);
        spark.addColorStop(1, "rgba(255,255,255,0)");
        context.fillStyle = spark;
        context.fillRect(cx - sparkRadius, cy - sparkRadius, sparkRadius * 2, sparkRadius * 2);
      }
    };

    const drawBendSwitchStory = (now: number, elapsed: number) => {
      const centerX = width / 2;
      const centerY = height * 0.48;
      const pointer = interactionRef.current;
      const barrierWidth = Math.max(24, spacing * 4);
      const bridgeOpen = pointer.active && Math.abs(pointer.x - centerX) < Math.max(90, width * 0.2);
      if (bridgeOpen) bendRouteOpened = true;
      const routeY = clamp(pointer.y || centerY, height * 0.22, height * 0.74);

      for (let lane = -3; lane <= 3; lane++) {
        const y = centerY + lane * spacing * 4;
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(centerX - barrierWidth / 2, y);
        context.strokeStyle = "rgba(230,230,230,0.22)";
        context.lineWidth = 1;
        context.stroke();
        context.beginPath();
        context.arc(centerX - barrierWidth, y, 1.6, 0, Math.PI * 2);
        context.fillStyle = "rgba(255,255,255,0.7)";
        context.fill();
        if (bridgeOpen) {
          const bendY = routeY + lane * spacing * 1.5;
          context.beginPath();
          context.moveTo(centerX - barrierWidth / 2, y);
          context.bezierCurveTo(centerX - barrierWidth * 2, y, centerX - barrierWidth * 2, bendY, centerX, bendY);
          context.bezierCurveTo(centerX + barrierWidth * 2, bendY, centerX + barrierWidth * 2, y, centerX + barrierWidth / 2, y);
          context.lineTo(width, y);
          context.strokeStyle = `rgba(245,248,255,${pointer.pressing ? 0.74 : 0.42})`;
          context.lineWidth = 1.2;
          context.stroke();
          for (let packet = 0; packet < 4; packet++) {
            const phase = ((now * 0.00023 + lane * 0.12 + packet * 0.24) % 1);
            const x = phase * width;
            const yFlow = phase < 0.42 ? y : bendY + Math.sin(phase * Math.PI * 2 + lane) * spacing * 0.3;
            drawDot({ x, y: yFlow } as Point, spacing * 0.27, "#FFFFFF", 0.35 + phase * 0.5);
          }
        } else {
          for (let packet = 0; packet < 7; packet++) {
            const x = centerX - barrierWidth - ((now * 0.11 + packet * 13) % (barrierWidth * 2.5));
            drawDot({ x, y: y + Math.sin(now * 0.006 + packet) * 1.2 } as Point, spacing * 0.22, "#EDEDED", 0.5);
          }
        }
      }

      context.fillStyle = bridgeOpen ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.96)";
      context.fillRect(centerX - barrierWidth / 2, 0, barrierWidth, height * 0.82);
      if (bridgeOpen) {
        context.beginPath();
        context.moveTo(centerX - barrierWidth, centerY);
        context.quadraticCurveTo(centerX, routeY, centerX + barrierWidth, centerY);
        context.strokeStyle = "rgba(255,255,255,0.84)";
        context.lineWidth = 2;
        context.stroke();
      }
      if (bendRouteOpened && (elapsed > 900 || pointer.active)) drawStoryMask(glyphFlags, pointer.active ? 1 : 0.88);
    };

    const drawKnotStory = (now: number) => {
      const centerX = width / 2;
      const centerY = height * 0.46;
      const pointer = interactionRef.current;
      for (let index = 0; index < points.length; index++) {
        const point = points[index];
        const left = point.x < centerX;
        if (left) {
          const waveY = centerY + Math.sin(point.x * 0.035 - now * 0.003 + point.y * 0.012) * height * 0.09;
          const distance = Math.abs(point.y - waveY);
          if (distance < spacing * 1.35) drawDot(point, spacing * 0.2, "#E9E9E9", 0.36 + (1 - distance / (spacing * 1.35)) * 0.48);
        } else {
          const pulse = 0.5 + 0.5 * Math.sin(now * 0.002 + point.row * 0.31 + point.column * 0.23);
          if (pulse > 0.74) drawDot(point, spacing * 0.19, "#F4F4F4", (pulse - 0.7) * 1.1);
          const right = point.column + 1;
          const next = points[index + 1];
          if (next && next.row === point.row && right % 5 === 0 && pulse > 0.68) {
            context.beginPath();
            context.moveTo(point.x, point.y);
            context.lineTo(next.x, next.y);
            context.strokeStyle = "rgba(255,255,255,0.08)";
            context.stroke();
          }
        }
      }
      const centerTouch = pointer.active && Math.abs(pointer.x - centerX) < width * 0.18;
      if (centerTouch) {
        const settle = pointer.pressing ? 1 : 0.78;
        for (const index of glyphIndices) {
          const point = points[index];
          if (point.x < centerX - width * 0.15 || point.x > centerX + width * 0.15) continue;
          drawDot(point, Math.max(1.7, spacing * 0.31), "#FFFFFF", settle);
        }
        context.beginPath();
        for (let side = -1; side <= 1; side += 2) {
          context.moveTo(centerX + side * width * 0.32, centerY);
          context.quadraticCurveTo(centerX + side * width * 0.12, centerY + side * height * 0.13, centerX, centerY);
        }
        context.strokeStyle = "rgba(255,255,255,0.72)";
        context.lineWidth = 1;
        context.stroke();
        drawStoryMask(glyphFlags, settle);
      }
    };

    const drawStory = (now: number) => {
      const active = scenes[activeSceneRef.current];
      const elapsed = Math.max(0, now - storyStarted);
      if (active.kind === "mowet") drawMowetStory(now, elapsed);
      else if (active.kind === "bendswitch") drawBendSwitchStory(now, elapsed);
      else drawKnotStory(now);
    };

    const drawHoldText = () => {
      for (const index of glyphIndices) {
        const point = points[index];
        drawDot(point, Math.max(1.7, spacing * 0.31), "#FFFFFF");
      }
    };

    const drawExitText = (progress: number) => {
      for (let index = 0; index < points.length; index++) {
        const point = points[index];
        if (point.y >= height - 64) continue;
        if (glyphFlags[index]) {
          const meltStart = point.distance * 0.34 + point.noise * 0.12;
          if (progress <= meltStart) {
            drawDot(point, Math.max(1.7, spacing * 0.31), "#FFFFFF");
          } else {
            drawDigit(point, index, clamp((1 - progress) * 1.45));
          }
        } else {
          const spreadThreshold = 0.12 + point.distance * 0.38 + point.noise * 0.26;
          if (progress > spreadThreshold) {
            const waveOpacity = smoothstep(spreadThreshold, spreadThreshold + 0.18, progress);
            drawDigit(point, index, waveOpacity * (1 - progress) * 1.8);
          }
        }
      }
    };

    const drawEnterMorph = (progress: number) => {
      for (let index = 0; index < points.length; index++) {
        const point = points[index];
        if (point.y >= height - 64) continue;
        const revealRank = point.distance * 0.54 + point.noise * 0.12;
        const digitAlpha = 0.62 * smoothstep(0, 0.08, progress)
          * (1 - smoothstep(revealRank + 0.04, revealRank + 0.32, progress));
        drawDigit(point, index, digitAlpha);
      }
    };

    const draw = (now: number) => {
      frame = 0;
      if (document.hidden) return;
      if (!reducedMotion) frame = window.requestAnimationFrame(draw);
      if (!width || !height || !baseCanvas) return;
      const frameInterval = width <= 640 ? 1000 / 24 : 1000 / 30;
      if (now - lastFrame < frameInterval && !reducedMotion) return;
      lastFrame = now;
      drawTime = now;
      interactionRef.current.ripples = interactionRef.current.ripples.filter((ripple) => now - ripple.started < 1450);

      if (reducedMotion) {
        phase = "hold";
        phaseStarted = now;
      } else if (phaseStarted === 0) {
        phaseStarted = now;
        storyStarted = now;
      } else if (phase === "hold" && now - phaseStarted >= displayDuration) {
        phase = "exit";
        phaseStarted = now;
        pendingScene = (activeSceneRef.current + 1) % scenes.length;
      }

      let phaseProgress = 0;
      if (!reducedMotion && phase === "exit") {
        phaseProgress = clamp((now - phaseStarted) / exitDuration);
        if (phaseProgress >= 1) {
          phase = "enter";
          phaseStarted = now;
          activeSceneRef.current = pendingScene;
          storyStarted = now;
          bendRouteOpened = false;
          buildGlyphMap(activeSceneRef.current);
          setActiveScene(activeSceneRef.current);
          phaseProgress = 0;
        }
      } else if (!reducedMotion && phase === "enter") {
        phaseProgress = clamp((now - phaseStarted) / enterDuration);
        if (phaseProgress >= 1) {
          phase = "hold";
          phaseStarted = now;
          storyStarted = now;
          phaseProgress = 0;
        }
      }

      if (phase === "exit" && now - lastDigitRefresh > 78) {
        for (let index = 0; index < digits.length; index++) digits[index] = Math.floor(Math.random() * 10);
        lastDigitRefresh = now;
      } else if (phase === "enter" && now - lastDigitRefresh > 78) {
        for (let index = 0; index < digits.length; index++) digits[index] = Math.floor(Math.random() * 10);
        lastDigitRefresh = now;
      }

      context.drawImage(baseCanvas, 0, 0, width, height);
      const active = scenes[activeSceneRef.current];
      const motionTime = reducedMotion ? 0 : now;
      if (phase === "exit") {
        const motifOpacity = 1 - phaseProgress;
        if (active.motif === "network") drawNetworkMotif(motionTime, motifOpacity);
        if (active.motif === "spark") drawSparkMotif(motionTime, motifOpacity);
        if (active.motif === "packets") drawPacketMotif(motionTime, motifOpacity);
        drawExitText(phaseProgress);
      } else {
        drawStory(motionTime);
        if (phase === "enter") drawEnterMorph(phaseProgress);
      }

      drawTicker(motionTime, reducedMotion);
      drawInteractionGeometry(now);
      drawSpotlight(now);
      drawRippleRings(now);
    };

    const readPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: clamp(event.clientX - rect.left, 0, rect.width),
        y: clamp(event.clientY - rect.top, 0, rect.height),
      };
    };

    const scheduleStaticRedraw = () => {
      if (reducedMotion && !document.hidden && !frame) frame = window.requestAnimationFrame(draw);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
      } else if (!frame) {
        frame = window.requestAnimationFrame(draw);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const position = readPointer(event);
      const pointer = interactionRef.current;
      pointer.x = position.x;
      pointer.y = position.y;
      pointer.active = true;
      pointer.lastMove = performance.now();
      scheduleStaticRedraw();
    };

    const handlePointerDown = (event: PointerEvent) => {
      handlePointerMove(event);
      const position = readPointer(event);
      const pointer = interactionRef.current;
      pointer.pressing = true;
      pointer.ripples.push({ ...position, started: performance.now() });
      if (pointer.ripples.length > 4) pointer.ripples.shift();
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture is optional; touch and mouse still work without it.
      }
      scheduleStaticRedraw();
    };

    const handlePointerUp = (event: PointerEvent) => {
      const pointer = interactionRef.current;
      pointer.pressing = false;
      pointer.lastMove = performance.now();
      if (event.pointerType === "touch") pointer.active = false;
      scheduleStaticRedraw();
    };

    const handlePointerLeave = () => {
      const pointer = interactionRef.current;
      pointer.active = false;
      pointer.pressing = false;
      pointer.lastMove = performance.now();
      scheduleStaticRedraw();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerenter", handlePointerMove);
    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerLeave);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    rebuild();
    const observer = new ResizeObserver(rebuild);
    observer.observe(surface);
    frame = window.requestAnimationFrame(draw);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerenter", handlePointerMove);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointerup", handlePointerUp);
      canvas.removeEventListener("pointercancel", handlePointerLeave);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [reducedMotion]);

  const scene = scenes[activeScene];
  return (
    <canvas
      ref={canvasRef}
      className="dot-matrix-board"
      role="img"
      aria-label={`${scene.title}. ${scene.tagline}. Dot-matrix advertisement, changing about every eight seconds through a wave-like digit dissolve. Move a mouse or touch the panel to reveal a soft light; press to reveal animated geometric lines and a ripple.`}
    >
      {scene.title} — {scene.tagline}
    </canvas>
  );
}
