import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CanvasEffects, type CanvasEffectsHandle } from './components/CanvasEffects';
import { DrawStation } from './components/DrawStation';
import { GiftStation } from './components/GiftStation';
import { QuizStation } from './components/QuizStation';

const TITLE_TEXT = 'PHOTO BOOTH';

function getDdayText(): string {
  const n = new Date();
  const a = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  const x = new Date(n.getFullYear(), 11, 25);
  const d = Math.round((x.getTime() - a.getTime()) / 864e5);
  if (d > 0) return `크리스마스까지 D-${d}`;
  if (d === 0) return '오늘이 그날이다. 메리 크리스마스';
  return '크리스마스는 지났지만 선물은 유효';
}

export default function App() {
  const fxRef = useRef<CanvasEffectsHandle>(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const handleBurst = useCallback((x: number, y: number, n?: number) => {
    fxRef.current?.burst(x, y, n);
  }, []);

  const titleLetters = useMemo(() => {
    return Array.from(TITLE_TEXT).map((ch, i) => {
      if (ch === ' ') return { ch, space: true, y: 0, r: 0, key: i };
      const r = (((i * 37) % 7) - 3) * 0.9;
      const y = (((i * 53) % 5) - 2) * 1.2;
      return { ch, space: false, y, r, key: i };
    });
  }, []);

  const ddayText = useMemo(() => getDdayText(), []);

  return (
    <>
      <CanvasEffects ref={fxRef} reducedMotion={reducedMotion} />

      <main className="booth">
        <header className="sign">
          <p className="sm">MINJI ONLY · X-MAS 2026</p>
          <h1 id="title" aria-label="PHOTO BOOTH">
            {titleLetters.map((item) =>
              item.space ? (
                ' '
              ) : (
                <span
                  key={item.key}
                  aria-hidden="true"
                  style={{ transform: `translateY(${item.y}px) rotate(${item.r}deg)` }}
                >
                  {item.ch}
                </span>
              )
            )}
          </h1>
        </header>

        <div className="inner">
          <section className="station" aria-labelledby="hi">
            <p className="hello" id="hi">
              HAPPY CHRISTMAS
            </p>
            <p className="to">
              <b>To.</b>
              <span>minji</span>
            </p>
            <p className="lined mt-2.5 mb-0">
              민지 없는 크리스마스는 크리스마스가 아니다.
              <br />
              아래 3개 코너를 순서대로 즐기고 가세요.
            </p>
            <p className="dday" id="dday">
              {ddayText}
            </p>
          </section>

          <GiftStation reducedMotion={reducedMotion} onBurst={handleBurst} />
          <DrawStation onBurst={handleBurst} />
          <QuizStation onBurst={handleBurst} />

          <section className="station text-center" aria-labelledby="bye">
            <p className="lined text-left m-0" id="bye">
              여기까지 본 사람은 민지뿐입니다.
              <br />
              올해 크리스마스에 비가 오면 그건 내 눈물임.
              <br />
              영통 켤 준비 해. 메리 크리스마스.
            </p>
            <p className="to mt-[34px]">
              <b>From.</b>
              <span>minseo</span>
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
