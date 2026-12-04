import { useEffect, useId, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import type { CoverAward } from '../data/projects'

type Tone = 'gold' | 'silver' | 'bronze'
const TONES: Record<Tone, { hi: string; mid: string; lo: string; edge: string; ink: string }> = {
  gold: { hi: '#FFF4CC', mid: '#F2C25B', lo: '#B7832C', edge: '#8F6420', ink: '#7A5212' },
  silver: { hi: '#FFFFFF', mid: '#D3D8E2', lo: '#8E96A6', edge: '#6B7383', ink: '#4E5563' },
  bronze: { hi: '#FFE1C2', mid: '#DE9858', lo: '#9A5A2A', edge: '#74401B', ink: '#5E3213' },
}
export const toneOf = (rank: string): Tone => (rank.startsWith('1') ? 'gold' : rank.startsWith('2') ? 'silver' : 'bronze')

/** 리본 달린 메달 — 위: V자 리본 두 줄, 아래: 테두리 있는 원판과 순위 숫자 */
export function MedalIcon({ rank, className, label = true }: { rank: string; className?: string; label?: boolean }) {
  const id = useId().replace(/:/g, '')
  const t = TONES[toneOf(rank)]
  const m = rank.match(/^(\d+)(.*)$/)
  return (
    <svg className={className} viewBox="0 0 100 132" aria-hidden>
      <defs>
        <linearGradient id={`${id}d`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={t.hi} />
          <stop offset=".5" stopColor={t.mid} />
          <stop offset="1" stopColor={t.lo} />
        </linearGradient>
        <linearGradient id={`${id}i`} x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={t.hi} />
          <stop offset=".55" stopColor={t.mid} />
          <stop offset="1" stopColor={t.lo} />
        </linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2F4FD8" />
          <stop offset="1" stopColor="#1C2F8C" />
        </linearGradient>
        <linearGradient id={`${id}q`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E0484F" />
          <stop offset="1" stopColor="#8E1F2A" />
        </linearGradient>
      </defs>
      {/* 리본 */}
      <path d="M20 0 H44 L62 60 L44 66 Z" fill={`url(#${id}r)`} />
      <path d="M80 0 H56 L38 60 L56 66 Z" fill={`url(#${id}q)`} />
      <path d="M27 0 H33 L50 58 L47 60 Z" fill="rgba(255,255,255,.22)" />
      <path d="M73 0 H67 L50 58 L53 60 Z" fill="rgba(255,255,255,.18)" />
      {/* 고리 */}
      <rect x="40" y="55" width="20" height="9" rx="3" fill={t.lo} stroke={t.edge} strokeWidth="1" />
      {/* 원판 */}
      <circle cx="50" cy="96" r="34" fill={`url(#${id}d)`} stroke={t.edge} strokeWidth="1.5" />
      <circle cx="50" cy="96" r="30.5" fill="none" stroke={t.edge} strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="1.4 2.2" />
      <circle cx="50" cy="96" r="26" fill={`url(#${id}i)`} stroke={t.edge} strokeOpacity=".6" strokeWidth="1" />
      <ellipse cx="40" cy="82" rx="11" ry="5" fill="#fff" opacity=".35" transform="rotate(-30 40 82)" />
      {label && m && (
        <text x="50" y="108" textAnchor="middle" className="aw-medal__num" fill={t.ink}>
          {m[1]}<tspan fontSize="13" dx="1">{m[2]}</tspan>
        </text>
      )}
    </svg>
  )
}

/** 메달 카드 — 리본 메달, 옆에 대회 · 규모 */
export function Medal({ a }: { a: CoverAward }) {
  return (
    <div className={`aw-medal aw-medal--${toneOf(a.rank)}${a.national ? ' aw-medal--national' : ''}`}>
      {a.national && <span className="aw-medal__ribbon">NATIONAL</span>}
      <MedalIcon rank={a.rank} className="aw-medal__icon" />
      <div className="aw-medal__txt">
        <strong>{a.title}</strong>
        <span>{a.detail} <em>{a.rank}</em></span>
      </div>
    </div>
  )
}

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** 화면에 들어오면 0에서 목표 숫자까지 올라가는 수치 ("150+", "5개월"처럼 숫자로 시작할 때만) */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/)
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const target = m ? Number(m[1]) : 0
  const [n, setN] = useState(() => (m && !reduced() ? 0 : target))
  useEffect(() => {
    if (!m || !inView || reduced()) return
    const c = animate(0, target, { duration: 1.3, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps
  /* PDF로 저장 · 인쇄할 때는 애니메이션 없이 최종 값 */
  useEffect(() => {
    const done = () => setN(target)
    window.addEventListener('beforeprint', done)
    return () => window.removeEventListener('beforeprint', done)
  }, [target])
  if (!m) return <b>{value}</b>
  return <b ref={ref}>{n}{m[2]}</b>
}
