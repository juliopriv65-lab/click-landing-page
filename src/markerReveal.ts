// Destaque dos títulos nos blocos claros: quando o título entra na tela, um cursor "seleciona" a frase
// em destaque e o marca-texto ciano cresce atrás dela, linha por linha. Tempos e curvas seguem os
// tokens de movimento do transitions.dev (entrada --duration-very-slow / --ease-smooth-out, saída
// --duration-medium, arraste em ease-in-out, em ritmo lento de leitura). Sem JS ou com movimento reduzido, o marca-texto do CSS
// já aparece pronto. Ao terminar, as peças animadas saem e o CSS volta a desenhar o destaque, o que
// mantém o resultado certo se a quebra de linha mudar depois (resize).

const ENTER = 500 // --duration-very-slow
const LEAVE = 350 // --duration-medium
const JUMP = 400 // --duration-slow
const SMOOTH_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)' // --ease-smooth-out
const SPEED = 0.3 // px por ms ao arrastar
const MIN_LINE = 900
const PLAYBACK_RATE = 1.25
const BAND_TOP = 0.58 // mesmas proporções do degradê do CSS (.accent)
const BAND_BOTTOM = 0.92

const cursorSvg = '<svg viewBox="0 0 20 24" width="20" height="24" aria-hidden="true"><path d="M2 1.5v17.2l4.6-4.3 3.1 7.1 3.1-1.4-3.1-6.9h6.4z" fill="#fff" stroke="#0b1a33" stroke-width="1.6" stroke-linejoin="round"/></svg>'

function play(mark: HTMLElement) {
  const title = mark.closest<HTMLElement>('h2')
  if (!title) return
  const base = title.getBoundingClientRect()
  const lines = [...mark.getClientRects()].filter((rect) => rect.width > 2)
  if (!lines.length) return

  const layer = document.createElement('span')
  layer.className = 'mark-layer'
  layer.setAttribute('aria-hidden', 'true')
  const cursor = document.createElement('span')
  cursor.className = 'mark-cursor'
  cursor.innerHTML = cursorSvg

  const bands = lines.map((rect) => {
    const band = document.createElement('span')
    band.className = 'mark-band'
    band.style.left = rect.left - base.left + 'px'
    band.style.top = rect.top - base.top + rect.height * BAND_TOP + 'px'
    band.style.width = rect.width + 'px'
    band.style.height = rect.height * (BAND_BOTTOM - BAND_TOP) + 'px'
    layer.append(band)
    return band
  })
  layer.append(cursor)
  title.append(layer)
  mark.classList.add('is-marking')

  // posição da ponta do cursor: na linha do marca-texto, um pouco abaixo do meio dela
  const at = (rect: DOMRect, x: number) => {
    const y = rect.top - base.top + rect.height * (BAND_TOP + BAND_BOTTOM) / 2 - 4
    return `translate(${x - base.left}px, ${y}px)`
  }

  let time = 0
  const first = lines[0]
  cursor.animate([
    { opacity: 0, transform: at(first, first.left - 18) + ' translateY(10px)' },
    { opacity: 1, transform: at(first, first.left) },
  ], { duration: ENTER, easing: SMOOTH_OUT, fill: 'both' })
  time += ENTER + 200

  lines.forEach((rect, index) => {
    const duration = Math.max(MIN_LINE, rect.width / SPEED)
    if (index > 0) {
      // pula para o começo da próxima linha, como quem continua a seleção
      cursor.animate([{ transform: at(lines[index - 1], lines[index - 1].right) }, { transform: at(rect, rect.left) }],
        { duration: JUMP, delay: time, easing: SMOOTH_OUT, fill: 'forwards' })
      time += JUMP
    }
    bands[index].animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration, delay: time, easing: 'ease-in-out', fill: 'both' })
    cursor.animate([{ transform: at(rect, rect.left) }, { transform: at(rect, rect.right) }], { duration, delay: time, easing: 'ease-in-out', fill: 'forwards' })
    time += duration
  })

  const last = lines[lines.length - 1]
  const out = cursor.animate([
    { opacity: 1, transform: at(last, last.right) },
    { opacity: 0, transform: at(last, last.right + 10) + ' translateY(6px)' },
  ], { duration: LEAVE, delay: time + 500, easing: 'ease-out', fill: 'forwards' })
  for (const animation of layer.getAnimations({ subtree: true })) {
    animation.playbackRate = PLAYBACK_RATE
  }
  out.finished.then(() => {
    mark.classList.remove('is-marking')
    layer.remove()
  }).catch(() => {})
}

export function setupMarkerReveal(): () => void {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !('IntersectionObserver' in window)) return () => {}
  const marks = [...document.querySelectorAll<HTMLElement>('.bottleneck-panel h2 .accent, .paper-sheet h2 .accent')]
  marks.forEach((mark) => mark.classList.add('is-waiting'))
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const mark = entry.target as HTMLElement
      observer.unobserve(mark)
      mark.classList.remove('is-waiting')
      play(mark)
    }
  }, { rootMargin: '0px 0px -30% 0px', threshold: 1 })
  marks.forEach((mark) => observer.observe(mark))
  return () => {
    observer.disconnect()
    marks.forEach((mark) => mark.classList.remove('is-waiting', 'is-marking'))
    document.querySelectorAll('.mark-layer').forEach((layer) => layer.remove())
  }
}
