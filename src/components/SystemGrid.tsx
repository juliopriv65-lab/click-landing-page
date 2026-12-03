import { useLayoutEffect, useRef } from 'react'
import { fronts } from '../content'

export function SystemGrid() {
  const grid = useRef<HTMLOListElement>(null)

  useLayoutEffect(() => {
    const cards = [...grid.current!.querySelectorAll<HTMLElement>('.front-card')]
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    let raf = 0

    const update = () => {
      raf = 0
      const tops = cards.map((card) => card.getBoundingClientRect().top)
      cards.forEach((card, index) => {
        const progress = Math.max(0, Math.min(1, (innerHeight - tops[index]) / (innerHeight * 0.5)))
        card.style.setProperty('--p', progress.toFixed(3))
      })
    }
    const schedule = () => {
      if (motion.matches && !raf) raf = requestAnimationFrame(update)
    }
    schedule()
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    motion.addEventListener('change', schedule)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
      motion.removeEventListener('change', schedule)
    }
  }, [])

  return <section className="system" id="sistema" aria-labelledby="sistema-title">
    <div className="shell">
      <header className="system-head">
        <h2 className="section-title" id="sistema-title"><span className="title-line">Seu crescimento precisa de um</span> <span className="title-line">sistema, <span className="accent">não de ações soltas.</span></span></h2>
        <p className="section-intro">Cada haste do nosso símbolo é uma frente do trabalho. Juntas, elas fazem a venda crescer sem depender só de indicação.</p>
      </header>
      <ol className="front-grid" ref={grid}>
        {fronts.map((front) => <li className="glass front-card" key={front.name}>
          <div className="front-copy">
            <p className="front-label">{front.number} · {front.name}</p>
            <h3>{front.title}</h3>
            <p>{front.text}</p>
            <ul>{front.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </li>)}
      </ol>
    </div>
  </section>
}
