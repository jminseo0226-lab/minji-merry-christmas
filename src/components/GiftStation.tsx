import { useEffect, useRef, useState } from 'react';
import { GIFTS, LETTER, PHOTOS, type GiftId } from '../data/boothData';

interface GiftStationProps {
  reducedMotion: boolean;
  onBurst: (x: number, y: number, n?: number) => void;
}

export function GiftStation({ reducedMotion, onBurst }: GiftStationProps) {
  const [opened, setOpened] = useState<Partial<Record<GiftId, true>>>({});
  const [shaking, setShaking] = useState<Partial<Record<GiftId, true>>>({});
  const [activeGift, setActiveGift] = useState<GiftId | null>(null);
  const [letterText, setLetterText] = useState('');
  const [typingDone, setTypingDone] = useState(false);
  const [couponUsed, setCouponUsed] = useState(false);

  const typerRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);
  const buttonRefs = useRef<Partial<Record<GiftId, HTMLButtonElement | null>>>({});

  const clearTyper = () => {
    if (typerRef.current !== null) {
      window.clearInterval(typerRef.current);
      typerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearTyper();
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const showGift = (id: GiftId) => {
    clearTyper();
    setActiveGift(id);
    if (id === 'letter') {
      if (reducedMotion) {
        setLetterText(LETTER);
        setTypingDone(true);
        return;
      }
      setLetterText('');
      setTypingDone(false);
      const chars = Array.from(LETTER);
      let i = 0;
      typerRef.current = window.setInterval(() => {
        if (i >= chars.length) {
          clearTyper();
          setTypingDone(true);
          return;
        }
        const nextChar = chars[i++];
        setLetterText((prev) => prev + nextChar);
      }, 42);
    }
  };

  const handleGiftClick = (id: GiftId) => {
    if (opened[id]) {
      showGift(id);
      return;
    }

    const openNow = () => {
      setShaking((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      setOpened((prev) => ({ ...prev, [id]: true }));
      const btn = buttonRefs.current[id];
      if (btn) {
        const r = btn.getBoundingClientRect();
        onBurst(r.left + r.width / 2, r.top + r.height * 0.4);
      }
      showGift(id);
    };

    if (reducedMotion) {
      openNow();
      return;
    }

    setShaking((prev) => ({ ...prev, [id]: true }));
    const timer = window.setTimeout(openNow, 460);
    timersRef.current.push(timer);
  };

  const handleUseCoupon = (e: React.MouseEvent<HTMLButtonElement>) => {
    setCouponUsed(true);
    const r = e.currentTarget.getBoundingClientRect();
    onBurst(r.left + r.width / 2, r.top, 30);
  };

  const openedCount = Object.keys(opened).length;

  return (
    <section className="station" aria-labelledby="s1">
      <div className="st-h">
        <span className="n">01/03</span>
        <h2 id="s1">선물 상자 열기</h2>
      </div>
      <p className="hint">상자는 4개. 근데 하나는 꽝임. 어느 건지는 나도 모름 (거짓말)</p>

      <div className="gifts" id="gifts">
        {GIFTS.map((gift) => {
          const isOpen = Boolean(opened[gift.id]);
          const isShaking = Boolean(shaking[gift.id]);
          const cls = `gift ${gift.className}${isOpen ? ' open' : ''}${isShaking ? ' shake' : ''}`;
          return (
            <button
              key={gift.id}
              type="button"
              className={cls}
              data-g={gift.id}
              aria-label={gift.ariaLabel}
              ref={(el) => {
                buttonRefs.current[gift.id] = el;
              }}
              onClick={() => handleGiftClick(gift.id)}
            >
              <span className="box">
                <span className="body" />
                <span className="spark" />
                <span className="lid" />
              </span>
              <span className="tag">{isOpen ? gift.openedTag : gift.initialTag}</span>
            </button>
          );
        })}
      </div>

      <p className="count" id="count">
        열어본 선물 {openedCount}/4
      </p>

      <div className="reveal" id="reveal" aria-live="polite">
        {activeGift === null && <p className="idle">상자를 눌러서 열어봐.</p>}

        {activeGift === 'letter' && (
          <>
            <h3>민서가 민지에게</h3>
            <p className={`letter${typingDone ? '' : ' caret'}`} id="ltr">
              {letterText}
            </p>
          </>
        )}

        {activeGift === 'photo' && (
          <>
            <h3>증거 사진 3장</h3>
            <div className="strip">
              {PHOTOS.map((photo, idx) => (
                <figure key={idx}>
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    width={800}
                    height={533}
                  />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </>
        )}

        {activeGift === 'coupon' && (
          <div className="coupon">
            <small>민지 전용 · 1회 한정</small>
            <p className="big">
              소원 하나
              <br />
              들어주기권
            </p>
            <small>
              발행인 민서 / 양도 불가 / 환불 불가
              <br />
              유효기간: 우리가 만나는 날까지
            </small>
            <button
              className="use"
              id="use"
              type="button"
              disabled={couponUsed}
              onClick={handleUseCoupon}
            >
              {couponUsed ? '접수 완료. 처리 예상: 영업일 기준 영원' : '지금 사용하기'}
            </button>
          </div>
        )}

        {activeGift === 'dud' && (
          <div className="dud">
            <div className="big">꽝</div>
            <p>
              산타가 포장만 하고 내용물은 본인이 먹었대.
              <br />
              다음 코너로 가면 만회할 기회가 있음.
            </p>
          </div>
        )}
      </div>

      {openedCount === 4 && (
        <p className="alldone" id="alldone">
          4개 다 열었네. 욕심쟁이. 다음 코너로 가자.
        </p>
      )}
    </section>
  );
}
