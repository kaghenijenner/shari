export type ConfettiOptions = {
  x?: number;
  y?: number;
  count?: number;
  angle?: number;
  spread?: number;
  power?: number;
  gravity?: number;
  scalar?: number;
};

export const CONFETTI_EVENT = "shari:confetti";

export const CONFETTI_COLORS = [
  "#f6c66f",
  "#ffe4b0",
  "#ff7d9e",
  "#ff4f89",
  "#ff9478",
  "#fff6ea",
  "#46d3ad",
  "#b28dff",
];

export function fireConfetti(options: ConfettiOptions = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<ConfettiOptions>(CONFETTI_EVENT, { detail: options }),
  );
}

/** A big celebratory moment: centre pop, side cannons and a little sparkle rain. */
export function celebrateBig() {
  if (typeof window === "undefined") return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    fireConfetti({ x: w / 2, y: h * 0.35, count: 24, power: 11, spread: 70 });
    return;
  }

  fireConfetti({
    x: w / 2,
    y: h * 0.42,
    count: w < 640 ? 90 : 150,
    angle: -90,
    spread: 78,
    power: 17,
    scalar: w < 640 ? 0.85 : 1,
  });

  window.setTimeout(() => {
    fireConfetti({ x: -10, y: h * 0.82, count: 60, angle: -62, spread: 34, power: 23 });
    fireConfetti({ x: w + 10, y: h * 0.82, count: 60, angle: -118, spread: 34, power: 23 });
  }, 140);

  window.setTimeout(() => {
    fireConfetti({
      x: w * 0.5,
      y: h * 0.18,
      count: 46,
      angle: 90,
      spread: 150,
      power: 7,
      gravity: 0.12,
      scalar: 0.75,
    });
  }, 420);
}

export function celebrateAt(x: number, y: number, count = 42) {
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  fireConfetti({
    x,
    y,
    count: reduce ? 12 : count,
    spread: 85,
    power: reduce ? 8 : 15,
    scalar: 0.85,
  });
}
