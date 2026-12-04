import { useCallback, useState } from 'react'
import type { ReactNode } from 'react'
import { FaArrowUpRightFromSquare, FaGithub, FaPenNib } from 'react-icons/fa6'
import { Cover } from '../components/Cover'
import { Reveal } from '../components/Reveal'
import { EvidenceLinks } from '../components/rows'
import { TechStrip } from '../components/TechIcon'
import { DemoStage } from '../components/DemoStage'
import { SsabreeArch, SsabreeFlow, SsabreeSeq } from '../components/diagrams/SsabreeDiagrams'
import { BunminArch, BunminFlow, BunminSeq } from '../components/diagrams/BunminDiagrams'
import { IsoLegendCube } from '../components/diagrams/iso'
import { project1, project2 } from '../data/projects'
import type { RowItem, Trouble } from '../data/projects'
import { rich } from '../lib/rich'

type Project = typeof project1 | typeof project2
type Variant = 'alt' | undefined

/** "④ 그룹 매칭 — …" 형태의 자막에서 단계 인덱스(0-based)를 뽑는다 */
function stepIndexOf(text: string): number {
  const code = text.charCodeAt(0)
  return code >= 0x2460 && code <= 0x2473 ? code - 0x2460 : -1
}

const projectNo = (p: Project) => p.cover.kicker.split(' · ')[0]

/* ── 프로젝트 표지: 왼쪽 정보 · 오른쪽 데모 ───────────────────────── */

function CoverDemo({ p }: { p: Project }) {
  const [phase, setPhase] = useState('')
  const onPhase = useCallback((t: string) => setPhase(t), [])
  const shown = Math.max(stepIndexOf(phase), 0)
  const stage = (
    <DemoStage
      path={p.demo.path}
      hash={p.demo.hash}
      size={p.demo.size}
      title={p.demo.title}
      bare={p.device === 'phone'}
      onPhase={onPhase}
    />
  )
  return (
    <div className={`pc__demo pc__demo--${p.device}`}>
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
      <p className="pc__democap">
        <span>{`DEMO · ${String(shown + 1).padStart(2, '0')}`}</span>
        {p.demo.steps[shown]}
      </p>
    </div>
  )
}

function ProjectCover({ p, variant }: { p: Project; variant?: Variant }) {
  const c = p.cover
  const kr = 'titleKr' in p && p.titleKr
  return (
    <Cover id={p.coverId} nav={p.id} variant={variant} bg={p.bg} wide>
      <div className={`pc pc--${p.device}`}>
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

        <Reveal delay={0.2}>
          <CoverDemo p={p} />
        </Reveal>
      </div>
    </Cover>
  )
}

/* ── 슬라이드 공통 셸: 머리(프로젝트 · 장 제목 · 목차) + 본문 ─────────── */

const CHAPTERS = [
  { key: 'intro', label: '개요' },
  { key: 'arch', label: '아키텍처' },
  { key: 'roles', label: '역할 · 구현' },
  { key: 'tech', label: '기술 선정' },
  { key: 'flow', label: '흐름' },
  { key: 'psr', label: '트러블슈팅' },
  { key: 'retro', label: '회고' },
] as const
type Chapter = (typeof CHAPTERS)[number]['key']

const chapterHref = (p: Project, key: Chapter) => `#sl-${p.id}-${key === 'psr' ? 'psr1' : key}`

interface SlideProps {
  p: Project
  slug: string
  chapter: Chapter
  title: string
  /** 제목 옆 보조 문구 (예: 트러블슈팅 건 제목) */
  sub?: string
  variant?: Variant
  children: ReactNode
}

function Slide({ p, slug, chapter, title, sub, variant, children }: SlideProps) {
  const no = CHAPTERS.findIndex((c) => c.key === chapter) + 1
  return (
    <Cover id={`sl-${p.id}-${slug}`} nav={p.id} variant={variant} demo>
      <nav className="ps__toc" aria-label={`${p.title} 목차`}>
        {CHAPTERS.map((c) => (
          <a key={c.key} href={chapterHref(p, c.key)} className={c.key === chapter ? 'on' : undefined}>{c.label}</a>
        ))}
      </nav>
      <div className="ps">
        <header className="ps__head">
          <h2 className="ps__title">
            <i>{String(no).padStart(2, '0')}</i>
            {title}
            {sub && <span>{sub}</span>}
          </h2>
          <p className="ps__crumb">{projectNo(p)} · {p.title}</p>
        </header>
        <div className="ps__body">{children}</div>
      </div>
    </Cover>
  )
}

/* ── 슬라이드 본문 ─────────────────────────────────── */

/** 다이어그램 옆 설명 칸 — 그림의 번호와 같은 순서로 읽는다 */
export interface DiagramAside {
  lead: string
  groups: { head?: string; items: [string, string][] }[]
}

function Diagram({ children, aside }: { children: ReactNode; aside: DiagramAside }) {
  return (
    <div className="ps-dg">
      <div className="dg-wrap">
        {children}
        <p className="dg-note">
          <IsoLegendCube mine /> 본인 담당 &nbsp;·&nbsp; <IsoLegendCube muted /> 팀원 · 외부
        </p>
      </div>
      <aside className="ps-dg__aside">
        <p className="ps-dg__lead">{aside.lead}</p>
        {aside.groups.map((g, gi) => (
          <div className="ps-dg__group" key={g.head ?? gi}>
            {g.head && <h3>{g.head}</h3>}
            <ol>
              {g.items.map(([n, t]) => (
                <li key={n + t}><b>{n}</b><span>{rich(t)}</span></li>
              ))}
            </ol>
          </div>
        ))}
      </aside>
    </div>
  )
}

/** 번호 · 제목 · 설명 카드 묶음 */
function Cards({ items, cols }: { items: RowItem[]; cols: 2 | 3 }) {
  return (
    <div className={`ps-cards ps-cards--${cols}`}>
      {items.map((r) => (
        <article className="ps-card" key={r.title}>
          <h3>{r.no !== '—' && <i>{r.no}</i>}{r.title}</h3>
          <p>{rich(r.desc)}</p>
          <EvidenceLinks items={r.evidence} />
        </article>
      ))}
    </div>
  )
}

/** 트러블슈팅 한 건 — 왼쪽 상황(문제 · 원인 · 고려), 오른쪽 대응(판단 · 해결 · 결과 · 배움) */
function TroubleBody({ t }: { t: Trouble }) {
  const cell = (kind: string, label: string, text?: string) =>
    text ? (
      <div className={`psr__cell psr__cell--${kind}`} key={kind}><b>{label}</b><p>{rich(text)}</p></div>
    ) : null
  return (
    <div className="ps-psr">
      <div className="ps-psr__col">
        {cell('p', '문제', t.problem)}
        {cell('c', '원인', t.cause)}
        {cell('o', '고려한 것', t.options)}
      </div>
      <div className="ps-psr__col">
        {cell('d', '판단', t.decision)}
        {cell('s', '해결', t.solution)}
        {cell('r', '결과', t.result)}
        {cell('l', '배운 점', t.learned)}
        <EvidenceLinks items={t.evidence} />
      </div>
    </div>
  )
}

interface DeepDiagrams {
  arch: ReactNode
  flow: ReactNode
  seq: ReactNode
  asides: { arch: DiagramAside; flow: DiagramAside; seq: DiagramAside }
}

/** 개요 — 배경 · 내가 한 일 · 결과 */
function IntroBody({ p }: { p: Project }) {
  const c = p.cover
  return (
    <div className="ps-intro">
      {c.story.map((st, i) => (
        <article className="pc__step" key={st.label}>
          <span className="pc__label"><i>{String(i + 1).padStart(2, '0')}</i>{st.label}</span>
          <h3>{st.head}</h3>
          <p>{st.body}</p>
        </article>
      ))}
      <article className={`pc__step pc__step--result${c.result.award ? ' pc__step--award' : ''}`}>
        <span className="pc__label"><i>03</i>결과{c.result.award && <em>🏆 {c.result.award}</em>}</span>
        <div className="pc__nums">
          {c.result.numbers.map((n) => (
            <div key={n.label}><b>{n.value}</b><span>{n.label}</span></div>
          ))}
        </div>
        <p>{c.result.note}</p>
      </article>
    </div>
  )
}

function ProjectSlides({ p, variant, diagrams }: { p: Project; variant?: Variant; diagrams: DeepDiagrams }) {
  const s = { p, variant }
  const roleCols = p.roles.length % 3 === 0 && p.roles.length > 3 ? 3 : 2
  return (
    <>
      <Slide {...s} slug="intro" chapter="intro" title="개요" sub={p.cover.catch}>
        <IntroBody p={p} />
      </Slide>

      <Slide {...s} slug="arch" chapter="arch" title="아키텍처">
        <Diagram aside={diagrams.asides.arch}>{diagrams.arch}</Diagram>
      </Slide>

      <Slide {...s} slug="roles" chapter="roles" title="역할 · 구현">
        <Cards items={p.roles} cols={roleCols} />
      </Slide>

      <Slide {...s} slug="tech" chapter="tech" title="기술 선정">
        <Cards items={p.tech} cols={3} />
        <h3 className="ps-subhead">왜 이렇게 설계했나</h3>
        <Cards items={p.why} cols={3} />
      </Slide>

      <Slide {...s} slug="flow" chapter="flow" title="흐름" sub="데이터 플로우">
        <Diagram aside={diagrams.asides.flow}>{diagrams.flow}</Diagram>
      </Slide>

      <Slide {...s} slug="seq" chapter="flow" title="흐름" sub="시퀀스">
        <Diagram aside={diagrams.asides.seq}>{diagrams.seq}</Diagram>
      </Slide>

      {p.troubles.map((t, i) => (
        <Slide {...s} key={t.title} slug={`psr${i + 1}`} chapter="psr" title={`트러블슈팅 ${i + 1}/${p.troubles.length}`} sub={t.title}>
          <TroubleBody t={t} />
        </Slide>
      ))}

      <Slide {...s} slug="retro" chapter="retro" title="회고">
        <div className="ps-retro">
          <ul className="dt-retro">
            {p.retro.lines.map((l) => <li key={l}>{rich(l)}</li>)}
          </ul>
          <p className="dt-lesson">{p.retro.lesson}</p>
          {p.retro.link && <EvidenceLinks items={[p.retro.link]} />}
        </div>
      </Slide>
    </>
  )
}

/* ── PROJECT 01 · SSABREE TIME ───────────────────────── */

const SSABREE_ASIDES: DeepDiagrams['asides'] = {
  arch: {
    lead: 'EC2 한 대에서 Docker Compose로 Nginx · Spring · PostgreSQL · Redis를 구동합니다.',
    groups: [
      { head: '본인 담당', items: [
        ['API', '인증 · 게시판 · STOMP 채팅 · 팀 매칭 · FCM 등 **20개 이상 도메인 모듈**'],
        ['DB', 'ERD 1~3차 반복, **15개 이상 엔티티**(공동 설계) · Redis 인증 코드 TTL'],
        ['연동', 'Mattermost 본인 인증 · FCM 푸시(@Async) · solved.ac'],
      ] },
      { head: '팀원 담당', items: [
        ['앱', 'Android · iOS · Web — 같은 REST · STOMP API 사용'],
        ['배포', 'EC2 · Docker Compose · Nginx 리버스 프록시'],
      ] },
    ],
  },
  flow: {
    lead: '회원가입 본인 인증을 두 단계로 나누고, 만료 처리는 Redis TTL에 맡겼습니다.',
    groups: [
      { head: '① 인증 코드 발송 · TTL 3분', items: [
        ['1', '기수 · 이름 · Mattermost ID 입력'],
        ['2', '명단과 대조한 뒤 **6자리 코드** 생성'],
        ['3', '웹훅 DM 발송 — 서버는 비밀번호를 받지 않습니다'],
        ['4', '**AUTH:{MM ID}**를 TTL 3분으로 저장'],
      ] },
      { head: '② 코드 확인 → 가입 · TTL 30분', items: [
        ['1', '메신저로 받은 코드 입력'],
        ['2', 'AUTH와 비교, 일치하면 지워 **재사용 차단**'],
        ['3', '**VERIFIED:{MM ID}**를 TTL 30분으로 저장'],
        ['4', 'VERIFIED가 있을 때만 회원 저장'],
      ] },
    ],
  },
  seq: {
    lead: '채팅 메시지 한 건이 폰 A에서 폰 B까지 가는 과정입니다.',
    groups: [
      { items: [
        ['01–02', '**연결** — Nginx가 Upgrade 헤더를 넘겨 /ws-stomp로 WebSocket 연결'],
        ['03–04', '**인증** — CONNECT 헤더의 JWT를 ChannelInterceptor에서 검증'],
        ['05', '**구독** — 폰 B는 자기 전용 토픽 /topic/user/{B}/chat/7을 구독'],
        ['06–07', '**전송** — 폰 A는 REST로 보내고, 서버가 방 참여 검증 · 저장'],
        ['08', '**수신** — 멤버별 토픽으로 전달해 "내 메시지" 여부를 서버가 계산'],
      ] },
    ],
  },
}

export function Project1() {
  return (
    <>
      <ProjectCover p={project1} />
      <ProjectSlides
        p={project1}
        diagrams={{
          arch: <SsabreeArch />,
          flow: <SsabreeFlow />,
          seq: <SsabreeSeq />,
          asides: SSABREE_ASIDES,
        }}
      />
    </>
  )
}

/* ── PROJECT 02 · 번역의 민족 ───────────────────────── */

const BUNMIN_ASIDES: DeepDiagrams['asides'] = {
  arch: {
    lead: '서버 없이 강의자 PC 한 대에서 전 과정을 처리합니다(온디바이스).',
    groups: [
      { head: '본인 담당', items: [
        ['배포', '**PyInstaller → electron-builder → Inno Setup** 3단계 패키징'],
        ['설치', '관리자 권한 없는 per-user 설치 · 디스크 용량 사전 체크'],
        ['모델', '13~14GB 모델을 첫 실행 때 받는 사용자 플로우'],
        ['API', '로컬 FastAPI 서버 API 일부'],
      ] },
      { head: '팀원 담당', items: [
        ['AI', 'Whisper · NLLB-200 · TTS · Qwen3-VL'],
        ['UI', 'Electron 강의자 화면 · 수강자 브라우저'],
      ] },
    ],
  },
  flow: {
    lead: '왼쪽 줄은 강의 중 실시간 번역, 오른쪽 줄은 제가 맡은 설치 과정입니다.',
    groups: [
      { head: '실시간 번역 · 팀원 · 목표 2초', items: [
        ['1', '마이크 입력을 VAD로 발화 단위로 끊음'],
        ['2', 'Whisper로 한국어 음성 인식'],
        ['3', 'NLLB-200으로 영어 번역'],
        ['4–5', 'TTS 합성 후 수강자 브라우저에 동기화'],
      ] },
      { head: '설치 · 본인', items: [
        ['1', '작은 모델까지 담은 **2~3GB setup.exe**'],
        ['2–3', '**관리자 권한 없이** 설치 · 디스크 용량 사전 체크'],
        ['4', '첫 실행 때 13~14GB 모델 다운로드 · 설치'],
        ['5', '설치 완료 → 강의 시작'],
      ] },
    ],
  },
  seq: {
    lead: '관리자 권한이 없는 강의실 PC에서 설치부터 강의 시작까지의 과정입니다.',
    groups: [
      { items: [
        ['01–03', '**설치** — 권한 없이 실행, 디스크 용량을 확인한 뒤 per-user로 설치'],
        ['04–05', '**앱 시작** — Electron이 백엔드 exe(FastAPI)를 실행'],
        ['06–07', '**모델 준비** — 13~14GB 모델 다운로드 · 설치 플로우(본인)'],
        ['08–09', '**준비 완료** — localhost 응답을 받으면 강의 시작'],
      ] },
    ],
  },
}

export function Project2() {
  return (
    <>
      <ProjectCover p={project2} variant="alt" />
      <ProjectSlides
        p={project2}
        variant="alt"
        diagrams={{
          arch: <BunminArch />,
          flow: <BunminFlow />,
          seq: <BunminSeq />,
          asides: BUNMIN_ASIDES,
        }}
      />
    </>
  )
}
