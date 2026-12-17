import { useEffect, useRef, useState } from "react";

type Scene = {
  kind: "mowet" | "bendswitch" | "knot";
  title: string;
  descriptor: string;
  mobileDescriptor: [string, string];
  tagline: string;
};
type Phase = "hold" | "exit" | "enter";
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
    title: "Mowet.",
    descriptor: "AI that finds signal in deep research.",
    mobileDescriptor: ["Finds signal", "in deep research."],
    tagline: "Built to reason, not just reply.",
  },
  {
    kind: "bendswitch",
    title: "BendSwitch.",
    descriptor: "Keeps data moving around network blocks.",
    mobileDescriptor: ["Routes around", "network blocks."],
    tagline: "When the path blocks, the network bends.",
  },
  {
    kind: "knot",
    title: "Knot.s",
    descriptor: "Connects AI reasoning to open networks.",
    mobileDescriptor: ["Connects AI", "to open networks."],
    tagline: "Intelligence needs a path to travel.",
  },
];

const holdDuration = 5600;
const exitDuration = 1050;
const enterDuration = 1250;
const pullEntryDuration = 1080;
const ticker = "REASONING AI · DEEP RESEARCH · OPEN NETWORK ROUTING ·";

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
  const [entryOpen, setEntryOpen] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const hasRevealedRef = useRef(entryOpen);
  const entryStartedAtRef = useRef<number | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    let timer = 0;
    let observer: IntersectionObserver | null = null;
    let observedInitialIntersection = false;
    let hasExitedViewport = false;

    const revealOnce = () => {
      if (hasRevealedRef.current) return;
      hasRevealedRef.current = true;
      entryStartedAtRef.current = performance.now();
      if (timer) window.clearTimeout(timer);
      setEntryOpen(true);
    };

    if (reducedMotion) {
      revealOnce();
      return;
    }

    const canvas = canvasRef.current;
    timer = window.setTimeout(revealOnce, 1250);
    const handleScroll = () => {
      if (window.scrollY > 40) revealOnce();
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    if (window.scrollY > 40) revealOnce();

    if (canvas && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (!observedInitialIntersection) {
          observedInitialIntersection = true;
          hasExitedViewport = !entry.isIntersecting;
          return;
        }
        if (!entry.isIntersecting) hasExitedViewport = true;
        else if (hasExitedViewport) revealOnce();
      });
      observer.observe(canvas);
    }

    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
      observer?.disconnect();
    };
  }, [reducedMotion]);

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
    let phase: Phase = "hold";
    let phaseStarted = 0;
    let pendingScene = (activeSceneRef.current + 1) % scenes.length;
    let direction: 1 | -1 = 1;
    let lightX = 0;
    let lightY = 0;
    let lightReady = false;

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
      const glowRadius = Math.max(width, height) * 0.82;
      const background = baseContext.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, glowRadius);
      background.addColorStop(0, "#161616");
      background.addColorStop(0.56, "#0d0d0d");
      background.addColorStop(1, "#070707");
      baseContext.fillStyle = background;
      baseContext.fillRect(0, 0, width, height);
      for (const point of points) {
        baseContext.beginPath();
        baseContext.arc(point.x, point.y, Math.max(0.8, spacing * 0.1), 0, Math.PI * 2);
        baseContext.fillStyle = "rgba(255,255,255,0.12)";
        baseContext.fill();
      }
    };

    const drawDot = (x: number, y: number, radius: number, alpha: number) => {
      if (alpha <= 0.01) return;
      const previousAlpha = context.globalAlpha;
      context.globalAlpha = previousAlpha * alpha;
      context.fillStyle = "#FFFFFF";
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
      context.globalAlpha = previousAlpha;
    };

    const rippleOffset = (x: number, y: number, now: number) => {
      if (reducedMotion) return { x: 0, y: 0 };
      let offsetX = 0;
      let offsetY = 0;
      for (const ripple of pointerRef.current.ripples) {
        const progress = clamp((now - ripple.started) / 1000);
        if (progress >= 1) continue;
        const dx = x - ripple.x;
        const dy = y - ripple.y;
        const distance = Math.hypot(dx, dy) || 1;
        const ringRadius = 10 + progress * 116;
        const proximity = Math.exp(-Math.pow((distance - ringRadius) / 30, 2));
        const strength = proximity * (1 - progress) * 5;
        offsetX += (dx / distance) * strength;
        offsetY += (dy / distance) * strength;
      }
      return { x: offsetX, y: offsetY };
    };

    const getPointerVisibility = (now: number) => {
      const pointer = pointerRef.current;
      return pointer.active ? 1 : clamp(1 - (now - pointer.lastMove) / 760);
    };

    const drawPointerEffects = (now: number) => {
      const pointer = pointerRef.current;
      const visibility = getPointerVisibility(now);
      if (visibility <= 0.01) return;
      if (!lightReady) {
        lightX = pointer.x;
        lightY = pointer.y;
        lightReady = true;
      } else if (reducedMotion) {
        lightX = pointer.x;
        lightY = pointer.y;
      } else {
        lightX += (pointer.x - lightX) * 0.2;
        lightY += (pointer.y - lightY) * 0.2;
      }

      const radius = Math.min(220, Math.max(96, Math.max(width, height) * 0.25));
      const glow = context.createRadialGradient(lightX, lightY, 0, lightX, lightY, radius);
      glow.addColorStop(0, `rgba(255,255,255,${0.085 * visibility})`);
      glow.addColorStop(0.5, `rgba(255,255,255,${0.032 * visibility})`);
      glow.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = glow;
      context.fillRect(lightX - radius, lightY - radius, radius * 2, radius * 2);

      for (let index = 0; index < points.length; index += 2) {
        const point = points[index];
        const distance = Math.hypot(point.x - lightX, point.y - lightY);
        if (distance > radius) continue;
        const strength = (1 - smoothstep(radius * 0.18, radius, distance)) * visibility;
        const nudge = rippleOffset(point.x, point.y, now);
        drawDot(point.x + nudge.x, point.y + nudge.y, spacing * (0.12 + strength * 0.13), strength * 0.56);
      }

      if (!reducedMotion) {
        for (const ripple of pointer.ripples) {
          const progress = clamp((now - ripple.started) / 1000);
          if (progress >= 1) continue;
          context.beginPath();
          context.arc(ripple.x, ripple.y, 10 + progress * 116, 0, Math.PI * 2);
          context.strokeStyle = `rgba(255,255,255,${(1 - progress) * 0.18 * visibility})`;
          context.lineWidth = 1;
          context.stroke();
        }
      }
    };

    const drawMowetFocusLine = (now: number, alpha: number) => {
      const visibility = getPointerVisibility(now);
      const focusX = lightReady ? lightX : pointerRef.current.x;
      const focusY = height * 0.755;
      const left = width * 0.16;
      const right = width * 0.84;
      const halfFocus = Math.max(30, width * 0.11);
      context.save();
      context.globalAlpha = alpha;
      context.beginPath();
      const steps = 40;
      for (let step = 0; step <= steps; step++) {
        const x = left + (right - left) * step / steps;
        const distance = Math.abs(x - focusX);
        const focus = pointerRef.current.active || now - pointerRef.current.lastMove < 760
          ? Math.exp(-Math.pow(distance / halfFocus, 2)) * visibility
          : 0;
        const y = focusY - focus * 2.6;
        if (step === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.strokeStyle = "rgba(255,255,255,0.2)";
      context.lineWidth = 1;
      context.stroke();

      if (visibility > 0.01 && (pointerRef.current.active || now - pointerRef.current.lastMove < 760)) {
        const focus = context.createLinearGradient(focusX - halfFocus, 0, focusX + halfFocus, 0);
        focus.addColorStop(0, "rgba(255,255,255,0)");
        focus.addColorStop(0.5, `rgba(255,255,255,${0.44 * visibility})`);
        focus.addColorStop(1, "rgba(255,255,255,0)");
        context.beginPath();
        context.moveTo(Math.max(left, focusX - halfFocus), focusY - 2.6);
        context.lineTo(Math.min(right, focusX + halfFocus), focusY - 2.6);
        context.strokeStyle = focus;
        context.lineWidth = 1.2;
        context.stroke();
      }
      context.restore();
    };

    const drawMowetNote = (now: number, alpha: number) => {
      const pointer = pointerRef.current;
      const visibility = getPointerVisibility(now);
      if (!lightReady || visibility <= 0.01 || (!pointer.active && now - pointer.lastMove > 760)) return;
      const note = "Most answers are just noise.";
      const inCopyZone = lightY > height * 0.36 && lightY < height * 0.67;
      const noteX = clamp(lightX + 14, 8, width - 202);
      const noteY = inCopyZone
        ? clamp(height * 0.69, 18, height - 34)
        : clamp(lightY + 22, 18, height - 34);
      context.save();
      context.globalAlpha = alpha * visibility;
      context.font = "500 11px ui-monospace, SFMono-Regular, Menlo, monospace";
      context.textAlign = "left";
      context.textBaseline = "middle";
      context.fillStyle = "rgba(255,255,255,0.62)";
      context.fillText(note, noteX, noteY, Math.min(194, width - 16));
      context.restore();
    };

    const drawSceneCopy = (scene: Scene, alpha: number) => {
      const centerX = width / 2;
      const mobile = width <= 430;
      const titleSize = mobile ? 25 : 31;
      const descriptorSize = mobile ? 19 : Math.min(27, Math.max(23, width * 0.021));
      const lines = mobile ? scene.mobileDescriptor : [scene.descriptor];
      const lineHeight = descriptorSize * 1.3;
      const firstLineY = height * 0.515 - ((lines.length - 1) * lineHeight) / 2;
      context.save();
      context.globalAlpha = alpha;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = "#FFFFFF";
      context.font = `650 ${titleSize}px Inter, ui-sans-serif, system-ui, sans-serif`;
      context.fillText(scene.title, centerX, height * 0.425, width - 36);
      context.font = `600 ${descriptorSize}px Inter, ui-sans-serif, system-ui, sans-serif`;
      lines.forEach((line, index) => context.fillText(line, centerX, firstLineY + index * lineHeight, width - 36));
      context.fillStyle = "rgba(255,255,255,0.7)";
      context.font = `${mobile ? 11 : 12}px Inter, ui-sans-serif, system-ui, sans-serif`;
      context.fillText(scene.tagline, centerX, height * 0.64, width - 36);
      context.restore();
    };

    const drawBendSwitchCue = (alpha: number) => {
      const centerX = width / 2;
      const routeY = height * 0.735;
      const gap = Math.max(32, Math.min(58, width * 0.12));
      const bendY = routeY - Math.min(15, height * 0.035);
      context.save();
      context.globalAlpha = alpha;
      context.lineWidth = 1;
      context.strokeStyle = "rgba(255,255,255,0.32)";
      context.beginPath();
      context.moveTo(width * 0.1, routeY);
      context.lineTo(centerX - gap / 2, routeY);
      context.moveTo(centerX + gap / 2, routeY);
      context.lineTo(width * 0.9, routeY);
      context.moveTo(centerX - gap / 2, routeY);
      context.quadraticCurveTo(centerX, bendY, centerX + gap / 2, routeY);
      context.stroke();
      context.restore();
    };

    const drawKnotCue = (alpha: number) => {
      const centerX = width / 2;
      const centerY = height * 0.735;
      context.save();
      context.globalAlpha = alpha;
      context.lineWidth = 1;
      context.strokeStyle = "rgba(255,255,255,0.3)";
      context.beginPath();
      context.moveTo(width * 0.12, centerY - 4);
      context.bezierCurveTo(width * 0.31, centerY - 4, centerX - width * 0.08, centerY + 4, centerX, centerY);
      context.stroke();
      context.beginPath();
      context.moveTo(width * 0.88, centerY + 4);
      context.bezierCurveTo(width * 0.69, centerY + 4, centerX + width * 0.08, centerY - 4, centerX, centerY);
      context.stroke();
      drawDot(centerX, centerY, spacing * 0.22, 0.58);
      context.restore();
    };

    const drawTicker = (now: number, alpha: number) => {
      const separatorY = height - 31;
      context.save();
      context.globalAlpha = alpha;
      context.strokeStyle = "rgba(255,255,255,0.10)";
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(0, separatorY);
      context.lineTo(width, separatorY);
      context.stroke();
      context.fillStyle = "rgba(255,255,255,0.28)";
      context.font = `${width <= 430 ? 9 : 10}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      const drift = reducedMotion ? 0 : Math.sin(now * 0.0001) * 10;
      context.fillText(ticker, width / 2 + drift, height - 15, width - 24);
      context.restore();
    };

    const drawDoorEdge = (now: number) => {
      const openedAt = entryStartedAtRef.current;
      if (reducedMotion || openedAt === null) return;
      const progress = clamp((now - openedAt) / pullEntryDuration);
      if (progress >= 1) return;
      const strength = 0.3 * Math.pow(1 - progress, 1.15);
      const edgeGlow = context.createLinearGradient(width - 22, 0, width, 0);
      edgeGlow.addColorStop(0, "rgba(255,255,255,0)");
      edgeGlow.addColorStop(0.68, `rgba(255,255,255,${strength * 0.14})`);
      edgeGlow.addColorStop(1, `rgba(255,255,255,${strength * 0.5})`);
      context.fillStyle = edgeGlow;
      context.fillRect(width - 22, 0, 22, height);
      context.fillStyle = `rgba(255,255,255,${strength})`;
      context.fillRect(width - 1.5, 0, 1.5, height);
    };

    const drawScene = (scene: Scene, now: number, alpha: number, offsetX = 0) => {
      context.save();
      context.translate(offsetX, 0);
      if (scene.kind === "mowet") drawMowetFocusLine(now, alpha);
      if (scene.kind === "bendswitch") drawBendSwitchCue(alpha);
      if (scene.kind === "knot") drawKnotCue(alpha);
      drawSceneCopy(scene, alpha);
      if (scene.kind === "mowet") drawMowetNote(now, alpha);
      context.restore();
    };

    const startTransition = (step: 1 | -1, now: number) => {
      direction = step;
      const base = phase === "exit" ? pendingScene : activeSceneRef.current;
      pendingScene = (base + step + scenes.length) % scenes.length;
      if (reducedMotion) {
        phase = "hold";
        activeSceneRef.current = pendingScene;
        setActiveScene(pendingScene);
        phaseStarted = now;
      } else {
        phase = "exit";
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
      pointerRef.current.ripples = pointerRef.current.ripples.filter((ripple) => now - ripple.started < 1000);
      if (hasRevealedRef.current && entryStartedAtRef.current === null) entryStartedAtRef.current = now;
      if (phaseStarted === 0 && hasRevealedRef.current) {
        phaseStarted = (entryStartedAtRef.current ?? now) + (reducedMotion ? 0 : pullEntryDuration);
      }

      if (hasRevealedRef.current && !reducedMotion && phase === "hold" && now - phaseStarted >= holdDuration) {
        startTransition(1, now);
      }
      if (phase === "exit" && (reducedMotion || now - phaseStarted >= exitDuration)) {
        activeSceneRef.current = pendingScene;
        setActiveScene(pendingScene);
        phase = "enter";
        phaseStarted = now;
      }
      if (phase === "enter" && (reducedMotion || now - phaseStarted >= enterDuration)) {
        phase = "hold";
        phaseStarted = now;
      }

      context.drawImage(baseCanvas, 0, 0, width, height);
      drawPointerEffects(now);
      if (phase === "exit" && !reducedMotion) {
        const progress = smoothstep(0, 1, (now - phaseStarted) / exitDuration);
        const outgoing = scenes[activeSceneRef.current];
        drawScene(outgoing, now, 1 - progress, -direction * progress * width * 0.012);
      } else if (phase === "enter" && !reducedMotion) {
        const progress = smoothstep(0, 1, (now - phaseStarted) / enterDuration);
        const incoming = scenes[activeSceneRef.current];
        drawScene(incoming, now, progress, direction * (1 - progress) * width * 0.012);
      } else {
        drawScene(scenes[activeSceneRef.current], reducedMotion ? 0 : now, 1);
      }
      if (hasRevealedRef.current) drawDoorEdge(now);
      drawTicker(reducedMotion ? 0 : now, 1);
    };

    const readPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: clamp(event.clientX - rect.left, 0, rect.width),
        y: clamp(event.clientY - rect.top, 0, rect.height),
      };
    };
    const requestStaticRedraw = () => {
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
        // Pointer capture is optional; normal pointer-up handling remains available.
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
      if (frame) window.cancelAnimationFrame(frame);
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
      role="img"
      tabIndex={entryOpen ? 0 : -1}
      aria-hidden={!entryOpen}
      aria-label={`${scene.title} ${scene.descriptor} ${scene.tagline} Interactive canvas: use arrow keys, click, or swipe to change scenes.`}
      style={{
        opacity: entryOpen ? 1 : 0,
        transform: entryOpen ? "translateX(0%)" : "translateX(-100%)",
        transition: reducedMotion
          ? "none"
          : `transform ${pullEntryDuration}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${pullEntryDuration}ms cubic-bezier(0.22, 1, 0.36, 1)`,
        pointerEvents: entryOpen ? "auto" : "none",
        willChange: entryOpen ? "auto" : "transform, opacity",
      }}
    >
      {scene.title} {scene.descriptor} {scene.tagline}
    </canvas>
  );
}
