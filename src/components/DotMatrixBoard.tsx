import { useEffect, useRef, useState } from "react";

type Scene = {
  kind: "mowet" | "bendswitch" | "knot";
  brand: string;
  message: string;
  mobileMessage: [string, string];
};
type Phase = "hold" | "transition";
type Point = { x: number; y: number; row: number; column: number; seed: number };
type Ripple = { x: number; y: number; started: number };
type PointerState = {
  x: number;
  y: number;
  active: boolean;
  pressing: boolean;
  lastMove: number;
  ripples: Ripple[];
};
type GestureStart = { x: number; y: number } | null;

const scenes: Scene[] = [
  {
    kind: "mowet",
    brand: "Mowet",
    message: "AI that finds signal in deep research.",
    mobileMessage: ["Finds signal in", "deep research."],
  },
  {
    kind: "bendswitch",
    brand: "BendSwitch",
    message: "Keeps data moving around network blocks.",
    mobileMessage: ["Routes around", "network blocks."],
  },
  {
    kind: "knot",
    brand: "Knot.s",
    message: "Connects AI reasoning to open networks.",
    mobileMessage: ["Connects AI", "to open networks."],
  },
];

const holdDuration = 4200;
const transitionDuration = 640;

function clamp(value: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = clamp((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function seedAt(index: number) {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

export default function DotMatrixBoard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeSceneRef = useRef(0);
  const pointerRef = useRef<PointerState>({ x: 0, y: 0, active: false, pressing: false, lastMove: 0, ripples: [] });
  const gestureRef = useRef<GestureStart>(null);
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
    let points: Point[] = [];
    let baseCanvas: HTMLCanvasElement | null = null;
    let baseContext: CanvasRenderingContext2D | null = null;
    let frame = 0;
    let lastFrame = 0;
    let time = 0;
    let lightX = 0;
    let lightY = 0;
    let lightReady = false;
    let phase: Phase = "hold";
    let phaseStarted = 0;
    let pendingScene = 1;
    let direction: 1 | -1 = 1;

    const buildBoard = () => {
      const rect = surface.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      spacing = Math.max(5, Math.min(7.5, width / 62));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      points = [];
      let row = 0;
      for (let y = spacing / 2; y < height; y += spacing, row++) {
        let column = 0;
        for (let x = spacing / 2; x < width; x += spacing, column++) {
          points.push({ x, y, row, column, seed: seedAt(points.length) });
        }
      }

      baseCanvas = document.createElement("canvas");
      baseCanvas.width = Math.round(width * dpr);
      baseCanvas.height = Math.round(height * dpr);
      baseContext = baseCanvas.getContext("2d", { alpha: false });
      if (!baseContext) return;
      baseContext.setTransform(dpr, 0, 0, dpr, 0, 0);
      baseContext.fillStyle = "#080808";
      baseContext.fillRect(0, 0, width, height);
      for (const point of points) {
        baseContext.beginPath();
        baseContext.arc(point.x, point.y, Math.max(0.8, spacing * 0.1), 0, Math.PI * 2);
        baseContext.fillStyle = "rgba(255,255,255,0.13)";
        baseContext.fill();
      }
    };

    const drawDot = (x: number, y: number, radius: number, alpha: number) => {
      if (alpha <= 0.01) return;
      context.globalAlpha = alpha;
      context.fillStyle = "#fff";
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
      context.globalAlpha = 1;
    };

    const drawAmbientTexture = (scene: Scene, now: number, alpha: number) => {
      if (reducedMotion) return;
      const stride = width < 640 ? 8 : 6;
      for (let index = 0; index < points.length; index += stride) {
        const point = points[index];
        const wave = Math.sin(now * 0.00055 + point.row * 0.14 + point.seed * 8);
        const activity = scene.kind === "mowet" ? 0.16 : scene.kind === "bendswitch" ? 0.1 : 0.13;
        if (wave < 0.72) continue;
        const drift = reducedMotion ? 0 : Math.sin(now * 0.0003 + point.column * 0.2) * spacing * 0.18;
        drawDot(point.x, point.y + drift, spacing * 0.14, alpha * activity * wave);
      }
    };

    const drawSceneMotion = (scene: Scene, now: number, alpha: number) => {
      const centerX = width / 2;
      const visualY = height * 0.72;
      const motionTime = reducedMotion ? 0 : now;
      context.save();
      context.globalAlpha = alpha;
      context.lineWidth = 1;
      context.strokeStyle = "rgba(255,255,255,0.34)";

      if (scene.kind === "mowet") {
        const maxRadius = Math.min(width * 0.28, height * 0.2);
        const radius = reducedMotion ? maxRadius * 0.72 : (motionTime * 0.028) % Math.max(1, maxRadius);
        context.beginPath();
        context.arc(centerX, visualY, radius, 0, Math.PI * 2);
        context.stroke();
        for (let index = 0; index < 18; index++) {
          const angle = index * Math.PI * 2 / 18 + (reducedMotion ? 0 : motionTime * 0.00012);
          const distance = maxRadius * (0.24 + seedAt(index + 30) * 0.72);
          const drift = Math.sin(motionTime * 0.0005 + index) * spacing * 0.4;
          drawDot(centerX + Math.cos(angle) * (distance + drift), visualY + Math.sin(angle) * (distance + drift), spacing * 0.22, 0.28 * alpha);
        }
      } else if (scene.kind === "bendswitch") {
        const gap = Math.max(28, spacing * 5);
        const routeY = visualY;
        const bendY = routeY - Math.max(18, spacing * 3.5);
        context.beginPath();
        context.moveTo(width * 0.1, routeY);
        context.lineTo(centerX - gap / 2, routeY);
        context.moveTo(centerX + gap / 2, routeY);
        context.lineTo(width * 0.9, routeY);
        context.moveTo(centerX - gap / 2, routeY);
        context.quadraticCurveTo(centerX, bendY, centerX + gap / 2, routeY);
        context.stroke();
        context.fillStyle = "rgba(0,0,0,0.95)";
        context.fillRect(centerX - gap / 2, routeY - spacing * 2.6, gap, spacing * 5.2);
        const progress = reducedMotion ? 0.7 : (motionTime * 0.00013) % 1;
        const packetX = width * 0.1 + progress * width * 0.8;
        const packetY = packetX < centerX - gap / 2 || packetX > centerX + gap / 2
          ? routeY
          : bendY + Math.sin(progress * Math.PI) * spacing * 0.3;
        drawDot(packetX, packetY, spacing * 0.38, 0.9 * alpha);
      } else {
        const leftPulse = reducedMotion ? 0 : Math.sin(motionTime * 0.0007) * spacing * 1.5;
        context.beginPath();
        context.moveTo(width * 0.12, visualY + leftPulse);
        context.bezierCurveTo(width * 0.32, visualY - 18, centerX - 20, visualY + 18, centerX, visualY);
        context.bezierCurveTo(centerX + 20, visualY - 18, width * 0.68, visualY + 18, width * 0.88, visualY - leftPulse);
        context.stroke();
        drawDot(centerX, visualY, spacing * 0.48, 0.9 * alpha);
      }
      context.restore();
    };

    const drawPointerEffects = (now: number, scene: Scene) => {
      const pointer = pointerRef.current;
      const visibility = pointer.active ? 1 : clamp(1 - (now - pointer.lastMove) / 700);
      if (visibility <= 0.01) return;
      if (!lightReady) {
        lightX = pointer.x;
        lightY = pointer.y;
        lightReady = true;
      } else if (reducedMotion) {
        lightX = pointer.x;
        lightY = pointer.y;
      } else {
        lightX += (pointer.x - lightX) * 0.22;
        lightY += (pointer.y - lightY) * 0.22;
      }

      const radius = Math.min(250, Math.max(110, Math.max(width, height) * 0.28));
      const glow = context.createRadialGradient(lightX, lightY, 0, lightX, lightY, radius);
      glow.addColorStop(0, `rgba(255,255,255,${0.1 * visibility})`);
      glow.addColorStop(0.5, `rgba(255,255,255,${0.045 * visibility})`);
      glow.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = glow;
      context.fillRect(lightX - radius, lightY - radius, radius * 2, radius * 2);

      for (let index = 0; index < points.length; index += 2) {
        const point = points[index];
        const distance = Math.hypot(point.x - lightX, point.y - lightY);
        if (distance > radius) continue;
        const strength = (1 - smoothstep(radius * 0.22, radius, distance)) * visibility;
        drawDot(point.x, point.y, spacing * (0.14 + strength * 0.16), strength * 0.72);
      }

      if (pointer.pressing && scene.kind === "bendswitch") {
        context.save();
        context.strokeStyle = `rgba(255,255,255,${0.48 * visibility})`;
        context.lineWidth = 1.2;
        context.beginPath();
        context.moveTo(width * 0.34, height * 0.72);
        context.quadraticCurveTo(width / 2, height * 0.64, width * 0.66, height * 0.72);
        context.stroke();
        context.restore();
      } else if (pointer.pressing && scene.kind === "knot") {
        context.beginPath();
        context.moveTo(lightX, lightY);
        context.lineTo(width / 2, height * 0.72);
        context.strokeStyle = `rgba(255,255,255,${0.42 * visibility})`;
        context.lineWidth = 1;
        context.stroke();
      }

      if (!reducedMotion) {
        for (const ripple of pointer.ripples) {
          const progress = (now - ripple.started) / 950;
          if (progress < 0 || progress >= 1) continue;
          context.beginPath();
          context.arc(ripple.x, ripple.y, 6 + progress * 120, 0, Math.PI * 2);
          context.strokeStyle = `rgba(255,255,255,${(1 - progress) * 0.28})`;
          context.lineWidth = 1;
          context.stroke();
        }
      }
    };

    const drawSceneCopy = (scene: Scene, alpha: number) => {
      const centerX = width / 2;
      const brandSize = width <= 520 ? 14 : 16;
      const messageSize = width <= 520 ? 21 : Math.min(28, Math.max(23, width * 0.021));
      const lines = width <= 520 ? scene.mobileMessage : [scene.message];
      const lineHeight = messageSize * 1.34;
      const firstLineY = height * 0.52 - ((lines.length - 1) * lineHeight) / 2;
      context.save();
      context.globalAlpha = alpha;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = "rgba(255,255,255,0.72)";
      context.font = `600 ${brandSize}px Inter, ui-sans-serif, system-ui, sans-serif`;
      context.fillText(scene.brand.toUpperCase(), centerX, height * 0.43, width - 36);
      context.fillStyle = "#fff";
      context.font = `600 ${messageSize}px Inter, ui-sans-serif, system-ui, sans-serif`;
      lines.forEach((line, index) => context.fillText(line, centerX, firstLineY + index * lineHeight, width - 36));
      context.restore();
    };

    const drawScene = (scene: Scene, sceneIndex: number, now: number, alpha: number, offsetX = 0) => {
      context.save();
      context.translate(offsetX, 0);
      drawAmbientTexture(scene, now, alpha);
      drawSceneMotion(scene, now, alpha);
      drawSceneCopy(scene, alpha);
      context.restore();
      if (sceneIndex === activeSceneRef.current && alpha > 0.5) drawPointerEffects(now, scene);
    };

    const startTransition = (step: 1 | -1, now: number) => {
      direction = step;
      const base = phase === "transition" ? pendingScene : activeSceneRef.current;
      pendingScene = (base + step + scenes.length) % scenes.length;
      if (reducedMotion) {
        phase = "hold";
        activeSceneRef.current = pendingScene;
        setActiveScene(pendingScene);
        phaseStarted = now;
      } else {
        phase = "transition";
        phaseStarted = now;
      }
    };

    const draw = (now: number) => {
      frame = 0;
      if (document.hidden) return;
      if (!reducedMotion) frame = window.requestAnimationFrame(draw);
      if (!width || !height || !baseCanvas) return;
      const fpsInterval = width <= 640 ? 1000 / 24 : 1000 / 30;
      if (!reducedMotion && now - lastFrame < fpsInterval) return;
      lastFrame = now;
      time = now;
      pointerRef.current.ripples = pointerRef.current.ripples.filter((ripple) => now - ripple.started < 950);

      if (phaseStarted === 0) phaseStarted = now;
      if (!reducedMotion && phase === "hold" && now - phaseStarted >= holdDuration) startTransition(1, now);
      if (phase === "transition" && (reducedMotion || now - phaseStarted >= transitionDuration)) {
        activeSceneRef.current = pendingScene;
        setActiveScene(pendingScene);
        phase = "hold";
        phaseStarted = now;
      }

      context.drawImage(baseCanvas, 0, 0, width, height);
      if (phase === "transition" && !reducedMotion) {
        const progress = clamp((now - phaseStarted) / transitionDuration);
        const eased = smoothstep(0, 1, progress);
        const outgoing = scenes[activeSceneRef.current];
        const incoming = scenes[pendingScene];
        drawScene(outgoing, activeSceneRef.current, now, 1 - eased, -direction * eased * width * 0.035);
        drawScene(incoming, pendingScene, now, eased, direction * (1 - eased) * width * 0.035);
      } else {
        const scene = scenes[activeSceneRef.current];
        drawScene(scene, activeSceneRef.current, reducedMotion ? 0 : now, 1);
      }
      context.save();
      context.fillStyle = "rgba(255,255,255,0.36)";
      context.font = "500 10px Inter, ui-sans-serif, system-ui, sans-serif";
      context.textAlign = "right";
      context.textBaseline = "middle";
      context.fillText("CLICK · SWIPE", width - 20, height - 20);
      context.restore();
    };

    const readPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: clamp(event.clientX - rect.left, 0, rect.width), y: clamp(event.clientY - rect.top, 0, rect.height) };
    };
    const requestStaticRedraw = () => {
      if (reducedMotion && !document.hidden && !frame) frame = window.requestAnimationFrame(draw);
    };
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
      } else if (!frame) frame = window.requestAnimationFrame(draw);
    };
    const handlePointerMove = (event: PointerEvent) => {
      const position = readPointer(event);
      const pointer = pointerRef.current;
      pointer.x = position.x;
      pointer.y = position.y;
      pointer.active = true;
      pointer.lastMove = performance.now();
      requestStaticRedraw();
    };
    const handlePointerDown = (event: PointerEvent) => {
      handlePointerMove(event);
      const position = readPointer(event);
      gestureRef.current = position;
      const pointer = pointerRef.current;
      pointer.pressing = true;
      pointer.ripples.push({ ...position, started: performance.now() });
      if (pointer.ripples.length > 3) pointer.ripples.shift();
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture is optional; the gesture can still finish normally.
      }
      requestStaticRedraw();
    };
    const handlePointerUp = (event: PointerEvent) => {
      const position = readPointer(event);
      const start = gestureRef.current;
      const pointer = pointerRef.current;
      pointer.pressing = false;
      pointer.lastMove = performance.now();
      if (start) {
        const deltaX = position.x - start.x;
        const deltaY = position.y - start.y;
        if (Math.abs(deltaX) >= 46 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
          startTransition(deltaX < 0 ? 1 : -1, performance.now());
        } else if (Math.hypot(deltaX, deltaY) < 14) {
          startTransition(1, performance.now());
        }
      }
      gestureRef.current = null;
      if (event.pointerType === "touch") pointer.active = false;
      requestStaticRedraw();
    };
    const handlePointerCancel = () => {
      pointerRef.current.pressing = false;
      pointerRef.current.active = false;
      gestureRef.current = null;
      requestStaticRedraw();
    };
    const handlePointerLeave = () => {
      if (pointerRef.current.pressing) return;
      pointerRef.current.active = false;
      pointerRef.current.lastMove = performance.now();
      requestStaticRedraw();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        startTransition(1, performance.now());
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        startTransition(-1, performance.now());
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerenter", handlePointerMove);
    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerCancel);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    canvas.addEventListener("keydown", handleKeyDown);

    buildBoard();
    const observer = new ResizeObserver(buildBoard);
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
      canvas.removeEventListener("pointercancel", handlePointerCancel);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("keydown", handleKeyDown);
    };
  }, [reducedMotion]);

  const scene = scenes[activeScene];
  return (
    <canvas
      ref={canvasRef}
      className="dot-matrix-board"
      role="button"
      tabIndex={0}
      aria-label={`${scene.brand}. ${scene.message} Click or press Enter to view the next scene. Swipe horizontally to move between scenes.`}
    >
      {scene.brand} — {scene.message}
    </canvas>
  );
}
