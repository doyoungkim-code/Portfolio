import type { TechKey } from '../components/TechIcon'

/** 활용 수준 — 숙련도 %가 아니라, 어디까지 해 봤는지로 구분 */
export type SkillLevel = 'main' | 'used' | 'team'

export const levelMeta: Record<SkillLevel, { label: string; desc: string }> = {
  main: { label: '주력', desc: '프로젝트에서 직접 설계 · 구현했습니다' },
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
      'Spring Boot로 인증, 게시판, 실시간 채팅, 팀 매칭, 푸시 API 구현 후 스토어 출시',
      'JWT 인증과 Mattermost 본인 인증으로 교육생 전용 가입 구현',
    ],
    proof: { text: '싸브리타임 역할 보기', href: '#sl-p1-roles' },
  },
  {
    area: 'Database',
    level: 'main',
    keys: ['postgres', 'redis'],
    tags: ['ERD 설계', 'Soft Delete', '커서 페이지네이션', 'TTL'],
    can: [
      'ERD 공동 설계, 회원탈퇴 FK 오류를 추적해 삭제 정책 재설계',
      'Redis TTL로 인증 코드 만료 처리',
    ],
    proof: { text: '싸브리타임 트러블슈팅 보기', href: '#sl-p1-psr2' },
  },
  {
    area: 'Desktop · 배포',
    level: 'main',
    keys: ['electron', 'python'],
    tags: ['PyInstaller', 'electron-builder', 'Inno Setup'],
    can: [
      'Python 백엔드와 Electron 앱을 설치 파일 하나로 패키징',
      '관리자 권한 없는 per-user 설치와 디스크 용량 사전 체크',
    ],
    proof: { text: '번역의 민족 역할 보기', href: '#sl-p2-roles' },
  },
]

/** 서브 — 써 봤거나 팀 환경에서 다룬 것 (과장하지 않게 한 줄씩) */
export const subSkills: SkillArea[] = [
  {
    area: 'Python · FastAPI',
    level: 'used',
    keys: ['python', 'fastapi'],
    can: ['로컬 FastAPI로 초대 링크, 강의자 접근 제한, 자막 저장, 설치 API 구현'],
  },
  {
    area: 'C / C++',
    level: 'used',
    keys: ['cpp'],
    can: ['42경산 과제로 Unix 프로세스와 메모리 관리 직접 구현'],
  },
  {
    area: 'Infra',
    level: 'team',
    keys: ['aws', 'docker', 'nginx'],
    can: ['팀이 EC2, Docker Compose, Nginx로 구축한 환경에서 개발과 운영'],
  },
  {
    area: 'Tools · 협업',
    level: 'used',
    keys: ['git'],
    tags: ['Swagger'],
    can: ['Git으로 협업, Swagger로 클라이언트와 API 명세 공유'],
  },
]
