#!/usr/bin/env python3
"""Synthesize an original, loopable birthday music-box instrumental.

The result is written to public/sounds/birthday-dreams.mp3. No samples or
third-party recordings are used: every sound is generated from scratch.
"""

from __future__ import annotations

import subprocess
import tempfile
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "sounds"
WAV_PATH = Path(tempfile.gettempdir()) / "birthday-dreams.wav"
MP3_PATH = OUT_DIR / "birthday-dreams.mp3"

SR = 44100
BPM = 88.0
BEAT = 60.0 / BPM
BAR = 4.0 * BEAT
BARS = 16
LOOP = int(round(BARS * BAR * SR))
TAIL = int(6.0 * SR)
TOTAL = LOOP + TAIL
RNG = np.random.default_rng(2412)

# Eight-bar progression in D major: Dmaj9 | Bm9 | Gmaj9 | A6/9 | F#m7 | Bm11 | Em9 | A9sus4
CHORDS = [
    [50, 57, 61, 64, 66],
    [47, 54, 57, 61, 62],
    [43, 50, 54, 59, 62],
    [45, 52, 54, 59, 61],
    [42, 49, 52, 57, 61],
    [47, 54, 57, 62, 64],
    [40, 47, 50, 55, 59, 66],
    [45, 52, 55, 59, 62],
]

# Original melody. Each entry: (beat in bar, midi note, duration in beats, velocity).
MELODY = [
    # Phrase A (bars 1-8)
    [(0, 78, 0.75, 0.86), (0.75, 81, 0.75, 0.8), (1.5, 76, 0.5, 0.74), (2, 78, 1.0, 0.86), (3, 74, 0.75, 0.8)],
    [(0, 71, 0.75, 0.8), (0.75, 74, 0.75, 0.8), (1.5, 78, 0.5, 0.76), (2, 76, 1.5, 0.86)],
    [(0, 76, 0.75, 0.82), (0.75, 79, 0.75, 0.82), (1.5, 78, 0.5, 0.76), (2, 74, 0.75, 0.8), (2.75, 71, 0.75, 0.8), (3.5, 74, 0.5, 0.76)],
    [(0, 73, 1.0, 0.86), (1, 76, 0.75, 0.82), (1.75, 69, 0.5, 0.76), (2.25, 71, 0.5, 0.76), (2.75, 73, 1.25, 0.86)],
    [(0, 81, 0.75, 0.9), (0.75, 78, 0.75, 0.82), (1.5, 73, 0.5, 0.78), (2, 76, 0.75, 0.82), (2.75, 78, 0.75, 0.84), (3.5, 81, 0.5, 0.82)],
    [(0, 83, 1.0, 0.92), (1, 81, 0.5, 0.82), (1.5, 78, 0.5, 0.8), (2, 74, 0.75, 0.84), (2.75, 76, 0.75, 0.82), (3.5, 78, 0.5, 0.8)],
    [(0, 79, 0.75, 0.86), (0.75, 78, 0.75, 0.82), (1.5, 76, 0.5, 0.78), (2, 74, 0.75, 0.82), (2.75, 71, 0.75, 0.8), (3.5, 74, 0.5, 0.8)],
    [(0, 76, 1.0, 0.86), (1, 73, 0.5, 0.8), (1.5, 71, 0.5, 0.8), (2, 69, 1.75, 0.84)],
    # Phrase B (bars 9-16), a little brighter
    [(0, 81, 0.75, 0.92), (0.75, 86, 0.5, 0.88), (1.25, 81, 0.5, 0.82), (1.75, 78, 0.75, 0.86), (2.5, 76, 0.5, 0.8), (3, 78, 0.75, 0.84)],
    [(0, 74, 0.75, 0.84), (0.75, 78, 0.75, 0.84), (1.5, 83, 0.75, 0.9), (2.25, 81, 0.5, 0.84), (2.75, 78, 1.0, 0.84)],
    [(0, 79, 0.75, 0.86), (0.75, 83, 0.75, 0.9), (1.5, 81, 0.5, 0.84), (2, 78, 0.75, 0.84), (2.75, 74, 0.5, 0.8), (3.25, 76, 0.5, 0.8), (3.75, 78, 0.5, 0.82)],
    [(0, 76, 0.75, 0.86), (0.75, 73, 0.5, 0.8), (1.25, 71, 0.5, 0.8), (1.75, 69, 0.75, 0.82), (2.5, 73, 0.5, 0.8), (3, 76, 0.75, 0.84)],
    [(0, 78, 0.5, 0.84), (0.5, 81, 0.75, 0.86), (1.25, 85, 0.5, 0.86), (1.75, 83, 0.5, 0.84), (2.25, 81, 0.75, 0.86), (3, 78, 0.75, 0.84)],
    [(0, 74, 0.75, 0.84), (0.75, 78, 0.5, 0.8), (1.25, 81, 0.75, 0.86), (2, 83, 0.75, 0.88), (2.75, 81, 0.5, 0.82), (3.25, 78, 0.75, 0.84)],
    [(0, 76, 0.75, 0.84), (0.75, 79, 0.75, 0.88), (1.5, 83, 0.5, 0.86), (2, 81, 0.75, 0.88), (2.75, 79, 0.5, 0.8), (3.25, 76, 0.75, 0.82)],
    [(0, 74, 0.5, 0.82), (0.5, 76, 0.5, 0.82), (1, 73, 0.75, 0.84), (1.75, 71, 0.5, 0.8), (2.25, 69, 1.6, 0.82)],
]


def hz(midi: float) -> float:
    return 440.0 * 2.0 ** ((midi - 69.0) / 12.0)


def pan_gains(pan: float) -> tuple[float, float]:
    """Equal-power pan, pan in [-1, 1]."""
    angle = (pan + 1.0) * np.pi / 4.0
    return float(np.cos(angle)), float(np.sin(angle))


def add(buf: np.ndarray, start: int, mono: np.ndarray, gain: float, pan: float) -> None:
    if start < 0:
        mono = mono[-start:]
        start = 0
    if start >= len(buf):
        return
    end = min(start + len(mono), len(buf))
    seg = mono[: end - start] * gain
    left, right = pan_gains(pan)
    buf[start:end, 0] += seg * left
    buf[start:end, 1] += seg * right


def bell_note(freq: float, dur: float, bright: float = 1.0, tau_scale: float = 1.0) -> np.ndarray:
    """Celesta / music-box voice with a soft bell-like decay."""
    ring = max(dur, 0.2) + 2.8
    t = np.arange(int(ring * SR), dtype=np.float64) / SR
    tau = 0.95 * tau_scale * (440.0 / freq) ** 0.32
    partials = [
        (1.0, 1.0, 1.0),
        (2.004, 0.3 * bright, 0.7),
        (3.0, 0.16 * bright, 0.48),
        (4.18, 0.09 * bright, 0.34),
        (5.43, 0.045 * bright, 0.25),
        (6.8, 0.02 * bright, 0.2),
    ]
    sig = np.zeros_like(t)
    for ratio, amp, decay in partials:
        sig += amp * np.exp(-t / (tau * decay)) * np.sin(2.0 * np.pi * freq * ratio * t + RNG.uniform(0, 0.2))
    attack = 1.0 - np.exp(-t / 0.0025)
    sig *= attack
    # gentle release to silence at the very end
    tail = int(0.25 * SR)
    sig[-tail:] *= np.linspace(1.0, 0.0, tail) ** 2
    return sig


def pad_voice(freq: float, hold: float) -> np.ndarray:
    """Warm, slow-swelling string-like pad voice (mono)."""
    attack = 0.9
    release = 1.8
    length = hold + release + 0.15
    t = np.arange(int(length * SR), dtype=np.float64) / SR
    env = np.ones_like(t)
    a_n = max(1, int(attack * SR))
    env[:a_n] = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, a_n))
    rel_start = int(hold * SR)
    r_n = len(t) - rel_start
    env[rel_start:] = 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, r_n))
    trem = 1.0 + 0.06 * np.sin(2.0 * np.pi * 0.21 * t + RNG.uniform(0, 2 * np.pi))
    sig = np.zeros_like(t)
    for cents in (-4.0, 4.5):
        f = freq * 2.0 ** (cents / 1200.0)
        phase = RNG.uniform(0, 2 * np.pi)
        sig += 0.5 * np.sin(2.0 * np.pi * f * t + phase)
        sig += 0.22 * 0.5 * np.sin(2.0 * np.pi * 2.0 * f * t + phase * 0.5)
        sig += 0.07 * 0.5 * np.sin(2.0 * np.pi * 3.0 * f * t + phase * 0.3)
    return sig * env * trem


def pluck_note(freq: float) -> np.ndarray:
    """Mellow harp/marimba-like arpeggio voice."""
    ring = 1.5
    t = np.arange(int(ring * SR), dtype=np.float64) / SR
    tau = 0.5 * (440.0 / freq) ** 0.25
    sig = np.exp(-t / tau) * np.sin(2.0 * np.pi * freq * t)
    sig += 0.25 * np.exp(-t / (tau * 0.5)) * np.sin(2.0 * np.pi * 2.0 * freq * t)
    sig += 0.08 * np.exp(-t / (tau * 0.3)) * np.sin(2.0 * np.pi * 3.0 * freq * t)
    sig *= 1.0 - np.exp(-t / 0.004)
    tail = int(0.2 * SR)
    sig[-tail:] *= np.linspace(1.0, 0.0, tail) ** 2
    return sig


def bass_note(freq: float, hold: float) -> np.ndarray:
    length = hold + 0.6
    t = np.arange(int(length * SR), dtype=np.float64) / SR
    env = (1.0 - np.exp(-t / 0.02)) * np.exp(-t / 0.9)
    release_start = int(hold * SR)
    if release_start < len(t):
        env[release_start:] *= np.linspace(1.0, 0.0, len(t) - release_start) ** 1.5
    sig = np.sin(2.0 * np.pi * freq * t) + 0.22 * np.sin(2.0 * np.pi * 2.0 * freq * t) + 0.06 * np.sin(2.0 * np.pi * 3.0 * freq * t)
    return sig * env


def noise_burst(dur: float, decay: float, highpass: float = 0.85) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n) / SR
    noise = RNG.standard_normal(n)
    # one-pole high-pass: y[n] = x[n] - a*x[n-1]
    hp = np.empty_like(noise)
    hp[0] = noise[0]
    hp[1:] = noise[1:] - highpass * noise[:-1]
    env = np.exp(-t / decay) * (1.0 - np.exp(-t / 0.002))
    return hp * env


def soft_kick() -> np.ndarray:
    n = int(0.42 * SR)
    t = np.arange(n) / SR
    freq = 46.0 + 64.0 * np.exp(-t / 0.035)
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    env = np.exp(-t / 0.11) * (1.0 - np.exp(-t / 0.003))
    body = np.sin(phase) * env
    click = noise_burst(0.03, 0.008, 0.6) * 0.08
    body[: len(click)] += click
    return body


def reverb_ir(seconds: float = 2.3) -> np.ndarray:
    n = int(seconds * SR)
    t = np.arange(n) / SR
    ir = np.zeros((n, 2))
    for ch in range(2):
        noise = RNG.standard_normal(n)
        smooth = noise.copy()
        for _ in range(2):
            smooth[1:] = 0.7 * smooth[1:] + 0.3 * smooth[:-1]
        env = np.exp(-t / 0.55) * (1.0 - np.exp(-t / 0.012))
        ir[:, ch] = smooth * env
    # early reflections make the space feel friendly rather than washy
    for ms, gain in ((19, 0.32), (31, 0.22), (47, 0.16), (73, 0.1)):
        idx = int(ms / 1000.0 * SR)
        ir[idx, 0] += gain
        ir[idx + 37, 1] += gain * 0.9
    return ir / np.sqrt(np.sum(ir ** 2, axis=0, keepdims=True))


def fft_convolve(signal: np.ndarray, ir: np.ndarray) -> np.ndarray:
    n = 1 << int(np.ceil(np.log2(len(signal) + len(ir) - 1)))
    out = np.zeros((len(signal) + len(ir) - 1, 2))
    for ch in range(2):
        out[:, ch] = np.fft.irfft(np.fft.rfft(signal[:, ch], n) * np.fft.rfft(ir[:, ch], n), n)[: len(signal) + len(ir) - 1]
    return out


def build() -> np.ndarray:
    dry = np.zeros((TOTAL, 2))
    bell_bus = np.zeros((TOTAL, 2))

    # ---- Pads + bass ----
    pad_gains = [0.072, 0.058, 0.05, 0.044, 0.034, 0.028]
    for bar in range(BARS):
        chord = CHORDS[bar % 8]
        bar_start = int(round(bar * BAR * SR))
        held = (BAR + 0.12)
        for i, note in enumerate(chord):
            f = hz(note)
            gain = pad_gains[min(i, len(pad_gains) - 1)] * (0.9 if bar < 4 else 1.0)
            pan = -0.55 + 1.1 * i / (len(chord) - 1)
            add(dry, bar_start, pad_voice(f, held), gain, pan)
        # Bass enters from bar 5, soft and round
        if bar >= 4:
            root = chord[0] - 12
            for beat, length, gain in ((0.0, 1.5, 0.15), (2.0, 1.4, 0.11), (3.5, 0.4, 0.055)):
                start = bar_start + int(round(beat * BEAT * SR))
                add(dry, start, bass_note(hz(root), length * BEAT), gain * (0.85 if bar < 8 else 1.0), 0.0)

    # ---- Arpeggio (harp / marimba) ----
    for bar in range(BARS):
        chord = CHORDS[bar % 8]
        bar_start = int(round(bar * BAR * SR))
        pattern = [1, 2, 3, 4, 4, 3, 2, 1] if bar % 2 == 0 else [1, 3, 4, 3, 4, 2, 3, 2]
        for step, idx in enumerate(pattern):
            chord_idx = min(idx, len(chord) - 1)
            note = chord[chord_idx] + 12
            beat = step * 0.5
            # tiny human feel
            jitter = RNG.uniform(-0.006, 0.006)
            start = bar_start + int(round((beat * BEAT + jitter) * SR))
            gain = 0.115 if step in (0, 4) else 0.085
            if bar < 4:
                gain *= 0.85
            if bar >= 12:
                gain *= 1.08
            add(dry, start, pluck_note(hz(note)), gain, -0.35 + 0.7 * (step % 4) / 3.0)

    # ---- Lead melody (music box) ----
    for bar in range(BARS):
        bar_start = int(round(bar * BAR * SR))
        for beat, note, dur, vel in MELODY[bar]:
            jitter = RNG.uniform(-0.005, 0.005)
            start = bar_start + int(round((beat * BEAT + jitter) * SR))
            gain = 0.265 * vel
            if bar < 4:
                gain *= 0.86
            sig = bell_note(hz(note), dur * BEAT, bright=1.0, tau_scale=1.0)
            pan = np.clip((note - 78) / 30.0, -0.3, 0.3)
            add(bell_bus, start, sig, gain, pan)
            # a very soft lower octave doubles the tune for warmth
            add(dry, start, bell_note(hz(note - 12), dur * BEAT, bright=0.45, tau_scale=1.15), gain * 0.17, -pan * 0.5)

    # ---- Sparkle chimes ----
    for bar, beat, notes in ((0, 0.0, [86, 90, 93]), (8, 0.0, [86, 90, 93, 98]), (15, 2.75, [86, 90, 93])):
        start = int(round((bar * BAR + beat * BEAT) * SR))
        for i, note in enumerate(notes):
            off = start + int(round(i * BEAT * 0.125 * SR))
            add(bell_bus, off, bell_note(hz(note), 0.25, bright=0.9, tau_scale=0.7), 0.095 - i * 0.012, 0.45 - i * 0.28)

    # ---- Gentle percussion ----
    kick = soft_kick()
    for bar in range(4, BARS):
        bar_start = int(round(bar * BAR * SR))
        intensity = 0.055 if bar < 8 else 0.072
        for beat in (0.0, 2.5) if bar % 2 == 1 else (0.0, 2.0):
            add(dry, bar_start + int(round(beat * BEAT * SR)), kick, intensity, 0.0)
    for bar in range(3, BARS):
        bar_start = int(round(bar * BAR * SR))
        for step in range(16):
            if bar < 4 and step % 4 != 2:
                continue
            beat = step * 0.25
            accent = 1.0 if step % 4 == 2 else (0.55 if step % 2 == 0 else 0.38)
            gain = (0.019 if bar < 8 else 0.024) * accent * RNG.uniform(0.85, 1.12)
            shaker = noise_burst(0.11, 0.026, 0.9)
            pan = 0.35 * np.sin(step * 1.7)
            add(dry, bar_start + int(round(beat * BEAT * SR)), shaker, gain, pan)

    # ---- Ping-pong delay on bells ----
    delay = int(round(0.75 * BEAT * SR))  # dotted eighth
    wet = np.zeros((TOTAL, 2))
    tap_gain = 0.24
    src = bell_bus.copy()
    for tap in range(1, 5):
        shift = delay * tap
        if shift >= TOTAL:
            break
        seg = bell_bus[: TOTAL - shift]
        if tap % 2 == 1:
            wet[shift:, 0] += seg[:, 1] * tap_gain
            wet[shift:, 1] += seg[:, 0] * tap_gain * 0.45
        else:
            wet[shift:, 1] += seg[:, 0] * tap_gain
            wet[shift:, 0] += seg[:, 1] * tap_gain * 0.45
        tap_gain *= 0.52

    mix = dry + bell_bus + wet

    # ---- Space ----
    ir = reverb_ir(2.3)
    wet_space = fft_convolve(mix, ir)[:TOTAL]
    mix = mix + wet_space * 0.19

    # Brightness control: tame the extreme top end with a simple FFT shelf.
    spectrum = np.fft.rfft(mix, axis=0)
    freqs = np.fft.rfftfreq(len(mix), 1.0 / SR)
    shelf = 1.0 - 0.35 / (1.0 + (freqs / 6500.0) ** 2)
    spectrum *= shelf[:, None]
    mix = np.fft.irfft(spectrum, n=len(mix), axis=0)

    # ---- Fold the tail back onto the start so the loop is seamless ----
    loop = mix[:LOOP].copy()
    tail = mix[LOOP:]
    loop[: len(tail)] += tail
    if len(tail) > LOOP:  # extremely long tails wrap again
        loop += tail[:LOOP]
    # remove DC
    loop -= loop.mean(axis=0, keepdims=True)
    # micro fade at file edges (a few milliseconds) prevents clicks in players
    fade = int(0.012 * SR)
    loop[:fade] *= np.linspace(0.0, 1.0, fade)[:, None]
    loop[-fade:] *= np.linspace(1.0, 0.0, fade)[:, None]
    peak = np.max(np.abs(loop))
    rms = np.sqrt(np.mean(loop ** 2))
    target_peak = 10 ** (-1.6 / 20.0)
    loop *= target_peak / peak
    print(f"loop {LOOP / SR:.2f}s  peak {20 * np.log10(np.max(np.abs(loop))):.2f} dBFS  rms {20 * np.log10(np.sqrt(np.mean(loop ** 2))):.2f} dBFS  (pre-norm rms {20 * np.log10(rms):.2f})")
    return loop


def write_wav(path: Path, audio: np.ndarray) -> None:
    pcm = np.clip(audio, -1.0, 1.0)
    pcm = (pcm * 32767.0).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    audio = build()
    write_wav(WAV_PATH, audio)
    subprocess.run([
        "ffmpeg", "-y", "-v", "error", "-i", str(WAV_PATH),
        "-codec:a", "libmp3lame", "-b:a", "128k", "-ar", "44100", "-ac", "2",
        "-metadata", "title=Birthday Dreams", "-metadata", "artist=For Sharifa",
        str(MP3_PATH),
    ], check=True)
    WAV_PATH.unlink(missing_ok=True)
    print(MP3_PATH.relative_to(ROOT), f"{MP3_PATH.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
