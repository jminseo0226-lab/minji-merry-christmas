import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface CanvasEffectsHandle {
  burst: (x: number, y: number, n?: number) => void;
}

interface Flake {
  x: number;
  y: number;
  r: number;
  v: number;
  p: number;
  s: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vr: number;
  c: string;
  life: number;
}

const CONFETTI_COLORS = ['#f2c94c', '#ffffff', '#e5455a', '#3fae77', '#f5f0e3'];

export const CanvasEffects = forwardRef<CanvasEffectsHandle, { reducedMotion: boolean }>(
  function CanvasEffects({ reducedMotion }, ref) {
    const snowRef = useRef<HTMLCanvasElement>(null);
    const fxRef = useRef<HTMLCanvasElement>(null);
    const partsRef = useRef<Particle[]>([]);
    const runningRef = useRef(false);
    const rafFxRef = useRef<number | null>(null);

    // Falling snow canvas
    useEffect(() => {
      const sc = snowRef.current;
      if (!sc) return;
      const sx = sc.getContext('2d');
      if (!sx) return;

      let width = 0;
      let height = 0;
      let rafId: number | null = null;

      const sizeSnow = () => {
        const dpr = window.devicePixelRatio || 1;
        width = window.innerWidth;
        height = window.innerHeight;
        sc.width = width * dpr;
        sc.height = height * dpr;
        sx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      sizeSnow();
      window.addEventListener('resize', sizeSnow);

      const count = width < 600 ? 70 : 120;
      const flakes: Flake[] = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.6 + 0.8,
        v: Math.random() * 0.9 + 0.4,
        p: Math.random() * 6.28,
        s: Math.random() * 0.02 + 0.005,
      }));

      const drawSnow = () => {
        sx.clearRect(0, 0, width, height);
        sx.fillStyle = 'rgba(255,255,255,.85)';
        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          if (!reducedMotion) {
            f.y += f.v;
            f.p += f.s;
            f.x += Math.sin(f.p) * 0.5;
            if (f.y > height + 5) {
              f.y = -5;
              f.x = Math.random() * width;
            }
          }
          sx.beginPath();
          sx.arc(f.x, f.y, f.r, 0, 6.283);
          sx.fill();
        }
        if (!reducedMotion) {
          rafId = requestAnimationFrame(drawSnow);
        }
      };

      drawSnow();

      return () => {
        window.removeEventListener('resize', sizeSnow);
        if (rafId !== null) cancelAnimationFrame(rafId);
      };
    }, [reducedMotion]);

    // Confetti canvas sizing
    useEffect(() => {
      const fc = fxRef.current;
      if (!fc) return;
      const fx = fc.getContext('2d');
      if (!fx) return;

      const sizeFx = () => {
        const dpr = window.devicePixelRatio || 1;
        fc.width = window.innerWidth * dpr;
        fc.height = window.innerHeight * dpr;
        fx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      sizeFx();
      window.addEventListener('resize', sizeFx);

      return () => {
        window.removeEventListener('resize', sizeFx);
        if (rafFxRef.current !== null) cancelAnimationFrame(rafFxRef.current);
      };
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        burst(x: number, y: number, n = 46) {
          if (reducedMotion) return;
          const fc = fxRef.current;
          if (!fc) return;
          const fx = fc.getContext('2d');
          if (!fx) return;

          for (let i = 0; i < n; i++) {
            const a = Math.random() * 6.283;
            const s = Math.random() * 7 + 3;
            partsRef.current.push({
              x,
              y,
              vx: Math.cos(a) * s,
              vy: Math.sin(a) * s - 4,
              w: Math.random() * 7 + 4,
              h: Math.random() * 4 + 3,
              rot: Math.random() * 6,
              vr: (Math.random() - 0.5) * 0.4,
              c: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
              life: 70 + Math.random() * 30,
            });
          }

          if (!runningRef.current) {
            runningRef.current = true;
            const tick = () => {
              fx.clearRect(0, 0, window.innerWidth, window.innerHeight);
              partsRef.current = partsRef.current.filter((p) => p.life > 0);
              for (const p of partsRef.current) {
                p.vy += 0.28;
                p.vx *= 0.99;
                p.x += p.vx;
                p.y += p.vy;
                p.rot += p.vr;
                p.life -= 1;
                fx.save();
                fx.globalAlpha = Math.min(1, p.life / 30);
                fx.translate(p.x, p.y);
                fx.rotate(p.rot);
                fx.fillStyle = p.c;
                fx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                fx.restore();
              }
              if (partsRef.current.length > 0) {
                rafFxRef.current = requestAnimationFrame(tick);
              } else {
                runningRef.current = false;
                fx.clearRect(0, 0, window.innerWidth, window.innerHeight);
              }
            };
            rafFxRef.current = requestAnimationFrame(tick);
          }
        },
      }),
      [reducedMotion]
    );

    return (
      <>
        <canvas id="snow" ref={snowRef} aria-hidden="true" />
        <canvas id="fx" ref={fxRef} aria-hidden="true" />
      </>
    );
  }
);
