// 포트폴리오 기본 설정 — 여기만 수정하면 됩니다.
export const config = {
  githubUsername: 'vaturn',
  name: 'Minseok Kim',
  nameKo: '김민석',
  role: 'Software Engineer',

  // 자기소개 — 문단 하나당 문자열 하나. (초안이니 직접 다듬어 주세요)
  about: [
    'Java로 백엔드와 데이터베이스를 다루고, C로 알고리즘 문제를 꾸준히 풀어 왔습니다.',
    '필요하면 TypeScript·React로 화면까지 직접 만들어 동작하는 결과물로 마무리합니다.',
  ],
  // 프로필 사진 (public 폴더 기준 경로). 비우면 표시 안 함.
  photo: 'profile.jpg',

  // 상단에 표시되는 연락처 링크. 예: { label: 'Blog', href: 'https://...' }
  links: [
    { label: 'Email', href: 'mailto:will6867@naver.com' },
    { label: 'GitHub', href: 'https://github.com/vaturn' },
  ],

  // 기술스택 — 공개 저장소에서 쓴 언어를 기준으로 잡은 초안입니다.
  skills: [
    { group: 'Languages', items: ['Java', 'TypeScript', 'JavaScript', 'Python', 'C'] },
    { group: 'Frontend', items: ['React', 'HTML', 'CSS', 'Vite'] },
    { group: 'Tools', items: ['Git', 'GitHub Actions'] },
  ],

  // 자격증 — 최근 취득 순으로 자동 정렬됩니다. grade는 비워도 됩니다.
  certifications: [
    { name: '정보처리기사', date: '2025-06-13', issuer: '한국산업인력공단' },
    { name: 'SQLD', grade: 'SQL 개발자', date: '2025-04-04', issuer: '한국데이터산업진흥원' },
    { name: 'OPIc (English)', grade: 'IM1', date: '2026-03-29', issuer: 'ACTFL' },
    { name: 'TOPCIT', grade: '수준 4', date: '2024-10-12', issuer: '정보통신기획평가원' },
  ],

  // 지원 직무 — 프로젝트 목록 위의 탭이 됩니다. 순서대로 표시돼요.
  // match: 이 언어/스킬이 쓰인 프로젝트를 자동으로 이 직무에 넣습니다 (추정용 기본값).
  roles: [
    { id: 'embedded', label: '임베디드', match: ['C', 'C++', 'Assembly', 'Rust', 'Verilog'] },
    { id: 'ai', label: 'AI · AX', match: ['Python', 'Jupyter Notebook'] },
    { id: 'service', label: '서비스', match: ['TypeScript', 'JavaScript', 'React'] },
    { id: 'finance', label: '금융 · 은행', match: ['Java', 'Kotlin', 'SQL'] },
  ],
  // 자동 분류 대신 직접 정하기 — 적은 프로젝트는 위 match를 무시하고 이 값만 씁니다.
  projectRoles: {
    // 'ProjectManagementCBNU': ['service'],
    // 'DistributedSimulator': ['service', 'embedded'],
  },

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
