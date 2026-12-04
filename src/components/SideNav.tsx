import { CHAPTERS, chapterOf } from '../lib/pages'

const ITEMS = [
  { sec: 'about', href: '#cv-about', label: 'ABOUT' },
  { sec: 'journey', href: '#cv-journey', label: 'JOURNEY' },
  { sec: 'skills', href: '#cv-skills', label: 'SKILLS' },
  { sec: 'p1', href: '#cv-p1', label: 'PROJECT 01' },
  { sec: 'p2', href: '#cv-p2', label: 'PROJECT 02' },
  { sec: 'contact', href: '#cv-contact', label: 'CONTACT' },
]

/** 좌측 세로 내비 — 프로젝트 안에서는 그 아래에 지금 보고 있는 장을 표시 */
export function SideNav({ active, id }: { active: string; id: string }) {
  const chapter = chapterOf(id)
  return (
    <nav className="pf-sidenav" aria-label="섹션">
      {ITEMS.map((item) => (
        <div key={item.sec} className="pf-sidenav__item">
          <a href={item.href} className={active === item.sec ? 'on' : undefined}>
            <i />
            {item.label}
          </a>
          {active === item.sec && item.sec.startsWith('p') && (
            <ol className="pf-sidenav__sub" aria-label="현재 장">
              {CHAPTERS.map((c) => (
                <li key={c.key} className={c.key === chapter ? 'on' : undefined}>{c.label}</li>
              ))}
            </ol>
          )}
        </div>
      ))}
    </nav>
  )
}
