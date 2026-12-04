import { Cover } from '../components/Cover'
import { DisplayTitle } from '../components/DisplayTitle'
import { Reveal } from '../components/Reveal'
import { TECH, TechIcon } from '../components/TechIcon'
import { levelMeta, mainSkills, subSkills } from '../data/skills'
import type { SkillArea, SkillLevel } from '../data/skills'

function Level({ level }: { level: SkillLevel }) {
  return <span className={`sk-level sk-level--${level}`}>{levelMeta[level].label}</span>
}

function Icons({ s }: { s: SkillArea }) {
  return (
    <ul className="sk-icons">
      {s.keys.map((k) => (
        <li key={k}><TechIcon k={k} size={20} /><span>{TECH[k].label}</span></li>
      ))}
    </ul>
  )
}

export function Skills() {
  return (
    <Cover id="cv-skills" nav="skills" variant="g2" wide>
      <DisplayTitle text="SKILLS" />

      <Reveal delay={0.12}>
        <ul className="sk-legend" aria-label="활용 수준">
          {(Object.keys(levelMeta) as SkillLevel[]).map((l) => (
            <li key={l}><Level level={l} />{levelMeta[l].desc}</li>
          ))}
        </ul>
      </Reveal>

      <div className="sk-main">
        {mainSkills.map((s, i) => (
          <Reveal key={s.area} className="sk-card" delay={0.18 + i * 0.06}>
            <header>
              <h3>{s.area}</h3>
              <Level level={s.level} />
            </header>
            <Icons s={s} />
            {s.tags && <p className="sk-tags">{s.tags.join(' · ')}</p>}
            <ul className="sk-can">
              {s.can.map((c) => <li key={c}>{c}</li>)}
            </ul>
            {s.proof && (
              <a className="sk-proof" href={s.proof.href}>
                <b>근거</b>{s.proof.text}<i aria-hidden>→</i>
              </a>
            )}
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.36}>
        <div className="sk-sub">
          {subSkills.map((s) => (
            <div className="sk-subcard" key={s.area}>
              <header>
                <h3>{s.area}</h3>
                <Level level={s.level} />
              </header>
              <Icons s={s} />
              <p>{s.can[0]}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Cover>
  )
}
