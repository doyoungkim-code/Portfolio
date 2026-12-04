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
      'Spring Boot로 인증 · 게시판 · 실시간 채팅 · 팀 매칭 · 푸시 API를 구현해 스토어에 출시했습니다.',
      'Access Token은 Spring Security 필터에서, Refresh Token은 재발급 API에서 검증하는 JWT 인증을 구현하고, Mattermost 본인 인증과 Redis TTL로 교육생만 가입하게 했습니다.',
    ],
    proof: { text: '싸브리타임 · 담당 API, 스토어 출시', href: '#sl-p1-roles' },
  },
  {
    area: 'Database',
    level: 'main',
    keys: ['postgres', 'redis'],
    tags: ['ERD 설계', 'Soft Delete', '커서 페이지네이션', 'TTL'],
    can: [
      'ERD를 1~3차까지 반복해 15개 이상 엔티티를 함께 설계했고, 회원탈퇴 FK 오류를 추적해 삭제 정책을 다시 짰습니다.',
      'Redis TTL로 인증 코드(3분) · 인증 완료 표시(30분)의 만료를 처리했습니다.',
    ],
    proof: { text: '싸브리타임 · 15개 이상 엔티티, 탈퇴 FK 오류 해결', href: '#sl-p1-psr2' },
  },
  {
    area: 'Desktop · 배포',
    level: 'main',
    keys: ['electron', 'python'],
    tags: ['PyInstaller', 'electron-builder', 'Inno Setup'],
    can: [
      'Python 백엔드와 Electron 앱을 PyInstaller → electron-builder → Inno Setup 3단계로 설치 파일 하나에 묶었습니다.',
      '관리자 권한 없는 per-user 설치와 설치 전 디스크 용량 체크를 넣어 강의실 PC에 배포했습니다.',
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
    can: ['FastAPI로 수강자 초대 링크 · 강의자 접근 제한 · 자막 저장 · 설치 API를 구현했습니다.'],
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
