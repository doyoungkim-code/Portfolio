import { FaGlobe, FaKeyboard, FaMobileAlt, FaTrophy } from 'react-icons/fa'
import { SiAndroid, SiApple, SiFirebase, SiMattermost } from 'react-icons/si'
import { Diagram, Seq } from './primitives'
import { IsoScene } from './iso'

/** 시스템 아키텍처 (아이소메트릭) — EC2 한 장 위의 컨테이너 4개, 클라이언트 3종, 외부 연동 3개. 검증된 사실만 표기 */
export function SsabreeArch() {
  const S = { w: 56, d: 40, h: 28 }
  const C = { w: 56, d: 40, h: 20 }
  return (
    <Diagram w={760} h={526} fit>
      <IsoScene
        origin={[380, 140]}
        plates={[{ x: 0, y: 0, w: 320, d: 320, label: 'AWS EC2 · DOCKER COMPOSE — 팀원 구축 · 운영' }]}
        paths={[
          /* 클라이언트 3종 → 한 갈래로 모여 Nginx (HTTPS · WSS) */
          { pts: [[-94, 40], [-40, 40], [-40, 60], [40, 60]], from: 'android', to: 'nginx', flow: true },
          { pts: [[-94, 140], [-40, 140], [-40, 60]], from: 'ios', to: 'nginx', label: 'REST · WebSocket', seg: 1, labelDx: -56, labelDy: 4, noArrow: true },
          { pts: [[-94, 240], [-40, 240], [-40, 60]], from: 'web', to: 'nginx', noArrow: true },
          /* 내부 */
          { pts: [[68, 80], [68, 162], [130, 162]], from: 'nginx', to: 'spring', label: 'proxy_pass', seg: 0, labelDx: -40, labelDy: 4 },
          { pts: [[175, 194], [175, 260], [116, 260]], from: 'spring', to: 'postgres', label: 'JPA', seg: 1, labelDy: 16 },
          { pts: [[220, 162], [268, 162], [268, 100]], from: 'spring', to: 'redis', label: 'Spring Data Redis', seg: 0, labelDx: 40, labelDy: 18 },
          /* 외부 연동 — Spring 뒤쪽에서 나가 오른쪽 상단 카드로 */
          { pts: [[150, 130], [150, -40], [48, -40], [48, -110]], from: 'spring', to: 'mattermost', label: '인증 코드', seg: 1, labelDx: -30, labelDy: 40, dashed: true },
          { pts: [[175, 130], [175, -60], [148, -60], [148, -110]], from: 'spring', to: 'fcm', label: 'FCM 푸시', seg: 0, labelDx: 44, labelDy: -6, acc: true, flow: true },
          { pts: [[200, 130], [200, -80], [248, -80], [248, -110]], from: 'spring', to: 'solvedac', dashed: true },
        ]}
        boxes={[
          /* 클라이언트 (팀원) — 바닥판 왼쪽 위 대각선 */
          { id: 'android', detail: '팀원 담당 — Android · iOS · Web 세 클라이언트가 같은 REST · STOMP API를 사용합니다.', x: -150, y: 20, ...C, title: 'Android 앱', sub: '팀원 담당', icon: SiAndroid, iconColor: '#3DDC84', muted: true, label: 'above' },
          { id: 'ios', detail: '팀원 담당 — 원스토어 · 앱스토어 출시 후 150명 이상이 사용했습니다.', x: -150, y: 120, ...C, title: 'iOS 앱', sub: '팀원 담당', icon: SiApple, iconColor: '#E8EAF0', muted: true, label: 'above' },
          { id: 'web', detail: '팀원 담당 — 웹 클라이언트입니다.', x: -150, y: 220, ...C, title: 'Web', sub: '팀원 담당', icon: FaGlobe, iconColor: '#C9CFE0', muted: true, label: 'above' },
          /* EC2 위 컨테이너 (Nginx는 팀원, 나머지는 본인) */
          { id: 'nginx', detail: '팀원 담당 — 리버스 프록시와 WebSocket 프록시입니다.', x: 40, y: 40, ...S, title: 'Nginx', sub: '리버스 프록시 · WebSocket 프록시', icon: 'nginx', muted: true, label: 'above' },
          { id: 'spring', detail: '본인 — 인증(JWT Access 30분 + Refresh 1년 · Spring Security 필터 체인), 게시판, STOMP 채팅(SockJS 폴백), 팀 매칭, FCM 등 20개 이상의 도메인 모듈을 구현했습니다.', x: 130, y: 130, w: 90, d: 64, h: 36, title: 'Spring Boot API', sub: 'Security(JWT) · JPA · STOMP · FCM', icon: 'spring', mine: true, label: 'below' },
          { id: 'postgres', detail: '본인(공동 설계) — ERD를 1~3차까지 반복해 15개 이상의 엔티티 · 44 Repository를 설계했습니다. 댓글 Soft Delete(트리 보존)와 커서 기반 페이지네이션을 적용했습니다.', x: 60, y: 240, ...S, title: 'PostgreSQL', sub: '15+ 엔티티 · Soft Delete', icon: 'postgres', mine: true, label: 'left' },
          { id: 'redis', detail: '본인 — 회원가입 인증 코드(3분) · 인증 완료 표시(30분)를 TTL로 저장해 만료 처리를 Redis에 맡겼습니다. Jackson 3 전환 때 생긴 직렬화 장애는 팀원과 함께 해결했습니다(GenericJacksonJsonRedisSerializer, 저는 에러 로그로 원인 추적).', x: 240, y: 60, ...S, title: 'Redis', sub: '인증 코드 TTL', icon: 'redis', mine: true, label: 'right' },
          /* 외부 연동 (본인) — 바닥판 오른쪽 위 대각선 */
          { id: 'mattermost', detail: '본인 — 가입할 때 Mattermost 메신저로 인증 코드를 보내 입력받아, SSAFY 교육생만 가입하도록 했습니다(폐쇄형 커뮤니티의 자격 보증).', x: 20, y: -150, ...C, title: 'Mattermost', sub: 'SSAFY 본인 인증', icon: SiMattermost, iconColor: '#4A8CFF', mine: true, label: 'above' },
          { id: 'fcm', detail: '본인 — Firebase Admin SDK로 댓글 · 수락 등 이벤트별 푸시를 보냅니다. @Async로 분리해 API 응답이 푸시 전송을 기다리지 않게 했습니다.', x: 120, y: -150, ...C, title: 'Firebase FCM', sub: '푸시 알림', icon: SiFirebase, iconColor: '#FFCA28', mine: true, label: 'above' },
          { id: 'solvedac', detail: '본인 — 포트폴리오 CRUD와 solved.ac 연동을 구현했습니다.', x: 220, y: -150, ...C, title: 'solved.ac', sub: '포트폴리오 연동', icon: FaTrophy, iconColor: '#FFB020', mine: true, label: 'above' },
        ]}
        captionAt={[-360, 372]}
      />
    </Diagram>
  )
}

/**
 * 데이터 플로우 (아이소메트릭) — 회원가입 본인 인증. 한 바닥판 위 두 줄:
 * ① 인증 코드 발송(AUTH: TTL 3분) / ② 코드 확인 → 가입(VERIFIED: TTL 30분)
 * 근거: MattermostAuthService.sendAuthMessage · verifyCode, MemberService.signUp (SSABREE_TIME @67bdd1e)
 */
export function SsabreeFlow() {
  const S = { w: 56, d: 40, h: 26 }
  /* 두 줄이 y축(왼쪽 아래 방향)으로 흐른다 — 상자 라벨은 왼쪽(빈 공간), 경로 라벨은 오른쪽 */
  const row = (x: number, i: number) => ({ x, y: 20 + i * 130, ...S })
  return (
    <Diagram w={880} h={480} fit>
      <IsoScene
        origin={[520, 30]}
        plates={[{ x: 0, y: 0, w: 360, d: 470, label: '' }]}
        paths={[
          /* 1행: 인증 코드 발송 — 메신저 발송이 성공해야 Redis에 저장 */
          { pts: [[48, 60], [48, 150]], from: 'c1', to: 's1', label: '기수 · 이름 · MM ID', labelDx: 62, labelDy: 2 },
          { pts: [[48, 190], [48, 280]], from: 's1', to: 'm1', label: '웹훅 DM · 6자리 코드', labelDx: 66, labelDy: 2, dashed: true },
          { pts: [[76, 172], [114, 172], [114, 432], [76, 432]], from: 's1', to: 'r1', label: '발송 성공 시 SET · TTL 3분', seg: 1, labelDx: 78, labelDy: 2, acc: true, flow: true },
          /* 2행: 코드 확인 → 가입 */
          { pts: [[328, 60], [328, 150]], from: 'c2', to: 's2', label: '받은 코드 입력', labelDx: 50, labelDy: 2 },
          { pts: [[328, 190], [328, 280]], from: 's2', to: 'r2', label: '일치 시 AUTH 삭제', labelDx: 60, labelDy: 2 },
          { pts: [[328, 320], [328, 410]], from: 'r2', to: 'p2', label: 'VERIFIED 있을 때만 가입', labelDx: 72, labelDy: 2, acc: true, flow: true },
        ]}
        boxes={[
          { id: 'c1', detail: '가입 화면에서 기수 · 이름 · Mattermost ID를 입력하고 인증을 요청합니다.', step: 1, ...row(20, 0), title: '클라이언트', sub: '인증 요청', icon: FaMobileAlt, iconColor: '#C9CFE0', muted: true, label: 'left' },
          { id: 's1', detail: '본인 — 교육생 명단과 기수 · 이름 · Mattermost ID를 대조한 뒤 SecureRandom으로 6자리 코드를 만듭니다.', step: 2, ...row(20, 1), title: 'Spring API', sub: '명단 대조 · 코드 생성', icon: 'spring', mine: true, label: 'left' },
          { id: 'm1', detail: '외부 — 기수별 웹훅으로 본인에게 DM을 보냅니다. 서버는 Mattermost 비밀번호를 받지 않습니다.', step: 3, ...row(20, 2), title: 'Mattermost', sub: '본인에게 DM', icon: SiMattermost, iconColor: '#4A8CFF', muted: true, label: 'left' },
          { id: 'r1', detail: '본인 — AUTH:{MM ID} 키에 코드를 TTL 3분으로 저장합니다. 만료되면 Redis가 알아서 지웁니다.', step: 4, ...row(20, 3), title: 'Redis', sub: 'AUTH · 3분', icon: 'redis', mine: true, label: 'left' },
          { id: 'c2', detail: '메신저로 받은 6자리 코드를 앱에 입력합니다.', step: 1, ...row(300, 0), title: '클라이언트', sub: '코드 입력', icon: FaKeyboard, iconColor: '#C9CFE0', muted: true, label: 'left' },
          { id: 's2', detail: '본인 — Redis의 AUTH 값과 비교합니다. 일치하면 AUTH를 지워 재사용을 막습니다.', step: 2, ...row(300, 1), title: 'Spring API', sub: '코드 확인', icon: 'spring', mine: true, label: 'left' },
          { id: 'r2', detail: '본인 — VERIFIED:{MM ID}를 TTL 30분으로 저장합니다. 가입 · 비밀번호 재설정은 이 키가 있을 때만 진행됩니다.', step: 3, ...row(300, 2), title: 'Redis', sub: 'VERIFIED · 30분', icon: 'redis', mine: true, label: 'left' },
          { id: 'p2', detail: '본인 — signUp이 VERIFIED를 확인한 뒤에만 회원을 저장합니다.', step: 4, ...row(300, 3), title: 'PostgreSQL', sub: '회원 저장', icon: 'postgres', mine: true, label: 'left' },
        ]}
        captionAt={[-500, 434]}
      />
      {/* 행 태그 — 각 줄의 앞쪽(왼쪽 아래) 끝 */}
      <text className="iso-plate__label" x={520 + (48 - 470) * 0.866} y={30 + (48 + 470) * 0.5 + 24} textAnchor="middle">① 인증 코드 발송 · TTL 3분</text>
      <text className="iso-plate__label" x={520 + (328 - 470) * 0.866} y={30 + (328 + 470) * 0.5 + 24} textAnchor="middle">② 코드 확인 → 가입 · TTL 30분</text>
    </Diagram>
  )
}

/**
 * 시퀀스 — 실시간 쪽지. 수신은 STOMP 구독, 전송은 REST.
 * 근거: WebSocketConfig(/ws-stomp · SockJS), ChatController POST /rooms/{roomId}/messages,
 * ChatService.sendMessage → /topic/user/{memberId}/chat/{roomId} (SSABREE_TIME @67bdd1e)
 */
export function SsabreeSeq() {
  return (
    <Seq
      w={760}
      actors={[
        { name: '폰 A', muted: true, icon: FaMobileAlt, iconColor: '#C9CFE0' },
        { name: 'Nginx', muted: true, icon: 'nginx' },
        { name: 'Spring · STOMP', mine: true, icon: 'spring' },
        { name: '폰 B', muted: true, icon: FaMobileAlt, iconColor: '#C9CFE0' },
      ]}
      messages={[
        { from: 0, to: 1, label: 'HTTP Upgrade: websocket (/ws-stomp)' },
        { from: 1, to: 2, label: 'proxy_pass (Upgrade · Connection 헤더 전달)' },
        { from: 0, to: 2, label: 'STOMP CONNECT (헤더에 JWT)' },
        { from: 2, to: 2, label: 'ChannelInterceptor — JWT 검증', self: true, acc: true },
        { from: 3, to: 2, label: 'SUBSCRIBE /topic/user/{B}/chat/7', dashed: true },
        { from: 0, to: 2, label: 'POST /api/chat/rooms/7/messages (REST)' },
        { from: 2, to: 2, label: '방 참여 검증 · 메시지 저장 (PostgreSQL)', self: true },
        { from: 2, to: 3, label: 'MESSAGE /topic/user/{B}/chat/7 → 즉시 표시', acc: true },
      ]}
    />
  )
}
