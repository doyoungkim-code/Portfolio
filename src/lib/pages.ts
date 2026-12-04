import { project1, project2 } from '../data/projects'

type Project = typeof project1 | typeof project2

/** 프로젝트 한 개의 슬라이드 순서: 표지 → 개요 → 아키텍처 → 역할 → 기술 → 흐름 → 시퀀스 → 트러블슈팅(건마다 한 장) → 회고 */
export function slideIds(p: Project): string[] {
  return [
    p.coverId,
    `sl-${p.id}-intro`,
    `sl-${p.id}-arch`,
    `sl-${p.id}-roles`,
    `sl-${p.id}-tech`,
    `sl-${p.id}-flow`,
    `sl-${p.id}-seq`,
    ...p.troubles.map((_, i) => `sl-${p.id}-psr${i + 1}`),
    `sl-${p.id}-retro`,
  ]
}

/** 사이트 전체 페이지 순서 — 페이지 번호 · 다음 화살표는 여기서 계산 */
export const PAGE_ORDER = ['cv-about', 'cv-journey', 'cv-skills', ...slideIds(project1), ...slideIds(project2), 'cv-contact']

const pad = (n: number) => String(n).padStart(2, '0')

export const PAGE_TOTAL = pad(PAGE_ORDER.length)

export function pageOf(id: string): string {
  const i = PAGE_ORDER.indexOf(id)
  return i < 0 ? '' : pad(i + 1)
}

export function nextOf(id: string): string | undefined {
  const i = PAGE_ORDER.indexOf(id)
  return i < 0 ? undefined : PAGE_ORDER[i + 1]
}
