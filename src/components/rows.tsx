import type { Evidence } from '../data/projects'

/** 코드 · 커밋 근거 링크 */
export function EvidenceLinks({ items }: { items?: Evidence[] }) {
  if (!items?.length) return null
  return (
    <span className="dt-evidence">
      {items.map((e) => (
        <a key={e.url} href={e.url} target="_blank" rel="noopener noreferrer">{e.label} &#8599;</a>
      ))}
    </span>
  )
}
