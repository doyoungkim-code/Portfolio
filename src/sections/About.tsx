import { FaArrowUpRightFromSquare, FaGithub, FaPenNib } from 'react-icons/fa6'
import { Cover } from '../components/Cover'
import { DisplayTitle } from '../components/DisplayTitle'
import { Reveal } from '../components/Reveal'
import { profile } from '../data/profile'
import { asset } from '../lib/asset'

const heroLinks = [
  { label: 'GITHUB', icon: <FaGithub />, href: profile.githubUrl, text: `github.com/${profile.github}` },
  { label: 'BLOG', icon: <FaPenNib />, href: profile.blogUrl, text: profile.blog },
]

export function About() {
  return (
    <Cover id="cv-about" nav="about" page="01" num="01" bg={{ src: 'images/hero-bg.jpg' }} next="cv-journey">
      <Reveal className="pf-overline">BACKEND DEVELOPER &middot; PORTFOLIO 2026</Reveal>
      <DisplayTitle as="h1" text={profile.nameEn} />
      <Reveal className="pf-hero__kr" delay={0.08}>
        <p lang="ko">{profile.nameKr}</p>
      </Reveal>
      <Reveal className="pf-hero__tagline" delay={0.14}>
        <p>{profile.tagline}</p>
      </Reveal>
      <Reveal delay={0.22}>
        <nav className="pf-herolinks" aria-label="외부 링크">
          {heroLinks.map((l) => (
            <a key={l.label} className="pf-herolinks__item" href={l.href} target="_blank" rel="noopener noreferrer">
              <span className="pf-herolinks__icon" aria-hidden>{l.icon}</span>
              <span className="pf-herolinks__txt">
                <b>{l.label}</b>
                <span>{l.text}</span>
              </span>
              <FaArrowUpRightFromSquare className="pf-herolinks__go" aria-hidden />
            </a>
          ))}
          {profile.resumeUrl && (
            <a className="pf-herolinks__item" href={asset(profile.resumeUrl)} target="_blank" rel="noopener noreferrer">
              <span className="pf-herolinks__txt">
                <b>RESUME</b>
                <span>이력서 PDF</span>
              </span>
              <FaArrowUpRightFromSquare className="pf-herolinks__go" aria-hidden />
            </a>
          )}
        </nav>
      </Reveal>
    </Cover>
  )
}
