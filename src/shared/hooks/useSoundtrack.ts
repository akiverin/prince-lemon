import * as React from 'react';

const VOLUME = 0.36;

export const useSoundtrack = (enabled: boolean, duck: boolean): void => {
  const player = React.useRef<HTMLAudioElement | null>(null);
  const initiated = React.useRef(false);

  React.useEffect(() => {
    const track = new Audio();

    track.loop = true;
    track.volume = VOLUME;
    track.preload = 'none';
    track.src = import.meta.env.BASE_URL + 'audio/prince-swing.mp3';
    player.current = track;

    return () => {
      track.pause();
      track.removeAttribute('src');
      track.load();
      player.current = null;
    };
  }, []);

  React.useEffect(() => {
    const track = player.current;

    if (!track) {
      return;
    }

    const sync = () => {
      if (!enabled || document.hidden) {
        track.pause();
      } else if (initiated.current && track.paused) {
        void track.play().catch(() => undefined);
      }
    };
    const engage = () => {
      initiated.current = true;
      sync();
    };

    // A gesture starts playback; returning to the tab only resumes a previously started track.
    sync();
    document.addEventListener('click', engage, true);
    document.addEventListener('visibilitychange', sync);

    return () => {
      document.removeEventListener('click', engage, true);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [enabled]);

  // Briefly give the bubbling pot and the coin trail room over the score.
  React.useEffect(() => {
    const track = player.current;

    if (!track || !enabled) {
      return;
    }
    const start = track.volume;
    const target = duck ? VOLUME * 0.62 : VOLUME;

    if (start === target) {
      return;
    }
    const since = performance.now();
    const duration = duck ? 165 : 580;
    let frame = 0;
    const fade = (time: number) => {
      const t = Math.min(1, Math.max(0, (time - since) / duration));

      track.volume = start + (target - start) * t;
      if (t < 1) {
        frame = requestAnimationFrame(fade);
      }
    };

    frame = requestAnimationFrame(fade);

    return () => cancelAnimationFrame(frame);
  }, [duck, enabled]);
};
