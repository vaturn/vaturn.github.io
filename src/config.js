// 포트폴리오 기본 설정 — 여기만 수정하면 됩니다.
export const config = {
  githubUsername: 'vaturn',
  name: 'Minseok Kim',
  tagline: '개발자 포트폴리오',

  // 자기소개 — 문단 하나당 문자열 하나. (초안이니 직접 다듬어 주세요)
  about: [
    '안녕하세요, 개발자 김민석입니다.',
    'Java 기반 백엔드부터 TypeScript·React 프론트엔드까지 다양한 프로젝트를 만들어 왔습니다. 문제를 끝까지 파고들어 직접 동작하는 결과물로 만드는 것을 좋아합니다.',
  ],
  // 연락처 등 링크 (비우면 표시 안 함). 예: { label: 'Email', href: 'mailto:...' }
  links: [{ label: 'GitHub', href: 'https://github.com/vaturn' }],

  // 기술스택 — 공개 저장소에서 쓴 언어를 기준으로 잡은 초안입니다.
  skills: [
    { group: 'Languages', items: ['Java', 'TypeScript', 'JavaScript', 'Python', 'C'] },
    { group: 'Frontend', items: ['React', 'HTML', 'CSS', 'Vite'] },
    { group: 'Tools', items: ['Git', 'GitHub Actions'] },
  ],

  // 보여줄 프로젝트 — 비워두면 포크가 아닌 공개 저장소를 전부 최근 업데이트 순으로 보여줍니다.
  // 나중에 고르려면 저장소 이름을 원하는 순서대로 적으세요. 예: ['DistributedSimulator', 'proj']
  visibleRepos: [],
  // 목록이 비어 있을 때 숨길 저장소
  hiddenRepos: ['vaturn'],
  // GitHub 언어 통계로 알 수 없는 스킬을 프로젝트에 직접 붙이기.
  // 저장소 topics, 이름에 'react'가 들어간 경우(React)는 자동으로 붙습니다.
  projectSkills: {
    // 'DistributedSimulator': ['Node.js'],
  },
  maxRepos: 12,
}
