import type { Evidence, RowItem, Trouble } from '../data/projects'
import { rich } from '../lib/rich'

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

/** 번호 · 제목 · 설명의 헤어라인 행 목록 */
export function DtRows({ items }: { items: RowItem[] }) {
  return (
    <div className="dt-rows">
      {items.map((r) => (
        <div className="dt-row" key={r.title}>
          <span className="dt-row__no">{r.no}</span>
          <span className="dt-row__h">{r.title}</span>
          <p>
            {rich(r.desc)}
            <EvidenceLinks items={r.evidence} />
          </p>
        </div>
      ))}
    </div>
  )
}

/** 문제 → 해결 트러블슈팅 블록 */
export function DtTroubles({ items }: { items: Trouble[] }) {
  return (
    <>
      {items.map((t) => (
        <div className="dt-tro" key={t.title}>
          <h4>{t.title}</h4>
          <p>
            <span className="dt-k">문제</span>
            {t.problem}
          </p>
          <p>
            <span className="dt-k dt-k--s">해결</span>
            {t.solution}
          </p>
        </div>
      ))}
    </>
  )
}
