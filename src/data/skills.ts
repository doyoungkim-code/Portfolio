import type { TechKey } from '../components/TechIcon'

/** 활용 수준 — 숙련도 %가 아니라, 어디까지 해 봤는지로 구분 */
export type SkillLevel = 'main' | 'used' | 'team'

export const levelMeta: Record<SkillLevel, { label: string; desc: string }> = {
  main: { label: '주력', desc: '직접 설계 · 구현하고 이유까지 설명할 수 있습니다' },
  used: { label: '활용', desc: '맡은 기능에 직접 써 봤습니다' },
  team: { label: '경험', desc: '팀이 구축한 환경에서 사용했습니다' },
}

export interface SkillArea {
  area: string
  level: SkillLevel
  keys: TechKey[]
  /** 아이콘 없는 세부 기술 */
  tags?: string[]
  /** "~할 수 있습니다" 문장 */
  can: string[]
  /** 그렇게 말할 수 있는 근거 — 프로젝트 슬라이드로 연결 */
  proof?: { text: string; href: string }
}

/** 주력 — 프로젝트에서 본인이 직접 맡은 영역 */
export const mainSkills: SkillArea[] = [
  {
    area: 'Backend',
    level: 'main',
    keys: ['java', 'spring', 'jpa'],
    tags: ['Spring Security · JWT', 'WebSocket STOMP', 'FCM · @Async'],
    can: [
      'Spring Boot로 인증 · 게시판 · 실시간 채팅 · 푸시 같은 도메인 API를 설계하고 구현할 수 있습니다.',
      'Spring Security 필터 체인과 JWT(Access · Refresh)로 인증 · 인가를 구성할 수 있습니다.',
    ],
    proof: { text: '싸브리타임 · 20개 이상 도메인 모듈, 스토어 출시', href: '#sl-p1-roles' },
  },
  {
    area: 'Database',
    level: 'main',
    keys: ['postgres', 'redis'],
    tags: ['ERD 설계', 'Soft Delete', '커서 페이지네이션', 'TTL'],
    can: [
      'ERD를 반복해 관계형 스키마를 설계하고, 삭제 · 참조 무결성 문제를 추적해 고칠 수 있습니다.',
      'Redis TTL로 잠깐만 유효한 값(인증 코드)을 저장해 만료 처리를 맡길 수 있습니다.',
    ],
    proof: { text: '싸브리타임 · 15개 이상 엔티티, 탈퇴 FK 오류 해결', href: '#sl-p1-psr2' },
  },
  {
    area: 'Desktop · 배포',
    level: 'main',
    keys: ['electron', 'python'],
    tags: ['PyInstaller', 'electron-builder', 'Inno Setup'],
    can: [
      'Python 백엔드와 Electron 앱을 설치 파일 하나로 패키징하고, 빌드를 3단계로 자동화할 수 있습니다.',
      '관리자 권한 · 디스크 용량처럼 실제 설치 환경의 제약을 고려해 배포할 수 있습니다.',
    ],
    proof: { text: '번역의 민족 · 패키징 파이프라인, per-user 설치', href: '#sl-p2-roles' },
  },
]

/** 서브 — 써 봤거나 팀 환경에서 다룬 것 (과장하지 않게 한 줄씩) */
export const subSkills: SkillArea[] = [
  {
    area: 'Python · FastAPI',
    level: 'used',
    keys: ['python', 'fastapi'],
    can: ['FastAPI로 로컬에서 도는 서버 API 일부를 구현했습니다.'],
  },
  {
    area: 'C / C++',
    level: 'used',
    keys: ['cpp'],
    can: ['42경산에서 Unix 프로세스 · 메모리 관리를 직접 구현했습니다.'],
  },
  {
    area: 'Infra',
    level: 'team',
    keys: ['aws', 'docker', 'nginx'],
    can: ['팀이 EC2 · Docker Compose · Nginx로 구축한 환경에서 개발하고 운영했습니다.'],
  },
  {
    area: 'Tools · 협업',
    level: 'used',
    keys: ['git'],
    tags: ['Swagger'],
    can: ['Git으로 협업하고, Swagger로 클라이언트와 API 명세를 맞췄습니다.'],
  },
]
