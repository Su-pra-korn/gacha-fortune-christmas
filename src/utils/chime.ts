/**
 * Gentle synthesized festive chime using Web Audio API.
 * Fails silently on browsers without audio support or blocked autoplay.
 */

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(
  ctx: AudioContext,
  frequency: number,
  startOffset: number,
  duration: number,
  peakGain: number,
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(frequency, ctx.currentTime + startOffset);

  gain.gain.setValueAtTime(0.0001, ctx.currentTime + startOffset);
  gain.gain.exponentialRampToValueAtTime(peakGain, ctx.currentTime + startOffset + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startOffset + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(ctx.currentTime + startOffset);
  osc.stop(ctx.currentTime + startOffset + duration + 0.02);
}

export function playShakeJingle(enabled: boolean): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    // Soft sleigh-bell triad arpeggio
    playTone(ctx, 1046.5, 0.0, 0.16, 0.045); // C6
    playTone(ctx, 1318.5, 0.12, 0.16, 0.04); // E6
    playTone(ctx, 1568.0, 0.24, 0.22, 0.04); // G6
  } catch {
    // Ignore audio errors gracefully
  }
}

export function playRevealChime(enabled: boolean): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    // Warm resolving music-box chime
    playTone(ctx, 783.99, 0.0, 0.35, 0.045); // G5
    playTone(ctx, 1046.5, 0.09, 0.45, 0.05); // C6
    playTone(ctx, 1318.5, 0.18, 0.55, 0.04); // E6
  } catch {
    // Ignore audio errors gracefully
  }
}
