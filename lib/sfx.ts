type AudioContextCtor = typeof AudioContext;

let context: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor: AudioContextCtor | undefined =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: AudioContextCtor }).webkitAudioContext;
  if (!Ctor) return null;
  if (!context) {
    try {
      context = new Ctor();
    } catch {
      return null;
    }
  }
  if (context.state === "suspended") {
    void context.resume().catch(() => {});
  }
  return context;
}

function bell(
  ctx: AudioContext,
  frequency: number,
  startAt: number,
  duration: number,
  volume: number,
  type: OscillatorType = "sine",
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, startAt);
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(startAt);
  osc.stop(startAt + duration + 0.05);
}

/** Soft, twinkly chime used for taps and reveals. */
export function playChime(root = 523.25) {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime + 0.01;
  const ratios = [1, 1.25, 1.5, 2];
  ratios.forEach((ratio, index) => {
    bell(ctx, root * ratio, now + index * 0.055, 0.55 + index * 0.08, 0.045 / (1 + index * 0.35));
  });
}

/** Tiny, muted click for tabs and buttons. */
export function playTick(frequency = 760) {
  const ctx = getContext();
  if (!ctx) return;
  bell(ctx, frequency, ctx.currentTime + 0.005, 0.07, 0.03, "triangle");
}

/** A breathy poof for blown-out candles. */
export function playPuff() {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const length = Math.floor(ctx.sampleRate * 0.32);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    const t = i / length;
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.2);
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(900, now);
  filter.frequency.exponentialRampToValueAtTime(220, now + 0.3);
  filter.Q.value = 0.8;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.11, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start(now);
}
