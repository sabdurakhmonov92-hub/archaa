let audioCtx: AudioContext | null = null;
let songTimer: ReturnType<typeof setInterval> | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

export function playBellChime(
  enabled: boolean,
  variant: "tap" | "gift" | "spark" | "correct" | "wrong" | "grow" = "tap",
): void {
  if (!enabled) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const freqs =
      variant === "gift" || variant === "grow"
        ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
        : variant === "correct"
          ? [587.33, 739.99, 880, 1174.66]
          : variant === "wrong"
            ? [311.13, 246.94]
            : variant === "spark"
              ? [880, 1174.66, 1567.98]
              : [783.99, 1046.5];

    const type: OscillatorType =
      variant === "wrong" ? "sawtooth" : variant === "gift" || variant === "grow" ? "triangle" : "sine";

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      const step = variant === "wrong" ? 0.11 : 0.06;
      osc.frequency.setValueAtTime(freq, now + idx * step);

      gain.gain.setValueAtTime(0.0001, now + idx * step);
      gain.gain.exponentialRampToValueAtTime(variant === "wrong" ? 0.045 : 0.075, now + idx * step + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * step + 0.42);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * step);
      osc.stop(now + idx * step + 0.45);
    });
  } catch {
    // Ignore audio errors when blocked by autoplay policy
  }
}

// Cheerful Jingle Bells loop for Stage 4 (15+ friends Xorovod)
const JINGLE_NOTES: Array<[number, number]> = [
  [659.25, 0.25], [659.25, 0.25], [659.25, 0.5],
  [659.25, 0.25], [659.25, 0.25], [659.25, 0.5],
  [659.25, 0.25], [783.99, 0.25], [523.25, 0.35], [587.33, 0.15], [659.25, 0.75],
  [698.46, 0.25], [698.46, 0.25], [698.46, 0.35], [698.46, 0.15],
  [698.46, 0.25], [659.25, 0.25], [659.25, 0.25], [659.25, 0.12], [659.25, 0.13],
  [659.25, 0.25], [587.33, 0.25], [587.33, 0.25], [659.25, 0.25], [587.33, 0.45], [783.99, 0.55],
];

export function startHolidaySong(enabled: boolean): void {
  stopHolidaySong();
  if (!enabled) return;
  let idx = 0;

  const tick = () => {
    const ctx = getCtx();
    if (!ctx) return;
    const [freq, dur] = JINGLE_NOTES[idx % JINGLE_NOTES.length]!;
    idx += 1;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.038, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.18, dur * 0.85));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur);
    } catch {
      // Ignore audio errors
    }
  };

  tick();
  songTimer = setInterval(tick, 340);
}

export function stopHolidaySong(): void {
  if (songTimer) {
    clearInterval(songTimer);
    songTimer = null;
  }
}
