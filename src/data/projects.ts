import type { TechKey } from '../components/TechIcon'

export interface Evidence {
  label: string
  url: string
}

export interface RowItem {
  no: string
  title: string
  desc: string
  evidence?: Evidence[]
}

/** 근거가 없는 칸은 비워 둔다 — 값이 있는 칸만 화면에 표시된다 */
export interface Trouble {
  title: string
  problem: string
  cause?: string
  options?: string
  decision?: string
  solution?: string
  result: string
  learned?: string
  evidence?: Evidence[]
}

/* 커밋 고정 링크 — 코드가 바뀌어도 가리키는 줄이 유지된다 */
const SSABREE_SRC =
  'https://github.com/doyoungkim-code/SSABREE_TIME/blob/67bdd1e71809d06ccebcf1e6e34bee8ec6d5a855/backend/src/main/java/com/ssafy/ssabre'
const BUNMIN_COMMIT = 'https://github.com/doyoungkim-code/Bunmin/commit'

export interface Shot {
  src: string
  alt: string
}

/** 프로젝트 표지 — 왼쪽: 무엇인가(한 줄 + 정보표), 오른쪽: 이야기 3단(배경/문제 → 내가 한 일 → 결과) */
export interface CoverStory {
  label: string
  head: string
  /** 줄글 대신 한 줄씩 끊어 읽는 요점 */
  points: string[]
}
export interface CoverNumber {
  value: string
  label: string
}
/** 수상 — 메달 카드로 표시 (national: 전국 단위라 더 크게 강조) */
export interface CoverAward {
  rank: string
  title: string
  detail: string
  national?: boolean
}
export interface ProjectCoverData {
  kicker: string
  catch: string
  facts: { k: string; v: string }[]
  story: [CoverStory, CoverStory]
  result: { numbers: CoverNumber[]; notes: string[]; award?: string; awards?: CoverAward[] }
}

/** 회고 — 배움 몇 줄 + 마지막에 굵게 쓰는 교훈 한 문장 (레퍼런스 노트 형식) */
export interface Retro {
  lessonLabel: string
  linesLabel: string
  lines: string[]
  lesson: string
  link?: Evidence
}

export const project1 = {
  id: 'p1',
  coverId: 'cv-p1',
  device: 'phone' as const,
  title: 'SSABREE TIME',
  cover: {
    kicker: 'PROJECT 01',
    catch: 'SSAFY 교육생만 쓰는 커뮤니티 겸 팀 매칭 앱입니다.',
    facts: [
      { k: '기간', v: '2026.01.06 – 02.09 · 6주' },
      { k: '팀', v: '6인 · Backend 2명 중 1명' },
      { k: '담당', v: '인증, 게시판, 실시간 채팅, 팀 매칭, 푸시 API' },
      { k: '기여', v: '커밋 158 / 팀 전체 761' },
    ],
    story: [
      {
        label: '배경',
        head: '교육생만 들어오는 커뮤니티가 필요했습니다',
        points: ['에브리타임처럼 쓰되 **SSAFY 교육생만 가입**하는 폐쇄형 커뮤니티', '가입 자격은 Mattermost 본인 인증으로 확인'],
      },
      {
        label: '내가 한 일',
        head: '가입부터 채팅, 매칭까지 백엔드를 구현했습니다',
        points: ['JWT 토큰 발급과 **Mattermost 본인 인증**', '게시판과 STOMP 실시간 채팅', '팀/스터디 매칭과 FCM 푸시', 'ERD 공동 설계'],
      },
    ],
    result: {
      numbers: [
        { value: '150+', label: '누적 실사용자' },
        { value: '2', label: '스토어 출시' },
        { value: '5개월', label: '운영 (팀)' },
      ],
      notes: ['원스토어, 앱스토어 출시 **1주 만에 100명 이상 가입**', '팀이 AWS EC2에 배포해 수료(2026.06)까지 운영'],
    },
  } as ProjectCoverData,
  stack: ['java', 'spring', 'postgres', 'redis'] as TechKey[],
  repoUrl: 'https://github.com/doyoungkim-code/SSABREE_TIME',
  demo: {
    path: 'demo/ssabree/index.html',
    hash: 'autoplay',
    bare: true, /* 배경 없이 휴대폰만 */
    size: { w: 440, h: 880 }, /* 세로 논리 뷰포트 — 휴대폰이 꽉 차게 */
    title: 'SSABREE TIME 데모 — 갤럭시 폰 2대 실시간 동기화',
    steps: [
      '앱 시작 — 스플래시와 로그인 화면입니다',
      '홈 대시보드 — 인사말 · D-Day · 모집 배너 · 식단 · 게시판을 보여 줍니다',
      '게시판 — Hot 게시글 · 투표 · 좋아요 · 댓글/대댓글을 지원합니다',
      'AI 콘텐츠 검열(팀원 구현) — 부적절한 글은 싸피봇(Gemini)이 블라인드합니다',
      '그룹 매칭 — 스터디 모집글을 보고 포트폴리오와 함께 지원합니다',
      '실시간 수락 — 스터디장이 수락하면 내 폰에 FCM 푸시가 도착합니다',
      '실시간 쪽지 — WebSocket(STOMP) 채팅으로 상대 메시지가 바로 도착합니다',
      '알림함 & 마이페이지 — 포트폴리오와 solved.ac를 연동합니다',
    ],
  },
  /* 사진이 오기 전까지는 데모 캡처(npm run capture)가 이 파일명으로 생성된다 */
  bg: { src: 'images/ssabree-1.jpg', blur: true },
  links: [
    { label: 'GITHUB', text: 'SSABREE_TIME', url: 'https://github.com/doyoungkim-code/SSABREE_TIME' },
    { label: 'BLOG', text: '프로젝트 회고', url: 'https://dyomyo.tistory.com/118' },
  ],
  shots: [
    { src: 'images/ssabree-1.jpg', alt: 'SSABREE TIME 모바일 화면 1' },
    { src: 'images/ssabree-2.jpg', alt: 'SSABREE TIME 모바일 화면 2' },
  ] as Shot[],
  retroUrl: 'https://dyomyo.tistory.com/118',
  roles: [
    { no: '01', title: '인증/인가', desc: 'JWT Access(30분), Refresh(1년) 토큰을 발급했습니다. Access Token은 **Spring Security 필터에서 요청마다** 검증하고, Refresh Token은 재발급 API에서 따로 검증합니다. 가입은 교육생 명단과 대조하는 Mattermost 본인 인증을 통과해야만 가능합니다(흐름은 05-1).', evidence: [{ label: '인증 코드', url: `${SSABREE_SRC}/auth/service/MattermostAuthService.java#L83` }, { label: '가입 전 확인', url: `${SSABREE_SRC}/member/service/MemberService.java#L130` }] },
    { no: '02', title: '게시판, 검색', desc: 'CRUD와 좋아요, 스크랩, 투표, **커서 기반 페이지네이션**, 검색 기록을 집계한 인기 검색어를 구현했습니다.' },
    { no: '03', title: '실시간 채팅', desc: 'WebSocket STOMP 채팅 서버를 만들고, CONNECT 때 **ChannelInterceptor를 구현한 StompHandler에서 JWT를 검증**했습니다.', evidence: [{ label: 'JWT 검증', url: `${SSABREE_SRC}/chat/handler/StompHandler.java#L43-L61` }] },
    { no: '04', title: '팀/스터디 매칭', desc: '**생성 → 모집 → 운영 → 종료** 생명주기 API와 지원/수락/거절, Task 관리를 구현했습니다.' },
    { no: '05', title: 'FCM 푸시', desc: 'Firebase Admin SDK를 연동해 이벤트별 푸시를 **@Async로 비동기 전송**했습니다.', evidence: [{ label: '푸시 전송', url: `${SSABREE_SRC}/notification/service/FCMService.java#L19` }] },
    { no: '06', title: 'DB 설계 (공동)', desc: '**ERD를 1~3차까지 반복**해 15개 이상의 엔티티를 함께 설계했습니다. 댓글 Soft Delete(트리 보존), 포트폴리오 CRUD와 solved.ac 연동도 맡았습니다.' },
  ] as RowItem[],
  why: [
    { no: '—', title: '@Async 푸시 분리', desc: '**API 응답이 푸시 전송을 기다리지 않도록** 이벤트별 푸시를 비동기로 분리했습니다.' },
    { no: '—', title: 'Mattermost 인증 코드', desc: '서버가 Mattermost 비밀번호를 받지 않도록, 메신저로 **인증 코드를 보내 입력받는 방식**을 택했습니다.' },
    { no: '—', title: '커서 페이지네이션', desc: '게시글이 쌓여도 조회 비용이 크게 늘지 않도록, 확장을 고려해 **offset 대신 커서 기반**으로 목록을 조회했습니다.' },
  ] as RowItem[],
  /* 기술 선정 — PostgreSQL은 팀 결정 당시의 판단, Redis · STOMP는 저장소 코드(@67bdd1e)로 확인한 본인 구현 기준 */
  tech: [
    { no: '01', title: 'PostgreSQL', desc: '팀이 함께 정했습니다. 게시글과 댓글, 팀, 채팅처럼 서로 참조하는 데이터가 많아 **조인이 많은 쿼리**를 다루기 좋다고 봤고, 시간순으로 쌓이는 데이터를 날짜, 시간 함수로 조회하기 편한 점도 고려했습니다.' },
    { no: '02', title: 'Redis', desc: '회원가입 인증 코드(3분)와 인증 완료 표시(30분)처럼 **잠깐만 유효한 값을 TTL로 저장**했습니다. 만료 처리를 Redis에 맡겨 DB에 만료 시각 컬럼이나 정리 작업을 둘 필요가 없었습니다.', evidence: [{ label: 'TTL 저장', url: `${SSABREE_SRC}/auth/service/MattermostAuthService.java#L107-L117` }] },
    { no: '03', title: 'WebSocket STOMP', desc: '**Polling 대신 구독**으로 새 메시지를 바로 받습니다. 전송은 REST로 받아 방 참여 검증과 저장을 한 곳에서 처리하고, 멤버마다 /topic/user/{id}/chat/{roomId}로 따로 보내 "내 메시지" 여부를 서버가 계산합니다. WebSocket이 막힌 환경을 위해 SockJS 폴백도 두었습니다.', evidence: [{ label: '설정', url: `${SSABREE_SRC}/global/config/WebSocketConfig.java#L32` }, { label: '멤버별 전송', url: `${SSABREE_SRC}/chat/service/ChatService.java#L184-L204` }] },
  ] as RowItem[],
  troubles: [
    {
      title: '엔드포인트만 적힌 명세서로 API를 5차까지 수정',
      problem: '웹, Android, iOS 팀의 요청에 맞춰 API를 5차까지 수정해야 했습니다.',
      cause: '처음 명세에 메서드와 엔드포인트만 적고 Request, Response body를 빠뜨렸습니다. DB를 API 설계보다 먼저 만들어 순서도 어긋났습니다.',
      solution: 'Request, Response body를 **필드 단위로 채워** 명세를 다시 쓰고 Swagger로 문서화했습니다.',
      result: '5차 명세를 확정한 뒤로는 출시까지 클라이언트의 명세 변경 요청이 따로 없었습니다.',
      learned: '처음에는 엔드포인트만 정해도 충분하다고 생각했지만, 세 클라이언트와 맞춰 보니 필드까지 먼저 합의해야 했습니다.',
    },
    {
      title: '회원탈퇴를 완전 삭제로 바꾼 뒤 4일간 이어진 FK 오류',
      problem: '탈퇴 뒤에도 개인 정보가 남는 부담 때문에 soft delete였던 탈퇴를 완전 삭제로 바꿨습니다. 지워진 회원을 참조하는 도메인이 하나를 고치면 다른 곳에서 드러나는 식이라, 원인을 모두 찾는 데 4일이 걸렸습니다(출시 전).',
      cause: '팀 리더, 게시글, 댓글, 팀 소속이 지워진 회원을 계속 참조하고 있었습니다.',
      decision: '**활동 중인 팀이나 스터디가 있으면 탈퇴를 막고**, 그 외에는 계정을 완전 삭제했습니다. 게시글과 댓글은 soft delete 처리하고 작성자 연결만 끊어 댓글 트리를 보존했습니다. 좋아요, 스크랩, 채팅, 포트폴리오, 알림 같은 회원 데이터는 삭제하고, 리더였던 팀과 스터디는 리더를 null로 처리했습니다.',
      result: '출시 후 운영하는 동안 **탈퇴로 생긴 오류가 없었습니다**.',
      learned: '이후에는 데이터를 바꾸기 전에 다른 도메인에서 어떻게 참조되는지부터 확인합니다.',
      evidence: [{ label: '탈퇴 처리 코드', url: `${SSABREE_SRC}/member/service/MemberService.java#L273-L361` }],
    },
    {
      title: 'Jackson 3 전환 후 Redis 직렬화 오류',
      problem: 'Spring Boot 4.0으로 올린 뒤 Redis 캐시의 직렬화 설정이 전부 깨졌습니다.',
      cause: 'Spring Boot 4.0이 Jackson 3을 기본으로 쓰면서 패키지가 com.fasterxml.jackson에서 tools.jackson으로 바뀌었습니다. 나온 지 얼마 안 된 버전이라 참고 자료와 AI 도구의 도움도 제한적이었습니다.',
      solution: '에러 로그를 따라가 **Jackson 3 전환이 원인인 것을 제가 확인**했습니다. 이후 팀원과 함께 JsonMapper에 default typing(NON_FINAL)을 켜서 타입 정보(@class)를 JSON에 함께 저장하게 하고, GenericJacksonJsonRedisSerializer에 넘겼습니다.',
      result: '역직렬화 오류가 사라지고 Redis 캐시가 정상으로 돌아왔습니다.',
      evidence: [{ label: '직렬화 설정', url: `${SSABREE_SRC}/global/config/CacheConfig.java#L41` }],
    },
  ] as Trouble[],
  /* 회고 — 트러블슈팅에서 안 한 이야기: 아쉬운 점과 다시 한다면 바꿀 것 (Refresh Token 미저장은 AuthService · JwtTokenProvider 코드로 확인) */
  retro: {
    lessonLabel: '아쉬운 점',
    linesLabel: '다시 만든다면',
    lines: [
      'Refresh Token을 **Redis에 저장**해 로그아웃과 탈퇴 때 지우고, 재발급할 때마다 새 토큰으로 바꾸겠습니다.',
      'DB를 먼저 만들고 API를 나중에 설계해 수정이 늘었습니다. 다음에는 **API 명세를 먼저 합의한 뒤** ERD를 맞추겠습니다.',
    ],
    lesson: '모바일에서 재로그인을 줄이려고 Refresh Token 만료를 1년으로 잡았지만, 서버에 저장하지 않아 로그아웃하거나 탈퇴해도 이미 발급된 토큰을 무효화할 수 없었습니다.',
    link: { label: '블로그 회고 전문', url: 'https://dyomyo.tistory.com/118' },
  } as Retro,
}

export const project2 = {
  id: 'p2',
  coverId: 'cv-p2',
  device: 'monitor' as const,
  title: '번역의 민족',
  titleKr: true,
  cover: {
    kicker: 'PROJECT 02 · 기업연계',
    catch: '강의자의 한국어 발화를 영어 자막과 음성으로 바꿔 주는, 강의자 PC 한 대에서 도는 AI 번역 앱입니다.',
    facts: [
      { k: '기간', v: '2026.04.06 – 06.02 · 8주' },
      { k: '팀', v: '6인, 팀장' },
      { k: '담당', v: '설치 파일 배포, 로컬 FastAPI API, 요구사항과 일정 관리' },
      { k: '기여', v: '커밋 67 / 팀 전체 521' },
    ],
    story: [
      {
        label: '문제',
        head: '고사양 서버 지원이 무산됐고, 2초 목표는 그대로였습니다',
        points: ['기업 목표는 발화 후 **2초 이내 번역**', '명세가 전제한 고사양 서버 지원 무산'],
      },
      {
        label: '내가 한 일',
        head: '백엔드를 넘어, 강의실 PC에 실제로 설치되는 것까지 맡았습니다',
        points: ['노트북에서 직접 돌려 보고 정하자고 제안, 3주 검증 끝에 **온디바이스로 전환**', 'AI 모델이 든 앱을 관리자 권한 없이 설치되도록 패키징', '로컬 FastAPI로 초대 링크, 자막 저장, 설치 API 구현'],
      },
    ],
    result: {
      awards: [
        { rank: '3위', title: '전국 전시발표회', detail: '전국 117팀 중', national: true },
        { rank: '1위', title: '본선 자율 프로젝트', detail: '본선 11팀 중' },
      ],
      numbers: [{ value: '2초', label: '팀 측정, 발화 → 자막, 음성' }],
      notes: ['최종 시연에서 발화 뒤 **2초 안에 자막과 음성**이 나오는 것 확인(AI 파트 팀원 측정)'],
      award: '삼성청년SW·AI아카데미 · 2026',
    },
  } as ProjectCoverData,
  stack: ['python', 'fastapi', 'electron'] as TechKey[],
  repoUrl: 'https://github.com/doyoungkim-code/Bunmin',
  demo: {
    path: 'demo/bunmin/index.html',
    hash: 'autoplay',
    size: { w: 1120, h: 700 }, /* 모니터 16:10 */
    title: '번역의 민족 데모 — 강의자 화면 자동 시연',
    steps: [
      '강의자료를 올리면 OCR → VLM 번역을 거칩니다',
      '마이크를 켜고 강의를 시작합니다',
      '발화가 끝날 때마다 ASR → NMT → 자막 → TTS로 전달합니다',
      '커서 스팟라이트와 판서가 수강자 화면에 동기화됩니다',
      '회선 품질 변화를 헤더 칩으로 표시합니다',
      '일시정지하면 수강자 화면에 Paused 오버레이가 뜹니다',
      '강의가 끝나면 자막을 TXT/SRT로 내려받습니다',
    ],
  },
  /* 사진(award.jpg 등)이 오면 여기서 교체. 그 전까지는 데모 캡처(npm run capture) */
  bg: { src: 'images/translate-1.png', blur: true },
  links: [{ label: 'GITHUB', text: 'Bunmin', url: 'https://github.com/doyoungkim-code/Bunmin' }],
  shots: [
    { src: 'images/translate-1.png', alt: '번역의 민족 화면 1' },
    { src: 'images/translate-2.png', alt: '번역의 민족 화면 2' },
  ] as Shot[],
  roles: [
    { no: '01', title: 'Electron 배포 파이프라인', desc: 'PyInstaller → electron-builder → Inno Setup **3단계 패키징 파이프라인**을 만들었습니다(도구별 이유는 기술 선정). 설치 스크립트 작성에는 Claude Code를 썼고, 결과는 강의실 PC에 직접 설치해 확인했습니다.' },
    { no: '02', title: '설치와 모델 다운로드 과정', desc: '13~14GB 모델을 첫 실행 때 내려받는 과정을 만들었습니다. FastAPI에 디스크 여유 공간 확인과 다운로드 시작 API를 두고, 진행률 측정과 오류 처리를 다듬어 **비개발자도 끝까지 설치할 수 있게** 했습니다.' },
    { no: '03', title: 'FastAPI 백엔드', desc: '**수강자 초대 링크 API**(강의자 PC의 LAN IP 조회, 방화벽 허용 규칙 등록 시도. 권한이 없으면 수동 추가 안내), 강의자 역할 접근 제한(WebSocket 접속 주소가 127.0.0.1이나 ::1일 때만 허용하고 중복 연결은 거부), 강의 자막 자동 저장과 다운로드 API를 구현했습니다.', evidence: [{ label: '초대 링크', url: `${BUNMIN_COMMIT}/ac2047806a1fbaa5a1f7e5fc22abfb8616ee844a` }, { label: '접근 제한', url: `${BUNMIN_COMMIT}/41b5fa35ecef42a1e9067e2d1f183df1f3fb2772` }, { label: '자막 저장', url: `${BUNMIN_COMMIT}/06043bf664ad9acd50b301bb06314a4de724d0e8` }] },
    { no: '04', title: '팀장, 협업', desc: '기업 요구사항 명세와 일정을 관리했습니다. AI, Frontend, Backend 결과물을 **하나의 설치본으로 합치는 과정**과 역할 분담을 조율했습니다.' },
  ] as RowItem[],
  /* 기술 선정 — Electron은 본인 경험, PyInstaller · Inno Setup은 저장소 설치 문서 · installer.iss 기준 */
  tech: [
    { no: '01', title: 'Electron', desc: '혼자 스케줄러 앱을 만들며 익힌 Electron을 팀 프로젝트에 적용했습니다. 팀이 만든 웹 화면을 데스크톱 앱으로 감싸고, Python 백엔드 실행 파일을 앱 안에 함께 넣어(extraResources) **하나의 프로그램으로 실행**되게 했습니다.', evidence: [{ label: '스케줄러 첫 커밋', url: 'https://github.com/doyoungkim-code/cube_scheduler/commit/cda02afeb4563754000ad13668660d627df4da5a' }] },
    { no: '02', title: 'PyInstaller', desc: '강의실 PC에 **Python을 따로 설치하지 않아도 되도록** FastAPI 백엔드와 의존성을 실행 파일 하나로 묶었습니다.' },
    { no: '03', title: 'Inno Setup', desc: '4GB가 넘는 설치 데이터를 electron-builder 기본 설치본(NSIS)으로 빌드하면 **mmap 오류로 압축에 실패**해 Inno Setup으로 바꿨습니다. 사용자 단위 설치와 설치 전 디스크 여유 공간 검사도 이 설치 스크립트에 넣었습니다.', evidence: [{ label: '디스크 검사', url: `${BUNMIN_COMMIT}/63981e1c17989b96d863ad974c7dd794176cb796` }] },
  ] as RowItem[],
  why: [
    { no: '—', title: 'per-user 설치', desc: '강의실 PC에 **관리자 권한이 없어서**, 권한 없이 설치되는 사용자 단위 설치를 택했습니다.' },
    { no: '—', title: '첫 실행 다운로드', desc: '설치 파일은 **주고받기 좋게 2~3GB**로 두고, 13~14GB 모델은 첫 실행 때 내려받도록 나눴습니다.' },
  ] as RowItem[],
  troubles: [
    {
      title: '고사양 서버 지원 무산, 2초 목표는 유지',
      problem: '명세가 전제한 고사양 서버 지원이 무산됐습니다. 기업 목표(2초 이내 실시간 번역)는 그대로였습니다.',
      options: '클라우드 GPU 서버 대여, 기능과 목표 축소, 노트북 한 대에서 모든 AI를 처리하는 온디바이스를 두고 팀 의견이 크게 갈렸습니다.',
      decision: '**노트북에서 모델을 직접 실행한 결과로 정하자고 제안**했습니다. GPU 서버는 비용과 강의실의 서버, 네트워크 의존 때문에 제외했고, 축소안은 온디바이스가 가능하다는 것을 확인하면서 필요가 없어졌습니다.',
      solution: '3주간 검증한 끝에 온디바이스 앱으로 방향을 바꾸고, 요구사항 명세와 일정을 다시 짰습니다.',
      result: '고사양 서버 없이 완성했고, 최종 시연에서 **발화 뒤 2초 안에 자막과 음성**이 나오는 것을 확인했습니다(팀원 측정). 본선 1위(11팀), 전국 3위(117팀)를 받았습니다.',
    },
    {
      title: '개발 환경에선 되던 AI 기능이 설치본에서 멈춤',
      problem: '개발 PC에서는 되던 마이크 인식, 음성 인식, TTS가 패키징한 설치본에서만 동작하지 않았습니다.',
      cause: '원인은 세 가지였습니다. 설치본은 화면을 file://로 열었고 **마이크 권한 요청을 처리하는 코드가 없어** getUserMedia가 동작하지 않았습니다. PyInstaller는 VAD 모델(silero_vad)과 TTS 발음 데이터(espeak-ng-data)를 빠뜨렸고, 설치 때 가중치 없이 빈 폴더만 남은 모델 디렉토리를 정상 모델로 인식했습니다.',
      solution: '백엔드 /health 응답을 기다린 뒤 백엔드가 서빙하는 http://127.0.0.1로 화면을 열고, Electron 세션에 마이크 권한 허용 핸들러를 넣었습니다. PyInstaller spec에 빠진 데이터 파일을 추가하고, 모델 폴더는 가중치 파일(.safetensors, .bin, .onnx 등)이 있을 때만 쓰도록 검사했습니다. 이후 **다른 PC에 설치해 확인하는 단계**를 배포 절차에 넣었습니다.',
      result: '설치본에서도 마이크, 음성 인식, TTS가 정상 동작했습니다.',
      evidence: [
        { label: '마이크, 화면 로드', url: `${BUNMIN_COMMIT}/a398c662208e6ca9ab73f0acd70d4b5092a11e68` },
        { label: '누락 데이터', url: `${BUNMIN_COMMIT}/bdad6096cacbd5071bd71c7d6cd2a637b02f1e0f` },
        { label: '빈 모델 폴더', url: `${BUNMIN_COMMIT}/576f757b37cdbef1db68b831865dea9653ddca98` },
      ],
    },
    {
      title: '관리자 권한 없는 강의실 PC에서 설치 실패',
      problem: '관리자 권한이 없는 실제 강의실 PC에서 설치조차 되지 않았습니다.',
      cause: '설치 마법사가 PrivilegesRequired=admin으로, 앱 실행 파일도 requireAdministrator로 빌드돼 있어 설치와 실행 모두 관리자 권한을 요구했습니다.',
      decision: '설치 마법사를 **PrivilegesRequired=lowest**로, 실행 파일을 asInvoker로 바꿔 사용자 폴더에 설치되게 했습니다. 바탕화면 바로가기도 공용 위치에서 사용자 위치로 옮겼습니다.',
      solution: '권한 없이 실행하자 모델 캐시의 symlink를 읽지 못하는 오류(WinError 448)가 새로 생겨, symlink 대신 파일 복사로 모델을 받게 했습니다(회고에서 이어집니다).',
      result: '권한 없는 강의실 PC에서도 설치와 실행에 성공했습니다.',
      evidence: [{ label: 'per-user 전환 커밋', url: `${BUNMIN_COMMIT}/91c0492b5e42e65d212cae05c70d3289ab346294` }],
    },
  ] as Trouble[],
  /* 회고 — 트러블슈팅에서 안 한 이야기: per-user 설치의 대가(symlink → copy, 언인스톨 잔여 캐시). 근거: 커밋 e960089 · 32a0348, 설치 문서 */
  retro: {
    lessonLabel: '선택의 대가',
    linesLabel: '그래서 보완한 것',
    lines: [
      '권장 여유 공간을 **35GB로 안내**하고, 설치 마법사와 첫 실행 때 디스크를 미리 검사하게 했습니다.',
      '기본 제거 과정으로는 14GB 모델 캐시가 남아, **언인스톨 때 데이터도 지울지 묻는 단계**를 추가했습니다.',
    ],
    lesson: '권한 없이 모델을 받으려고 symlink를 파일 복사로 바꾸면서, 모델이 차지하는 디스크가 약 2배(14GB → 28GB)로 늘었습니다.',
  } as Retro,
  award: {
    src: 'images/award.jpg',
    alt: 'SSAFY 전시발표회 수상 단체사진',
    caption: 'SSAFY 본선 자율 프로젝트 1위 (11팀) · 전국 전시발표회 3위 (117팀)',
  },
}
