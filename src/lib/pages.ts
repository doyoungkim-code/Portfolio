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

/** 프로젝트 안의 장 — 왼쪽 내비에 현재 위치로만 표시 (링크 아님) */
export const CHAPTERS = [
  { key: 'intro', label: '개요' },
  { key: 'arch', label: '아키텍처' },
  { key: 'roles', label: '역할 · 구현' },
  { key: 'tech', label: '기술 선정' },
  { key: 'flow', label: '흐름' },
  { key: 'psr', label: '트러블슈팅' },
  { key: 'retro', label: '회고' },
] as const
export type Chapter = (typeof CHAPTERS)[number]['key']

/** 섹션 id(sl-p1-seq, sl-p2-psr3 …)에서 장 키를 뽑는다. 표지 · 다른 섹션이면 null */
export function chapterOf(id: string): Chapter | null {
  const m = /^sl-p\d-([a-z]+)\d*$/.exec(id)
  if (!m) return null
  const k = m[1] === 'seq' ? 'flow' : m[1]
  return (CHAPTERS.some((c) => c.key === k) ? k : null) as Chapter | null
}
