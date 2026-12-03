import { useEffect, useState } from 'react'
import { ButtonArrow } from './ButtonArrow'

const links = [
  { href: '#sistema', label: 'Sistema' },
  { href: '#metodo', label: 'Método' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#perguntas', label: 'Perguntas' },
]

// Mesmo comportamento da nav da Reprise: pílula flutuante, transparente no topo,
// que ganha fundo de vidro depois de 48px de rolagem. No celular só o logo aparece
// (a barra de CTA fixa da página assume a ação).
export function Header() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 48)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return <header className="topbar" data-scrolled={scrolled}>
    <div className="nav-pill">
      <a href="#inicio" className="brand" aria-label="Click Expansão Digital, início">
        <img src="/media/logo-click-claro.png" width="640" height="74" alt="" />
      </a>
      <nav className="desktop-nav" aria-label="Principal">
        {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <div className="nav-actions">
        <a className="button nav-cta" href="#diagnostico"><span>Diagnóstico gratuito</span><ButtonArrow /></a>
      </div>
    </div>
  </header>
}
