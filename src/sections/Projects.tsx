import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { FaArrowUpRightFromSquare, FaGithub, FaPenNib } from 'react-icons/fa6'
import { Cover } from '../components/Cover'
import { Reveal } from '../components/Reveal'
import { DetailTabs } from '../components/DetailTabs'
import { DtRows, EvidenceLinks } from '../components/rows'
import { TechStrip } from '../components/TechIcon'
import { DemoStage } from '../components/DemoStage'
import { SsabreeArch, SsabreeFlow, SsabreeSeq } from '../components/diagrams/SsabreeDiagrams'
import { BunminArch, BunminFlow, BunminSeq } from '../components/diagrams/BunminDiagrams'
import { IsoLegendCube } from '../components/diagrams/iso'
import { project1, project2 } from '../data/projects'
import type { Retro, Trouble } from '../data/projects'
import { rich } from '../lib/rich'

type Project = typeof project1 | typeof project2

/** 작은 화면에서는 카메라 확대를 쓰지 않는다 (확대하면 오히려 잘림) */
function useIsNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 860px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)')
    const on = () => setNarrow(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return narrow
}

/** "④ 그룹 매칭 — …" 형태의 자막에서 단계 인덱스(0-based)를 뽑는다 */
function stepIndexOf(text: string): number {
  const code = text.charCodeAt(0)
  return code >= 0x2460 && code <= 0x2473 ? code - 0x2460 : -1
}

function DiagramTab({ children, note }: { children: ReactNode; note: string }) {
  return (
    <div className="dg-wrap">
      {children}
      <p className="dg-note">
        <IsoLegendCube mine /> 본인 담당 &nbsp;·&nbsp; <IsoLegendCube muted /> 팀원 · 외부 &nbsp;·&nbsp; {note}
      </p>
    </div>
  )
}

/** 글 위주 탭 — 데스크톱 패널은 overflow:hidden이라 안쪽에서 스크롤 */
function TextTab({ children }: { children: ReactNode }) {
  return <div className="dt-scroll">{children}</div>
}

/** 데이터 플로우 ↔ 시퀀스를 한 탭 안에서 전환 */
function FlowTab({ flow, seq, notes }: { flow: ReactNode; seq: ReactNode; notes: [string, string] }) {
  const [view, setView] = useState<'flow' | 'seq'>('flow')
  return (
    <>
      <div className="dg-switch" role="group" aria-label="다이어그램 선택">
        <button type="button" className={view === 'flow' ? 'on' : undefined} aria-pressed={view === 'flow'} onClick={() => setView('flow')}>데이터 플로우</button>
        <button type="button" className={view === 'seq' ? 'on' : undefined} aria-pressed={view === 'seq'} onClick={() => setView('seq')}>시퀀스</button>
      </div>
      <DiagramTab note={view === 'flow' ? notes[0] : notes[1]}>{view === 'flow' ? flow : seq}</DiagramTab>
    </>
  )
}

/** 회고 — 배움 몇 줄 + 굵은 교훈 한 문장 */
function RetroTab({ retro }: { retro: Retro }) {
  return (
    <TextTab>
      <ul className="dt-retro">
        {retro.lines.map((l) => <li key={l}>{rich(l)}</li>)}
      </ul>
      <p className="dt-lesson">{retro.lesson}</p>
      {retro.link && <EvidenceLinks items={[retro.link]} />}
    </TextTab>
  )
}

/** 문제 → 해결 → 결과 */
function Psr({ items }: { items: Trouble[] }) {
  return (
    <div className="psr">
      {items.map((t) => {
        const cells = [
          { kind: 'p', label: '문제', text: t.problem },
          { kind: 'c', label: '원인', text: t.cause },
          { kind: 'o', label: '고려한 것', text: t.options },
          { kind: 'd', label: '판단', text: t.decision },
          { kind: 's', label: '해결', text: t.solution },
          { kind: 'r', label: '결과', text: t.result },
          { kind: 'l', label: '배운 점', text: t.learned },
        ].filter((c) => c.text)
        return (
          <div className="psr__item" key={t.title}>
            <h4 className="psr__title">{t.title}</h4>
            <div className="psr__grid">
              {cells.map((c) => (
                <div className={`psr__cell psr__cell--${c.kind}`} key={c.kind}><b>{c.label}</b><p>{rich(c.text)}</p></div>
              ))}
            </div>
            <EvidenceLinks items={t.evidence} />
          </div>
        )
      })}
    </div>
  )
}

/* ── 딥다이브 페이지: 왼쪽 영상(디바이스) + 오른쪽 기술 탭 ─────────── */

interface DeepProps {
  p: Project
  num: string
  variant?: 'alt'
  next: string
  diagrams: { arch: ReactNode; flow: ReactNode; seq: ReactNode; notes: [string, string, string] }
}

function ProjectDeep({ p, num, variant, next, diagrams }: DeepProps) {
  const [phase, setPhase] = useState('')
  const onPhase = useCallback((t: string) => setPhase(t), [])
  const active = stepIndexOf(phase)
  const shown = Math.max(active, 0)
  const caption = p.demo.steps[shown]

  /* 챕터가 바뀌면 먼저 전체 화면을 잠깐 보여준 뒤(1.8초) 해당 영역으로 확대 */
  const [zoomed, setZoomed] = useState(false)
  useEffect(() => {
    setZoomed(false)
    const t = window.setTimeout(() => setZoomed(true), 1800)
    return () => window.clearTimeout(t)
  }, [shown])

  const narrow = useIsNarrow()
  const stage = (
    <DemoStage
      path={p.demo.path}
      hash={p.demo.hash}
      size={p.demo.size}
      title={p.demo.title}
      bare={p.device === 'phone'}
      focus={zoomed && !narrow ? p.demo.focus[shown] : undefined}
      onPhase={onPhase}
    />
  )

  return (
    <Cover id={`dm-${p.id}`} nav={p.id} page={p.demoPage} num={num} variant={variant} next={next} wide demo>
      <div className={`pf-deep pf-deep--${p.device}`}>
        <div className="pf-deep__left">
          <div className={`pf-device pf-device--${p.device}`}>
            {p.device === 'monitor' ? (
              <div className="pf-monitor">
                <div className="pf-monitor__screen">{stage}</div>
                <div className="pf-monitor__stand" />
                <div className="pf-monitor__base" />
              </div>
            ) : (
              stage
            )}
          </div>
          <div className="pf-deep__strip">
            <span className="pf-deep__now">{`NOW · ${String(shown + 1).padStart(2, '0')}`}</span>
            <span className="pf-deep__cap" title={caption}>{caption}</span>
            <span className="pf-deep__dots" aria-hidden>
              {p.demo.steps.map((s, i) => (
                <i key={s} className={i === shown ? 'on' : i < shown ? 'done' : undefined} />
              ))}
            </span>
          </div>
        </div>

        <aside className="pf-deep__panel">
          <h2 className={`pf-deep__title${'titleKr' in p && p.titleKr ? ' pf-deep__title--kr' : ''}`}>{p.title}</h2>
          <DetailTabs
            overline="DEEP DIVE"
            tabs={[
              /* 개요는 표지에서 끝냄. 같은 순서: 전체 그림 → 내가 한 일 → 왜 → 흐름 → 문제 해결 → 회고 */
              { id: 'arch', label: '아키텍처', content: <DiagramTab note={diagrams.notes[0]}>{diagrams.arch}</DiagramTab> },
              {
                id: 'roles',
                label: '역할 · 구현',
                content: (
                  <TextTab>
                    <DtRows items={p.roles} />
                    <h4 className="dt-subhead">왜 이렇게 했나</h4>
                    <DtRows items={p.why} />
                  </TextTab>
                ),
              },
              { id: 'tech', label: '기술 선정', content: <TextTab><DtRows items={p.tech} /></TextTab> },
              { id: 'flow', label: '흐름', content: <FlowTab flow={diagrams.flow} seq={diagrams.seq} notes={[diagrams.notes[1], diagrams.notes[2]]} /> },
              { id: 'psr', label: '트러블슈팅', content: <TextTab><Psr items={p.troubles} /></TextTab> },
              { id: 'retro', label: '회고', content: <RetroTab retro={p.retro} /> },
            ]}
          />
        </aside>
      </div>
    </Cover>
  )
}

/* ── 프로젝트 표지: 왼쪽 "무엇인가" · 오른쪽 "배경/문제 → 내가 한 일 → 결과" ── */

function ProjectCover({ p, variant }: { p: Project; variant?: 'alt' }) {
  const c = p.cover
  const kr = 'titleKr' in p && p.titleKr
  return (
    <Cover id={p.coverId} nav={p.id} page={p.coverPage} num={p.coverPage} variant={variant} bg={p.bg} next={`dm-${p.id}`} wide>
      <div className="pc">
        <div className="pc__info">
          <Reveal className="pf-overline">{c.kicker}</Reveal>
          <h2 className={`pc__title${kr ? ' pc__title--kr' : ''}`}>{p.title}</h2>
          <Reveal delay={0.08}>
            <p className="pc__catch">{c.catch}</p>
          </Reveal>
          <Reveal delay={0.14}>
            <dl className="pc__facts">
              {c.facts.map((f) => (
                <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
              ))}
              <div><dt>스택</dt><dd><TechStrip keys={p.stack} compact /></dd></div>
            </dl>
          </Reveal>
          <Reveal delay={0.2}>
            <nav className="pf-herolinks pc__links" aria-label={`${p.title} 링크`}>
              {p.links.map((l) => (
                <a key={l.url} className="pf-herolinks__item" href={l.url} target="_blank" rel="noopener noreferrer">
                  <span className="pf-herolinks__icon" aria-hidden>{l.label === 'GITHUB' ? <FaGithub /> : <FaPenNib />}</span>
                  <span className="pf-herolinks__txt"><b>{l.label}</b><span>{l.text}</span></span>
                  <FaArrowUpRightFromSquare className="pf-herolinks__go" aria-hidden />
                </a>
              ))}
            </nav>
          </Reveal>
        </div>

        <div className="pc__story">
          {c.story.map((s, i) => (
            <Reveal key={s.label} className="pc__step" delay={0.12 + i * 0.08}>
              <span className="pc__label"><i>{String(i + 1).padStart(2, '0')}</i>{s.label}</span>
              <h3>{s.head}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
          <Reveal className={`pc__step pc__step--result${c.result.award ? ' pc__step--award' : ''}`} delay={0.3}>
            <span className="pc__label"><i>03</i>결과{c.result.award && <em>🏆 {c.result.award}</em>}</span>
            <div className="pc__nums">
              {c.result.numbers.map((n) => (
                <div key={n.label}><b>{n.value}</b><span>{n.label}</span></div>
              ))}
            </div>
            <p>{c.result.note}</p>
          </Reveal>
        </div>
      </div>
    </Cover>
  )
}

/* ── PROJECT 01 · SSABREE TIME ───────────────────────── */

export function Project1Cover() {
  return <ProjectCover p={project1} />
}

export function Project1Deep() {
  return (
    <ProjectDeep
      p={project1}
      num="04"
      next={project2.coverId}
      diagrams={{
        arch: <SsabreeArch />,
        flow: <SsabreeFlow />,
        seq: <SsabreeSeq />,
        notes: [
          'EC2 한 대에서 Docker Compose로 Nginx · Spring · PostgreSQL · Redis를 구동합니다.',
          '인증 코드는 TTL 3분, 확인되면 인증 완료 표시는 TTL 30분으로 저장해 만료 처리를 Redis에 맡겼습니다.',
          'CONNECT의 JWT를 ChannelInterceptor에서 검증하고, 전송은 REST로, 수신은 멤버별 토픽으로 합니다.',
        ],
      }}
    />
  )
}

/* ── PROJECT 02 · 번역의 민족 ───────────────────────── */

export function Project2Cover() {
  return <ProjectCover p={project2} variant="alt" />
}

export function Project2Deep() {
  return (
    <ProjectDeep
      p={project2}
      num="05"
      variant="alt"
      next="cv-contact"
      diagrams={{
        arch: <BunminArch />,
        flow: <BunminFlow />,
        seq: <BunminSeq />,
        notes: [
          '서버 없이 강의자 PC 한 대에서 전 과정을 처리합니다(온디바이스).',
          '발화 단위로 ASR → NMT → TTS를 거치며, 목표 지연은 2초 이내입니다.',
          '설치부터 첫 실행까지, 관리자 권한이 없는 강의실 PC를 기준으로 했습니다.',
        ],
      }}
    />
  )
}
