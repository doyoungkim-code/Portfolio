import { lazy, Suspense } from 'react'
import { MotionConfig } from 'framer-motion'
import { Chrome } from './components/Chrome'
import { SideNav } from './components/SideNav'
import { PageCounter } from './components/PageCounter'

/* Three.js는 무거워서 별도 청크로 지연 로딩 */
const ThreeBackground = lazy(() => import('./components/ThreeBackground'))
import { useActiveSection } from './hooks/useActiveSection'
import { useSnapScroll } from './hooks/useSnapScroll'
import { useFixedCanvas } from './hooks/useFixedCanvas'
import { About } from './sections/About'
import { Journey } from './sections/Journey'
import { Skills } from './sections/Skills'
import { Project1, Project2 } from './sections/Projects'
import { Contact } from './sections/Contact'
import { PAGE_TOTAL } from './lib/pages'

/* 모바일·저사양 기기에서는 3D 배경을 아예 올리지 않는다 (CSS 배경만으로 충분) */
const use3d =
  typeof window !== 'undefined' &&
  !window.matchMedia('(max-width: 860px)').matches &&
  (navigator.hardwareConcurrency ?? 8) > 4

export default function App() {
  const { id, nav, tone, page } = useActiveSection()
  useSnapScroll()
  useFixedCanvas()
  const rootClass = ['pf', tone === 'light' && 'pf--onlight', id.startsWith('sl-') && 'pf--onslide']
    .filter(Boolean)
    .join(' ')

  return (
    <MotionConfig reducedMotion="user">
      <div className={rootClass}>
        {use3d && (
          <Suspense fallback={null}>
            <ThreeBackground dimmed={tone === 'light'} />
          </Suspense>
        )}
        <Chrome />
        <SideNav active={nav} id={id} />
        <main>
          <About />
          <Journey />
          <Skills />
          <Project1 />
          <Project2 />
          <Contact />
        </main>
        <PageCounter page={page} total={PAGE_TOTAL} />
      </div>
    </MotionConfig>
  )
}
