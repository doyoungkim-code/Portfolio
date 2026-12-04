import { useCallback, useState } from 'react'
import type { ReactNode } from 'react'
import { FaArrowRight, FaArrowUpRightFromSquare, FaCircleCheck, FaGithub, FaLightbulb, FaMagnifyingGlass, FaPenNib, FaScrewdriverWrench, FaTriangleExclamation, FaTrophy } from 'react-icons/fa6'
import { CountUp, Medal, MedalIcon, toneOf } from '../components/Award'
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
import { CHAPTERS } from '../lib/pages'
import type { Chapter } from '../lib/pages'

type Project = typeof project1 | typeof project2
type Variant = 'alt' | undefined

/** "④ 그룹 매칭 — …" 형태의 자막에서 단계 인덱스(0-based)를 뽑는다 */
function stepIndexOf(text: string): number {
  const code = text.charCodeAt(0)
  return code >= 0x2460 && code <= 0x2473 ? code - 0x2460 : -1
}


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
          {c.result.awards && (
            <Reveal delay={0.11}>
              <ul className="pc__awards" aria-label="수상">
                {c.result.awards.map((a) => (
                  <li key={a.title} className={`is-${toneOf(a.rank)}${a.national ? ' is-national' : ''}`}>
                    <MedalIcon rank={a.rank} label={false} className="pc__awards-medal" />
                    <span>{a.title}</span>
                    <b>{a.rank}</b>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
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

interface SlideProps {
  p: Project
  slug: string
  chapter: Chapter
  /** 핵심 문장 — 이 장이 말하려는 결론 한 줄 */
  headline: string
  /** 장 이름 옆 보조 표시 (예: 시퀀스, 1/3) */
  sub?: string
  variant?: Variant
  children: ReactNode
}

function Slide({ p, slug, chapter, headline, sub, variant, children }: SlideProps) {
  const no = CHAPTERS.findIndex((c) => c.key === chapter)
  return (
    <Cover id={`sl-${p.id}-${slug}`} nav={p.id} variant={variant} demo>
      <div className={`ps ps--${chapter}`}>
        <header className="ps__head">
          <p className="ps__where">
            <span className={'titleKr' in p && p.titleKr ? 'kr' : undefined}>{p.title}</span>
            <i>{String(no + 1).padStart(2, '0')}</i>
          </p>
          <h2 className="ps__title">{CHAPTERS[no].label}{sub && <em>{sub}</em>}</h2>
          <p className="ps__headline">{headline}</p>
        </header>
        <div className="ps__body">{children}</div>
      </div>
    </Cover>
  )
}

/* ── 슬라이드 본문 ─────────────────────────────────── */

/** 다이어그램 옆 설명 칸 — 그림의 번호와 같은 순서로 읽는다 */
export interface DiagramAside {
  /** 슬라이드 핵심 문장으로 쓰인다 */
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

/** 역할 — 트러블슈팅과 같은 가로 행: 왼쪽 번호 · 제목, 오른쪽 설명. 행들이 남은 높이를 나눠 채움 */
function RoleRows({ items }: { items: RowItem[] }) {
  return (
    <ol className="ps-rows">
      {items.map((r) => (
        <li className="ps-row" key={r.title}>
          <h3><i>{r.no}</i>{r.title}</h3>
          <div>
            <p>{rich(r.desc)}</p>
            <EvidenceLinks items={r.evidence} />
          </div>
        </li>
      ))}
    </ol>
  )
}

/** 트러블슈팅 한 건 — 문제 · 원인 · 해결 · 결과 · 배운 점을 같은 격자의 가로 행으로 (왼쪽 단계 표, 오른쪽 내용) */
function TroubleBody({ t }: { t: Trouble }) {
  /* 원인이 없으면 '고려한 것'이 그 자리에, 둘 다 있으면 고려한 것은 해결 칸 위에 붙인다 */
  const second = t.cause ? { label: '원인', text: t.cause } : t.options ? { label: '고려한 것', text: t.options } : null
  const considered = t.cause && t.options ? t.options : null
  const steps = [
    { kind: 'p', label: '문제', icon: <FaTriangleExclamation />, body: <p>{rich(t.problem)}</p> },
    second && { kind: 'c', label: second.label, icon: <FaMagnifyingGlass />, body: <p>{rich(second.text)}</p> },
    {
      kind: 's',
      label: '해결',
      icon: <FaScrewdriverWrench />,
      body: (
        <>
          {considered && <p className="psf__note"><strong>고려한 것</strong>{rich(considered)}</p>}
          {t.decision && <p>{rich(t.decision)}</p>}
          {t.solution && <p>{rich(t.solution)}</p>}
        </>
      ),
    },
  ].filter(Boolean) as { kind: string; label: string; icon: ReactNode; body: ReactNode }[]

  return (
    <div className="psf">
      <ol className={`psf__flow psf__flow--${steps.length}`}>
        {steps.map((st, i) => (
          <li key={st.kind} className={`psf__step psf__step--${st.kind}`}>
            <span className="psf__tag"><i aria-hidden>{st.icon}</i>{st.label}</span>
            <div className="psf__body">{st.body}</div>
            {i < steps.length - 1 && <FaArrowRight className="psf__arrow" aria-hidden />}
          </li>
        ))}
      </ol>
      <div className="psf__result">
        <span className="psf__tag"><i aria-hidden><FaCircleCheck /></i>결과</span>
        <div className="psf__lbody">
          <p>{rich(t.result)}</p>
          {!t.learned && <EvidenceLinks items={t.evidence} />}
        </div>
      </div>
      {t.learned && (
        <div className="psf__learned">
          <span className="psf__tag"><i aria-hidden><FaLightbulb /></i>배운 점</span>
          <div className="psf__lbody">
            <p>{rich(t.learned)}</p>
            <EvidenceLinks items={t.evidence} />
          </div>
        </div>
      )}
    </div>
  )
}

interface DeepDiagrams {
  arch: ReactNode
  flow: ReactNode
  seq: ReactNode
  asides: { arch: DiagramAside; flow: DiagramAside; seq: DiagramAside }
}

/** 체크 아이콘 요점 목록 */
function Points({ items }: { items: string[] }) {
  return (
    <ul className="ps-points">
      {items.map((t) => <li key={t}><FaCircleCheck aria-hidden /><span>{rich(t)}</span></li>)}
    </ul>
  )
}

/** 개요 — 위: 배경 · 내가 한 일, 아래: 결과 띠 */
function IntroBody({ p }: { p: Project }) {
  const c = p.cover
  return (
    <div className="ps-intro">
      {c.story.map((st, i) => (
        <article className="ps-intro__card" key={st.label}>
          <span className="ps-intro__label"><i>{String(i + 1).padStart(2, '0')}</i>{st.label}</span>
          <h3>{st.head}</h3>
          <Points items={st.points} />
        </article>
      ))}
      <article className={`ps-intro__card ps-intro__result${c.result.awards ? ' ps-intro__result--award' : ''}`}>
        <span className="ps-intro__label"><i>03</i>결과{c.result.award && <em><FaTrophy aria-hidden />{c.result.award}</em>}</span>
        {c.result.awards && (
          <div className="ps-intro__awards">
            {c.result.awards.map((a) => <Medal key={a.title} a={a} />)}
          </div>
        )}
        <div className="ps-intro__side">
          <div className="ps-intro__nums">
            {c.result.numbers.map((n) => (
              <div key={n.label}><CountUp value={n.value} /><span>{n.label}</span></div>
            ))}
          </div>
          {c.result.awards ? <Points items={c.result.notes} /> : null}
        </div>
        {!c.result.awards && <Points items={c.result.notes} />}
      </article>
    </div>
  )
}

/** 기술 선정 — 같은 모양의 카드 한 판: 윗줄 기술, 아랫줄 설계 판단 (6열 그리드에서 개수대로 나눠 꽉 채움) */
function TechGrid({ tech, why }: { tech: RowItem[]; why: RowItem[] }) {
  const card = (r: RowItem, kind: 'tech' | 'why', n: number) => (
    <article className={`ps-tg__card ps-tg__card--${kind}`} key={r.title} style={{ gridColumn: `span ${6 / n}` }}>
      <span className="ps-tg__chip">{kind === 'tech' ? `기술 ${r.no}` : '설계 판단'}</span>
      <h3>{r.title}</h3>
      <p>{rich(r.desc)}</p>
      <EvidenceLinks items={r.evidence} />
    </article>
  )
  return (
    <div className="ps-tg">
      {tech.map((r) => card(r, 'tech', tech.length))}
      {why.map((r) => card(r, 'why', why.length))}
    </div>
  )
}

interface Headlines {
  intro: string
  roles: string
  tech: string
  retro: string
}

function ProjectSlides({ p, variant, diagrams, headlines }: { p: Project; variant?: Variant; diagrams: DeepDiagrams; headlines: Headlines }) {
  const s = { p, variant }
  return (
    <>
      <Slide {...s} slug="intro" chapter="intro" headline={headlines.intro}>
        <IntroBody p={p} />
      </Slide>

      <Slide {...s} slug="arch" chapter="arch" headline={diagrams.asides.arch.lead}>
        <Diagram aside={diagrams.asides.arch}>{diagrams.arch}</Diagram>
      </Slide>

      <Slide {...s} slug="roles" chapter="roles" headline={headlines.roles}>
        <RoleRows items={p.roles} />
      </Slide>

      <Slide {...s} slug="tech" chapter="tech" headline={headlines.tech}>
        <TechGrid tech={p.tech} why={p.why} />
      </Slide>

      <Slide {...s} slug="flow" chapter="flow" sub="데이터 플로우 1 / 2" headline={diagrams.asides.flow.lead}>
        <Diagram aside={diagrams.asides.flow}>{diagrams.flow}</Diagram>
      </Slide>

      <Slide {...s} slug="seq" chapter="flow" sub="시퀀스 2 / 2" headline={diagrams.asides.seq.lead}>
        <Diagram aside={diagrams.asides.seq}>{diagrams.seq}</Diagram>
      </Slide>

      {p.troubles.map((t, i) => (
        <Slide {...s} key={t.title} slug={`psr${i + 1}`} chapter="psr" sub={`${i + 1} / ${p.troubles.length}`} headline={t.title}>
          <TroubleBody t={t} />
        </Slide>
      ))}

      <Slide {...s} slug="retro" chapter="retro" headline={headlines.retro}>
        <div className="ps-retro">
          <blockquote className="ps-retro__lesson">
            <span className="ps-retro__tag">{p.retro.lessonLabel}</span>
            <p>{p.retro.lesson}</p>
          </blockquote>
          <div className="ps-retro__next">
            <span className="ps-retro__tag ps-retro__tag--next"><FaArrowRight aria-hidden />{p.retro.linesLabel}</span>
            <ol className="ps-retro__lines">
              {p.retro.lines.map((l, i) => (
                <li key={l}><i>{String(i + 1).padStart(2, '0')}</i><p>{rich(l)}</p></li>
              ))}
            </ol>
          </div>
          {p.retro.link && <EvidenceLinks items={[p.retro.link]} />}
        </div>
      </Slide>
    </>
  )
}

/* ── PROJECT 01 · SSABREE TIME ───────────────────────── */

const SSABREE_ASIDES: DeepDiagrams['asides'] = {
  arch: {
    lead: 'EC2 한 대에서 Docker Compose로 Nginx, Spring, PostgreSQL, Redis를 구동합니다.',
    groups: [
      { head: '본인 담당', items: [
        ['API', '인증 · 게시판 · STOMP 채팅 · 팀 매칭 · FCM 푸시 **담당 도메인 API**'],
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
        ['03–04', '**인증** — ChannelInterceptor를 구현한 StompHandler가 CONNECT 헤더의 JWT 검증'],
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
        headlines={{
          intro: '교육생만 쓰는 폐쇄형 커뮤니티를 만들어, 스토어 출시 후 150명 이상이 썼습니다.',
          roles: '인증부터 채팅, 매칭, 푸시까지 백엔드 도메인 API를 구현했습니다.',
          tech: 'Redis와 STOMP는 직접 구현하며 골랐고, PostgreSQL은 팀이 함께 정했습니다.',
          retro: '출시 뒤 돌아보니 토큰 관리와 설계 순서가 아쉬웠습니다.',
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
        ['모델', '13~14GB 모델을 첫 실행 때 받는 설치 과정'],
        ['API', '초대 링크 · 강의자 접근 제한 · 자막 저장 · 설치 API(FastAPI)'],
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
        ['06–07', '**모델 준비** — 13~14GB 모델 다운로드 · 설치 과정(본인)'],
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
        headlines={{
          intro: '서버 지원이 무산된 뒤 노트북 단독 실행으로 바꾸고, 강의실 PC 설치까지 맡았습니다.',
          roles: '설치, 배포와 로컬 FastAPI를 구현하고, 팀장으로 일정과 통합을 조율했습니다.',
          tech: '관리자 권한이 없고 Python도 깔려 있지 않은 강의실 PC에 맞춰 골랐습니다.',
          retro: '권한 없이 설치되게 만든 대가로 디스크 사용량이 늘었습니다.',
        }}
      />
    </>
  )
}
