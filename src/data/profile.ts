export const profile = {
  nameKr: '김도영',
  nameEn: 'KIM DOYOUNG',
  role: 'Backend Developer',
  slogan: 'From Java Backend to Real Users',
  /** 첫 화면 이름 아래 한 줄 소개 */
  tagline: '함께 일하기 전에 약속부터 맞추는 개발자',
  email: 'ehehkwat1@naver.com',
  github: 'doyoungkim-code',
  githubUrl: 'https://github.com/doyoungkim-code',
  blog: 'dyomyo.tistory.com',
  blogUrl: 'https://dyomyo.tistory.com/',
  /** 이력서 PDF — public/resume.pdf 를 넣고 'resume.pdf' 로 설정하면 히어로에 링크가 생긴다 */
  resumeUrl: '' as string,
}

export interface Vital {
  /** 숫자면 카운트업, 문자열이면 그대로 표시 */
  value: number | string
  prefix?: string
  suffix?: string
  label: string
}

export interface Strength {
  title: string
  proof: string
}

/** 첫 화면 강점 — 근거가 이 사이트의 프로젝트 페이지에 있는 것만
 *  (현재 첫 화면에서 비워둠 — 문구 확정 후 About에 다시 연결) */
export const heroStrengths: Strength[] = [
  { title: '실제 사용자의 환경까지 가져갑니다', proof: '스토어 2곳 출시 · 150명 이상 사용 · 권한 없는 강의실 PC 설치' },
  { title: '데이터를 바꾸기 전에 쓰는 곳부터 봅니다', proof: '회원탈퇴 재설계 · 출시 후 탈퇴 오류 없음' },
  { title: '말이 아니라 실행 결과로 정합니다', proof: '노트북 실행으로 온디바이스 결정 · 전국 3위 (117팀)' },
]
