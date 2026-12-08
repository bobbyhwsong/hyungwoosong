// 사이트의 모든 내용은 이 파일 하나만 고치면 됩니다.
// TODO 표시가 있는 곳은 실제 정보로 바꿔 주세요.

export const profile = {
  name: 'Hyungwoo Song',
  nameNative: '송형우',
  photo: 'images/profile.svg', // TODO: 사진을 public/images/ 에 넣고 파일 이름을 바꾸세요
  position: 'Ph.D. Student', // TODO
  affiliation: 'Department of Intelligence and Information, Seoul National University',
  links: [
    { label: 'Email', href: 'mailto:TODO@snu.ac.kr' }, // TODO
    { label: 'Google Scholar', href: 'https://scholar.google.com/' }, // TODO
    { label: 'GitHub', href: 'https://github.com/bobbyhwsong' },
    { label: 'CV', href: 'cv.pdf' }, // public/cv.pdf 에 CV 파일을 넣으세요
  ],
};

// 두 문장이면 충분합니다. **굵게** 한 곳만 표시하세요.
export const bio = [
  "I'm a researcher in **Human-AI Interaction**.",
  'I study how people make sense of, rely on, and work with AI systems, and design tools that help them do so well.', // TODO
];

// 2~3개. 각 영역마다 "무엇을 묻는가"와 "무엇을 만드는가" 한 줄씩.
export const research = [
  {
    title: 'Understanding people with AI', // TODO
    ask: 'How do people actually use, trust, and push back on AI in everyday tasks?',
    do: 'Interview and log studies of real AI use.',
  },
  {
    title: 'Designing better AI interactions', // TODO
    ask: 'What should an AI show or ask so that people stay in control?',
    do: 'Build interactive prototypes and evaluate them with users.',
  },
];

// 대표 논문 3~6편만. 전체 목록은 CV와 Google Scholar로 연결됩니다.
// thumb: public/images/ 아래 이미지 파일 이름 (없으면 생략)
export const publications = [
  {
    title: 'Example Paper Title Goes Here', // TODO
    authors: ['Hyungwoo Song', 'Coauthor One', 'Advisor Name'],
    venue: 'CHI 2026',
    award: '',
    thumb: '',
    links: [
      { label: 'Paper', href: '#' },
      { label: 'Project', href: '#' },
    ],
  },
];

export const me = 'Hyungwoo Song'; // 저자 목록에서 굵게 표시할 이름
