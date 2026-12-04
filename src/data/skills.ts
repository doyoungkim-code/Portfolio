import type { TechKey } from '../components/TechIcon'

export interface SkillRow {
  icon: TechKey
  name: string
  desc: string
}

export const skillRows: SkillRow[] = [
  {
    icon: 'spring',
    name: 'Java · Spring Boot',
    desc: 'Spring MVC 아키텍처 기반으로 인증 · 게시판 · 실시간 채팅 · FCM 등 20+ 도메인 모듈을 구현, 원스토어 · 앱스토어 출시.',
  },
  {
    icon: 'postgres',
    name: 'RDBMS · JPA + PostgreSQL',
    desc: 'ERD 3차 반복으로 15+ 엔티티 관계형 스키마 설계(공동 설계 · 44 Repository). 댓글 Soft Delete, 커서 기반 페이지네이션 실적용.',
  },
  {
    icon: 'redis',
    name: 'Redis',
    desc: '회원가입 인증 코드(3분) · 인증 완료 표시(30분)를 TTL로 저장해 만료 처리를 Redis에 맡김. Spring Boot 4 · Jackson 3 전환 때 직렬화 장애의 원인을 에러 로그로 추적.',
  },
  {
    icon: 'cpp',
    name: 'C / C++',
    desc: '42경산에서 Unix 프로세스 · 메모리 관리를 직접 구현하며 시스템 프로그래밍 기초를 다짐.',
  },
]

export interface SkillGroup {
  label: string
  keys: TechKey[]
}

/** 주력 외 기술 — 프로젝트와 연결되는 것만, 영역별로 나누고 본인 몫과 팀 환경을 구분해 표시 */
export const skillGroups: SkillGroup[] = [
  { label: 'Backend · 사용해 봄', keys: ['python', 'fastapi'] },
  { label: 'Desktop · 배포', keys: ['electron'] },
  { label: 'Infra · 팀 환경에서 사용', keys: ['aws', 'nginx', 'docker'] },
  { label: 'Tools', keys: ['git'] },
]

export const highlightLine =
  '팀이 만든 AI 모델을 설치 파일(2~3GB)과 첫 실행 설치(합계 약 17GB)로 패키징 — 빌드 자동화(3단계 패키징 파이프라인)'
