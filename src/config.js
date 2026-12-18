// 포트폴리오 기본 설정 — 여기만 수정하면 됩니다.
export const config = {
  githubUsername: 'vaturn',
  name: 'Minseok Kim',
  nameKo: '김민석',
  role: 'Software Engineer',

  // 첫 화면의 큰 문장 (\n 으로 줄바꿈). 초안이니 직접 다듬어 주세요.
  headline: '문제를 끝까지 파고들어\n동작하는 결과물로 만듭니다.',

  // 자기소개 — 문단 하나당 문자열 하나. (초안)
  about: [
    'Java 기반 백엔드부터 TypeScript·React 프론트엔드, C 알고리즘 풀이까지 다양한 영역의 프로젝트를 직접 만들어 왔습니다.',
  ],
  // 연락처 등 링크. 예: { label: 'Email', href: 'mailto:...' }
  links: [{ label: 'GitHub', href: 'https://github.com/vaturn' }],

  // 기술스택 — 공개 저장소에서 쓴 언어를 기준으로 잡은 초안입니다.
  skills: [
    { group: 'Languages', items: ['Java', 'TypeScript', 'JavaScript', 'Python', 'C'] },
    { group: 'Frontend', items: ['React', 'HTML', 'CSS', 'Vite'] },
    { group: 'Tools', items: ['Git', 'GitHub Actions'] },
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
