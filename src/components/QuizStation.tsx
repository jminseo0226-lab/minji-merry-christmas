import { useEffect, useRef, useState } from 'react';
import { QUIZ_QUESTIONS, SCORE_TIERS } from '../data/boothData';

interface QuizStationProps {
  onBurst: (x: number, y: number, n?: number) => void;
}

export function QuizStation({ onBurst }: QuizStationProps) {
  const [qi, setQi] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const nextBtnRef = useRef<HTMLButtonElement | null>(null);
  const quizBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (selected !== null && nextBtnRef.current) {
      nextBtnRef.current.focus({ preventScroll: true });
    }
  }, [selected]);

  const current = QUIZ_QUESTIONS[qi];

  const handleAnswer = (index: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (selected !== null) return;
    setSelected(index);
    const ok = index === current.a;
    if (ok) {
      setScore((prev) => prev + 1);
      const r = e.currentTarget.getBoundingClientRect();
      onBurst(r.left + r.width / 2, r.top + r.height / 2, 36);
    }
  };

  const handleNext = () => {
    const nextIdx = qi + 1;
    if (nextIdx < QUIZ_QUESTIONS.length) {
      setQi(nextIdx);
      setSelected(null);
    } else {
      setFinished(true);
      setSelected(null);
      if (score >= 4 && quizBoxRef.current) {
        const r = quizBoxRef.current.getBoundingClientRect();
        onBurst(r.left + r.width / 2, r.top + 60, 90);
      }
    }
  };

  const handleRestart = () => {
    setQi(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  const isCorrect = selected !== null && selected === current.a;
  const tier = SCORE_TIERS[score];

  return (
    <section className="station" aria-labelledby="s3">
      <div className="st-h">
        <span className="n">03/03</span>
        <h2 id="s3">넌센스 퀴즈 5문제</h2>
      </div>
      <p className="hint">머리 쓰지 말고 입 먼저 쓰세요.</p>

      <div className="quiz" id="quiz" ref={quizBoxRef} aria-live="polite">
        {!finished ? (
          <>
            <div className="qmeta">
              <span>
                Q{qi + 1} / {QUIZ_QUESTIONS.length}
              </span>
              <span>점수 {score}</span>
            </div>
            <div className="bar">
              <i style={{ width: `${(qi / QUIZ_QUESTIONS.length) * 100}%` }} />
            </div>
            <p className="q">{current.q}</p>
            <div className="opts" id="opts">
              {current.o.map((opt, idx) => {
                let stateCls = '';
                if (selected !== null) {
                  if (idx === current.a) stateCls = ' ok';
                  else if (idx === selected) stateCls = ' no';
                  else stateCls = ' dim';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`opt${stateCls}`}
                    disabled={selected !== null}
                    onClick={(e) => handleAnswer(idx, e)}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <div id="fb">
                <p className="why">
                  <b>{isCorrect ? '정답!' : '땡!'}</b> {current.w}
                </p>
                <button
                  className="next"
                  id="nx"
                  type="button"
                  ref={nextBtnRef}
                  onClick={handleNext}
                >
                  {qi === QUIZ_QUESTIONS.length - 1 ? '결과 보기' : '다음 문제'}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="score">
            <div className="n">
              {score} / {QUIZ_QUESTIONS.length}
            </div>
            <p className="t">{tier[0]}</p>
            <p>{tier[1]}</p>
            <button className="next" id="rt" type="button" onClick={handleRestart}>
              다시 풀기
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
