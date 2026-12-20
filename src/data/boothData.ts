import photo1 from '../assets/photo1.jpg';
import photo2 from '../assets/photo2.jpg';
import photo3 from '../assets/photo3.jpg';

export type GiftId = 'letter' | 'photo' | 'coupon' | 'dud';

export interface GiftItem {
  id: GiftId;
  className: string;
  initialTag: string;
  openedTag: string;
  ariaLabel: string;
}

export const GIFTS: GiftItem[] = [
  {
    id: 'letter',
    className: 'g1',
    initialTag: '선물 1',
    openedTag: '편지',
    ariaLabel: '선물 1번 열기',
  },
  {
    id: 'photo',
    className: 'g2',
    initialTag: '선물 2',
    openedTag: '사진',
    ariaLabel: '선물 2번 열기',
  },
  {
    id: 'coupon',
    className: 'g3',
    initialTag: '선물 3',
    openedTag: '쿠폰',
    ariaLabel: '선물 3번 열기',
  },
  {
    id: 'dud',
    className: 'g4',
    initialTag: '선물 4',
    openedTag: '꽝',
    ariaLabel: '선물 4번 열기',
  },
];

export const LETTER =
  '민지야 메리 크리스마스!\n\n민지 없는 크리스마스는 크리스마스가 아니다 ❌\n매년 같이 보냈는데 올해는 영통으로 봐야 한다는 사실이 아쉽네 🥲\n\n올해 크리스마스에는 비가 내릴 거야 ☔\n너를 못 본 내 마음이 슬프기 때문이지 ㅋㅋㅋ\n\n그래서 일단 사이트를 만들었다.\n내년에는 꼭 같이 와인 마시자 🍷\n\n- 민서가';

export const PHOTOS = [
  {
    src: photo1,
    caption: '진저브레드 하우스. 건축 허가는 못 받음',
  },
  {
    src: photo2,
    caption: '밤바다 앞 브이 두 명. 추워도 포즈는 포기 못 함',
  },
  {
    src: photo3,
    caption: '조명이 우리 편이었던 날',
  },
];

export type FortuneCard = [grade: string, message: string];

export const FORTUNE_POOL: FortuneCard[] = [
  ['대길', '내년엔 하고 싶은 일마다 운이 먼저 마중 나옵니다. 너는 따라가기만 하면 돼.'],
  ['대길', '2027년, 네가 웃는 날이 올해보다 훨씬 많아집니다. 민서가 보증함.'],
  ['대길', '기다리던 좋은 소식이 생각보다 일찍 도착합니다. 휴대폰 알림을 켜두세요.'],
  ['중길', '올해 못 마신 와인, 내년엔 같이 마십니다. 안주는 밤새 할 수다.'],
  ['중길', '좋은 사람들이 자연스럽게 곁에 모입니다. 그 한가운데에 이미 네가 있음.'],
  ['중길', '힘들었던 일은 올해에 두고 가고, 내년엔 좋은 것만 챙겨 갑니다.'],
  ['소길', '작고 확실한 행복이 자주 찾아옵니다. 맛있는 야식 같은 것.'],
  ['소길', '마음먹은 일이 하나씩 차례로 이루어집니다. 서두르지 않아도 괜찮아.'],
];

export const HIDDEN_CARD: FortuneCard = [
  '히든',
  '축하합니다. 민서가 소원 하나 더 들어줍니다. 이 화면 캡처해서 보내면 유효.',
];

export interface QuizQuestion {
  q: string;
  o: string[];
  a: number;
  w: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    q: '산타가 타고 다니는 차는?',
    o: ['썰매카', '싼타페', '루돌프 카', '택배 트럭'],
    a: 1,
    w: '산타 + 페 = 싼타페. 설명하면 더 안 웃기니까 여기까지.',
  },
  {
    q: '오리가 얼면?',
    o: ['언덕', '오리 얼음', '냉동 오리', '꽥꽝'],
    a: 0,
    w: '언 오리 = 언덕. 오리가 얼면 언덕이 됩니다. 다들 이렇게 컸어요.',
  },
  {
    q: '세상에서 가장 뜨거운 바다는?',
    o: ['온천바다', '사우나해', '열바다', '지중해'],
    a: 2,
    w: '열받아서 열바다. 지중해는 "중간까지" 갔는데 오답.',
  },
  {
    q: '눈사람이 제일 좋아하는 사탕은?',
    o: ['눈깔사탕', '막대사탕', '솜사탕', '츄파츕스'],
    a: 0,
    w: '눈사람이니까 눈깔사탕. 본인한테는 좀 무서운 간식.',
  },
  {
    q: '올해 크리스마스에 비가 오는 진짜 이유는?',
    o: [
      '기상청이 또 틀려서',
      '구름이 야근해서',
      '산타가 썰매 타다 울어서',
      '민서가 민지 못 봐서 슬퍼서',
    ],
    a: 3,
    w: '정답. 우산 챙겨. 아니 영통을 켜.',
  },
];

export const SCORE_TIERS: Array<[title: string, desc: string]> = [
  ['눈 뜨고 코 베인 사람', '민서의 퀴즈에 완패. 그래도 선물은 유효합니다.'],
  ['눈 뜨고 코 베인 사람', '민서의 퀴즈에 완패. 그래도 선물은 유효합니다.'],
  ['눈사람급 센스', '녹는 중이지만 아직 형태는 유지.'],
  ['루돌프급 눈치', '코는 빨갛고 머리는 빠름.'],
  ['루돌프급 눈치', '코는 빨갛고 머리는 빠름.'],
  ['산타 공식 인증 천재', '민서 퀴즈 만점. 상품은 없고 칭찬만 드립니다.'],
];
