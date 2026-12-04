import { useEffect, useId, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import type { CoverAward } from '../data/projects'

/** 월계관 — 원호를 따라 잎을 배치한 SVG (왼쪽 가지를 그리고 좌우 반전으로 오른쪽 가지) */
export function Laurel({ className }: { className?: string }) {
  const gid = useId().replace(/:/g, '')
  const cx = 60, cy = 62, r = 46
  const leaves: { x: number; y: number; rot: number; s: number }[] = []
  const N = 8
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1)
    const deg = 112 + t * 128 // 아래(왼쪽 아래)에서 위(왼쪽 위)로
    const rad = (deg * Math.PI) / 180
    leaves.push({ x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad), rot: deg + 90 - 28, s: 1 - t * 0.35 })
  }
  const branch = (
    <g>
      <path
        d={`M ${cx + r * Math.cos((108 * Math.PI) / 180)} ${cy + r * Math.sin((108 * Math.PI) / 180)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos((242 * Math.PI) / 180)} ${cy + r * Math.sin((242 * Math.PI) / 180)}`}
        fill="none" stroke={`url(#${gid})`} strokeWidth="1.6" strokeLinecap="round"
      />
      {leaves.map((l, i) => (
        <ellipse key={i} cx={0} cy={0} rx={3.6 * l.s} ry={9.5 * l.s} fill={`url(#${gid})`}
          transform={`translate(${l.x} ${l.y}) rotate(${l.rot}) translate(0 -6)`} />
      ))}
    </g>
  )
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE9B0" />
          <stop offset=".55" stopColor="#F2C25B" />
          <stop offset="1" stopColor="#B9852E" />
        </linearGradient>
      </defs>
      {branch}
      <g transform="translate(120 0) scale(-1 1)">{branch}</g>
    </svg>
  )
}

/** 메달 카드 — 월계관 안에 순위, 아래에 대회 · 규모 */
export function Medal({ a }: { a: CoverAward }) {
  const m = a.rank.match(/^(\d+)(.*)$/)
  return (
    <div className={`aw-medal${a.national ? ' aw-medal--national' : ''}`}>
      {a.national && <span className="aw-medal__ribbon">NATIONAL</span>}
      <div className="aw-medal__wreath">
        <Laurel className="aw-medal__laurel" />
        <b>{m ? m[1] : a.rank}<small>{m?.[2]}</small></b>
      </div>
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
  if (!m) return <b>{value}</b>
  return <b ref={ref}>{n}{m[2]}</b>
}
