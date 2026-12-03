import { useRef } from 'react'
import type { PointerEvent } from 'react'
import { ctaLabel } from '../content'
import { ButtonArrow } from './ButtonArrow'
import { Hastes } from './Hastes'

const canMove = () => window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches

export function Hero() {
  const art = useRef<HTMLDivElement>(null)

  // Paralaxe pelo ponteiro: as hastes se movem mais que a foto; o texto fica parado.
  const move = (event: PointerEvent<HTMLElement>) => {
    if (!art.current || !canMove()) return
    const box = event.currentTarget.getBoundingClientRect()
    art.current.style.setProperty('--mx', ((event.clientX - box.left) / box.width - 0.5).toFixed(3))
    art.current.style.setProperty('--my', ((event.clientY - box.top) / box.height - 0.5).toFixed(3))
  }
  const reset = () => { art.current?.style.setProperty('--mx', '0'); art.current?.style.setProperty('--my', '0') }

  return <section className="hero" id="inicio" aria-labelledby="hero-title" onPointerMove={move} onPointerLeave={reset}>
    <div className="glow glow-hero" aria-hidden="true" />
    <div className="shell hero-grid">
      <div className="hero-copy">
        <h1 id="hero-title">
          Seu próximo nível de faturamento exige mais do que <span className="hero-accent">tráfego pago</span>.
        </h1>
        <p className="hero-lead">Identificamos onde sua empresa perde vendas e estruturamos toda a jornada comercial, da atração de novos clientes à recompra.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#diagnostico"><span>{ctaLabel}</span><ButtonArrow /></a>
        </div>
      </div>
      <div className="hero-art" ref={art}>
        <Hastes className="hero-hastes hero-hastes-outline" />
        <Hastes className="hero-hastes hero-slab" gradientId="haste-menta" />
        <div className="hero-person"><img src="/media/willian-hero-840.webp" srcSet="/media/willian-hero-600.webp 600w, /media/willian-hero-840.webp 840w, /media/willian-hero-1086.webp 1086w" sizes="(min-width: 1024px) 690px, 92vw" width="1086" height="1187" alt="Willian Souza, fundador da Click, de blazer azul-marinho e camiseta branca, com as mãos nos bolsos" fetchPriority="high" /></div>
        <ul className="hero-notes" aria-label="Exemplos de avisos do CRM montado pela Click">
          <li className="glass float-card note-1"><Hastes className="float-hastes" /><p><strong>Novo lead pelo Instagram</strong><span>Atribuído ao comercial · agora</span></p></li>
          <li className="glass float-card note-2"><Hastes className="float-hastes" /><p><strong>Follow-up feito</strong><span>Proposta respondida · 2 min</span></p></li>
        </ul>
        <div className="glass float-card float-name">
          <span className="float-dot" aria-hidden="true" />
          <p><strong>Willian Souza</strong><span>Fundador da Click</span></p>
        </div>
      </div>
    </div>
  </section>
}
