import { Fragment } from 'react'
import type { ReactNode } from 'react'

/** 데이터 문자열의 **핵심 키워드**를 <b>로 — 훑어 읽어도 요점이 보이게 */
export function rich(text?: string): ReactNode {
  if (!text) return null
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? <b key={i}>{part}</b> : <Fragment key={i}>{part}</Fragment>,
  )
}
