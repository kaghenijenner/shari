"use client";

import { useEffect, useRef } from "react";
import {
  CONFETTI_COLORS,
  CONFETTI_EVENT,
  type ConfettiOptions,
} from "@/lib/celebrate";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  shape: 0 | 1 | 2 | 3;
  rot: number;
  vr: number;
  flip: number;
  flipSpeed: number;
  life: number;
  maxLife: number;
  gravity: number;
  sway: number;
  phase: number;
};

function ConfettiCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef(0);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const viewportRef = useRef({ w: 0, h: 0, dpr: 1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctxRef.current = ctx;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      viewportRef.current = { w, h, dpr };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const burst = (options: ConfettiOptions) => {
      const { w: vw, h: vh } = viewportRef.current;
      const count = Math.max(1, Math.round(options.count ?? 70));
      const x = options.x ?? vw / 2;
      const y = options.y ?? vh * 0.42;
      const angle = options.angle ?? -90;
      const spread = options.spread ?? 70;
      const power = options.power ?? 14;
      const gravity = options.gravity ?? 0.38;
      const scalar = options.scalar ?? 1;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      for (let i = 0; i < count; i += 1) {
        const theta = ((angle + (Math.random() - 0.5) * spread) * Math.PI) / 180;
        const speed = power * (42 + Math.random() * 38) * (reduce ? 0.45 : 1);
        const isStreamer = Math.random() < 0.14;
        const baseW = (isStreamer ? 5 : 6 + Math.random() * 6) * scalar;
        const baseH = (isStreamer ? 15 + Math.random() * 14 : 8 + Math.random() * 8) * scalar;
        const maxLife = 2.4 + Math.random() * 2.1;
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 18,
          y: y + (Math.random() - 0.5) * 12,
          vx: Math.cos(theta) * speed * (0.55 + Math.random() * 0.75),
          vy: Math.sin(theta) * speed * (0.55 + Math.random() * 0.75),
          w: baseW,
          h: baseH,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          shape: (isStreamer ? 3 : Math.floor(Math.random() * 3)) as Particle["shape"],
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 10,
          flip: Math.random() * Math.PI * 2,
          flipSpeed: 5 + Math.random() * 9,
          life: maxLife,
          maxLife,
          gravity,
          sway: 25 + Math.random() * 70,
          phase: Math.random() * Math.PI * 2,
        });
      }

      if (rafRef.current === null) {
        lastRef.current = performance.now();
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const drawParticle = (p: Particle) => {
      const alpha = Math.min(1, p.life / 0.55);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);

      if (p.shape === 3) {
        // A curling streamer
        ctx.rotate(Math.sin(p.flip) * 0.5 + p.rot * 0.25);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.w * 0.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, -p.h / 2);
        ctx.bezierCurveTo(p.w * 2.2, -p.h / 4, -p.w * 2.2, p.h / 4, 0, p.h / 2);
        ctx.stroke();
      } else {
        ctx.rotate(p.rot);
        const squash = Math.cos(p.flip);
        ctx.scale(1, Math.max(0.18, Math.abs(squash)));
        ctx.fillStyle = p.color;
        if (p.shape === 0) {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else if (p.shape === 1) {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // A tiny diamond / sparkle
          ctx.beginPath();
          ctx.moveTo(0, -p.h * 0.78);
          ctx.lineTo(p.w * 0.62, 0);
          ctx.lineTo(0, p.h * 0.78);
          ctx.lineTo(-p.w * 0.62, 0);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastRef.current) / 1000, 0.04);
      lastRef.current = now;
      const { w: vw, h: vh } = viewportRef.current;
      ctx.clearRect(0, 0, vw, vh);

      const alive: Particle[] = [];
      for (const p of particlesRef.current) {
        p.life -= dt;
        if (p.life <= 0) continue;
        const drag = Math.exp(-0.9 * dt);
        p.vx *= drag;
        p.vy = p.vy * Math.exp(-0.18 * dt) + p.gravity * 2400 * dt;
        p.vx += Math.sin(now / 1000 * 3.2 + p.phase) * p.sway * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.flip += p.flipSpeed * dt;
        if (p.y > vh + 40 && p.vy > 0) continue;
        if (p.x < -80 || p.x > vw + 80) continue;
        alive.push(p);
        drawParticle(p);
      }
      particlesRef.current = alive;

      if (alive.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        ctx.clearRect(0, 0, vw, vh);
      }
    };

    const onConfetti = (event: Event) => {
      burst((event as CustomEvent<ConfettiOptions>).detail ?? {});
    };

    window.addEventListener(CONFETTI_EVENT, onConfetti as EventListener);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener(CONFETTI_EVENT, onConfetti as EventListener);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      particlesRef.current = [];
    };
  }, []);

  return <canvas ref={canvasRef} className="confetti-canvas" aria-hidden="true" />;
}

const SPARK_COLORS = ["#f6c66f", "#ffe4b0", "#ff8fac", "#fff6ea", "#ffb38f"];

function SparkleTrail() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lastMove = 0;
    let lastX = 0;
    let lastY = 0;

    const spawn = (x: number, y: number, amount: number, strength = 1) => {
      for (let i = 0; i < amount; i += 1) {
        const el = document.createElement("span");
        const kind = Math.random() < 0.52 ? "star" : Math.random() < 0.72 ? "dot" : "heart";
        el.className = `spark spark--${kind}`;
        const size = 5 + Math.random() * (kind === "heart" ? 7 : 6);
        const angle = Math.random() * Math.PI * 2;
        const distance = (14 + Math.random() * 28) * strength;
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.color = SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];
        el.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
        el.style.setProperty("--dy", `${Math.sin(angle) * distance - 14 * strength}px`);
        el.style.setProperty("--rot", `${(Math.random() - 0.5) * 260}deg`);
        el.style.setProperty("--dur", `${(620 + Math.random() * 420).toFixed(0)}ms`);
        layer.appendChild(el);
        window.setTimeout(() => el.remove(), 1150);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!event.isPrimary) return;
      const amount = event.pointerType === "mouse" ? 2 : 6;
      spawn(event.clientX, event.clientY, amount, 1);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - lastMove < 55) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      if (dx * dx + dy * dy < 160) return;
      lastMove = now;
      lastX = event.clientX;
      lastY = event.clientY;
      spawn(event.clientX, event.clientY, 1, 0.7);
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <div ref={layerRef} className="spark-layer" aria-hidden="true" />;
}

export function CelebrationLayer() {
  return (
    <>
      <ConfettiCanvas />
      <SparkleTrail />
    </>
  );
}
