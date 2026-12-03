import { useEffect, useRef } from 'react'

const MAX = 10 // inclinação máxima, em graus, com o mouse na borda da tela

// Foto do Sobre em duas camadas: a paisagem atrás (recortada pela moldura) e o recorte do Willian na
// frente, com o braço direito saindo da moldura. O card inclina em 3D ("Card hover tilt" do
// transitions.dev) seguindo o mouse na tela inteira, e as camadas andam em sentidos opostos, o que dá
// profundidade. Só acompanha enquanto a foto está perto da tela e só reage a mouse; com movimento
// reduzido, fica parado.
export function FounderPhoto() {
  const wrap = useRef<HTMLElement>(null)

  useEffect(() => {
    const tilt = wrap.current!
    const card = tilt.querySelector<HTMLElement>('.t-tilt-card')!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let raf = 0
    let last: PointerEvent | null = null

    const reset = () => {
      tilt.classList.remove('is-hover')
      card.classList.remove('is-tilting')
      for (const name of ['--tilt-rx', '--tilt-ry']) card.style.setProperty(name, '0deg')
      for (const name of ['--depth-x', '--depth-y']) card.style.setProperty(name, '0')
    }
    const apply = () => {
      raf = 0
      if (!last) return
      // posição do mouse na tela inteira, de -0,5 a 0,5 a partir do centro
      const px = Math.min(1, Math.max(0, last.clientX / innerWidth)) - 0.5
      const py = Math.min(1, Math.max(0, last.clientY / innerHeight)) - 0.5
      const box = card.getBoundingClientRect()
      tilt.classList.add('is-hover')
      card.classList.add('is-tilting')
      card.style.setProperty('--tilt-ry', (px * MAX).toFixed(2) + 'deg')
      card.style.setProperty('--tilt-rx', (-py * MAX).toFixed(2) + 'deg')
      card.style.setProperty('--tilt-gx', ((last.clientX - box.left) / box.width * 100).toFixed(1) + '%')
      card.style.setProperty('--tilt-gy', ((last.clientY - box.top) / box.height * 100).toFixed(1) + '%')
      card.style.setProperty('--depth-x', px.toFixed(3))
      card.style.setProperty('--depth-y', py.toFixed(3))
    }
    const track = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reduce.matches || !visible) return
      last = event
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const leaveWindow = (event: PointerEvent) => { if (!event.relatedTarget) reset() }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible) reset()
    }, { rootMargin: '120px 0px' })

    observer.observe(tilt)
    addEventListener('pointermove', track, { passive: true })
    document.addEventListener('pointerout', leaveWindow)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      removeEventListener('pointermove', track)
      document.removeEventListener('pointerout', leaveWindow)
    }
  }, [])

  return <figure className="founder t-tilt" ref={wrap}>
    <div className="t-tilt-card founder-card">
      <div className="founder-frame">
        <img className="founder-bg" src="/media/sobre-cenario-640.webp" srcSet="/media/sobre-cenario-640.webp 640w, /media/sobre-cenario-934.webp 934w" sizes="(min-width: 1024px) 460px, (min-width: 640px) 420px, 92vw" width="640" height="799" alt="" loading="lazy" />
        <div className="t-tilt-glare" aria-hidden="true" />
      </div>
      {/* camada fixa na posição da moldura: recorta em cima, embaixo e à esquerda; só a direita fica livre */}
      <div className="founder-pop">
        <img className="founder-fg" src="/media/sobre-willian-640.webp" srcSet="/media/sobre-willian-640.webp 640w, /media/sobre-willian-934.webp 934w" sizes="(min-width: 1024px) 460px, (min-width: 640px) 420px, 92vw" width="640" height="799" alt="Willian Souza, fundador da Click, sorrindo de jaqueta preta com montanhas ao fundo" loading="lazy" />
      </div>
    </div>
  </figure>
}
