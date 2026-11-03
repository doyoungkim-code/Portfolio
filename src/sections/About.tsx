import { Cover } from '../components/Cover'
import { DisplayTitle } from '../components/DisplayTitle'
import { Reveal } from '../components/Reveal'
import { heroStrengths, profile } from '../data/profile'
import { asset } from '../lib/asset'

export function About() {
  return (
    <Cover id="cv-about" nav="about" page="01" num="01" bg={{ src: 'images/hero-bg.jpg' }} next="cv-journey">
      <Reveal className="pf-overline">BACKEND DEVELOPER &middot; PORTFOLIO 2026</Reveal>
      <DisplayTitle as="h1" text={profile.nameEn} />
      <Reveal className="pf-cover__sub" delay={0.1}>
        <p>
          Java 백엔드로 만든 것을 실제 사용자의 환경까지 가져가고,
          <br className="pf-br" />
          데이터가 바뀔 때 깨지지 않게 먼저 확인하는 개발자 {profile.nameKr}입니다.
        </p>
      </Reveal>
      <Reveal delay={0.2}>
        <ol className="pf-strengths">
          {heroStrengths.map((s, i) => (
            <li key={s.title}>
              <i aria-hidden>{String(i + 1).padStart(2, '0')}</i>
              <b>{s.title}</b>
              <span>{s.proof}</span>
            </li>
          ))}
        </ol>
      </Reveal>
      <Reveal delay={0.32}>
        <div className="pf-coverlinks pf-coverlinks--hero">
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">GITHUB &#8599;</a>
          <a href={`mailto:${profile.email}`}>EMAIL</a>
          <a href={profile.blogUrl} target="_blank" rel="noopener noreferrer">BLOG &#8599;</a>
          {profile.resumeUrl && (
            <a href={asset(profile.resumeUrl)} target="_blank" rel="noopener noreferrer">이력서 PDF &#8599;</a>
          )}
        </div>
      </Reveal>
    </Cover>
  )
}
