let device: AudioContext | undefined;

const tone = (
  ctx: AudioContext,
  start: number,
  end: number,
  duration: number,
  delay = 0,
  gain = 0.045,
) => {
  const source = ctx.createOscillator();
  const volume = ctx.createGain();
  const at = ctx.currentTime + delay;

  source.frequency.setValueAtTime(start, at);
  source.frequency.exponentialRampToValueAtTime(end, at + duration);
  volume.gain.setValueAtTime(0.001, at);
  volume.gain.linearRampToValueAtTime(gain, at + 0.009);
  volume.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  source.connect(volume).connect(ctx.destination);
  source.start(at);
  source.stop(at + duration + 0.01);
};

export const playEffect = (name?: string): void => {
  try {
    const ctx = (device ??= new AudioContext());

    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => undefined);
    }
    if (name === 'prince') {
      tone(ctx, 420, 770, 0.115, 0, 0.047);
      tone(ctx, 620, 390, 0.125, 0.096, 0.046);
    } else if (name === 'cook') {
      [0.06, 0.21, 0.35, 0.59, 0.7, 0.79, 0.85].forEach((time, i) => {
        const pitch = 160 + (i % 3) * 52;

        tone(ctx, pitch, pitch * 3, 0.12, time, 0.063);
      });
    } else if (name === 'reward') {
      tone(ctx, 1120, 1118, 0.29, 0, 0.033);
      tone(ctx, 1680, 1677, 0.36, 0.075, 0.024);
    } else if (name === 'pack' || name === 'deal') {
      const offsets = name === 'deal' ? [0, 0.14, 0.28] : [0];

      offsets.forEach((time) => {
        tone(ctx, 320, 115, 0.11, time, 0.08);
        tone(ctx, 510, 1610, 0.17, time + 0.21, 0.023);
      });
    } else {
      tone(ctx, 460, 220, 0.075);
    }
  } catch {
    /* Audio is optional on browsers with restricted playback. */
  }
};

export const releaseAudio = (): void => {
  void device?.close().catch(() => undefined);
  device = undefined;
};
