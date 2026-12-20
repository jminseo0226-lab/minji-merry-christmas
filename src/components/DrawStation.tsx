import { useCallback, useState } from 'react';
import { FORTUNE_POOL, HIDDEN_CARD, type FortuneCard } from '../data/boothData';

interface DrawStationProps {
  onBurst: (x: number, y: number, n?: number) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function dealHand(): FortuneCard[] {
  const hand = shuffle(FORTUNE_POOL).slice(0, 5);
  if (Math.random() < 0.25) {
    hand[Math.floor(Math.random() * 5)] = HIDDEN_CARD;
  }
  return hand;
}

export function DrawStation({ onBurst }: DrawStationProps) {
  const [hand, setHand] = useState<FortuneCard[]>(() => dealHand());
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [shuffles, setShuffles] = useState(0);

  const handlePick = (index: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (pickedIndex !== null) return;
    setPickedIndex(index);
    const card = hand[index];
    const r = e.currentTarget.getBoundingClientRect();
    onBurst(r.left + r.width / 2, r.top + r.height / 2, card === HIDDEN_CARD ? 80 : 34);
  };

  const handleShuffle = useCallback(() => {
    setShuffles((s) => s + 1);
    setPickedIndex(null);
    setHand(dealHand());
  }, []);

  const pickedCard = pickedIndex !== null ? hand[pickedIndex] : null;
  const isHidden = pickedCard === HIDDEN_CARD;

  return (
    <section className="station" aria-labelledby="s2">
      <div className="st-h">
        <span className="n">02/03</span>
        <h2 id="s2">크리스마스 뽑기</h2>
      </div>
      <p className="hint">카드 5장 중에 딱 1장만 뽑을 수 있음. 직감을 믿어라.</p>

      <div className={`deck${pickedIndex !== null ? ' done' : ''}`} id="deck">
        {hand.map((card, i) => {
          const cardIsHidden = card === HIDDEN_CARD;
          const isFlipped = pickedIndex === i;
          return (
            <button
              key={i}
              type="button"
              className={`card${cardIsHidden ? ' hid' : ''}${isFlipped ? ' flip' : ''}`}
              aria-label={`카드 ${i + 1}번 뽑기`}
              onClick={(e) => handlePick(i, e)}
            >
              <span className="in">
                <span className="b">M</span>
                <span className="f">{card[0]}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className={`res${isHidden ? ' hid' : ''}`} id="res" aria-live="polite">
        {pickedCard === null ? (
          <p className="idle">카드를 한 장 골라봐.</p>
        ) : (
          <>
            <span className="gr">{pickedCard[0]}</span>
            <p>{pickedCard[1]}</p>
          </>
        )}
      </div>

      <button className="again" id="again" type="button" onClick={handleShuffle}>
        {shuffles >= 3 ? '또 뽑아? 욕심쟁이. 다시 섞기' : '다시 섞기'}
      </button>
    </section>
  );
}
