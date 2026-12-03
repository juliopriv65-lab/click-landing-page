import { useEffect } from 'react'
import { ctaLabel, instagramUrl } from './content'
import { Bottlenecks } from './components/Bottlenecks'
import { ButtonArrow } from './components/ButtonArrow'
import { Faq } from './components/Faq'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { LeadForm } from './components/LeadForm'
import { Method } from './components/Method'
import { Profile } from './components/Profile'
import { Ribbons } from './components/Ribbons'
import { SystemGrid } from './components/SystemGrid'
import { setupMarkerReveal } from './markerReveal'

export default function App() {
  useEffect(setupMarkerReveal, [])
  return <>
    <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo" tabIndex={-1}>
      <Hero />
      <Bottlenecks />
      <SystemGrid />
      {/* Método e Sobre dividem a mesma folha clara (provisório, até definirmos o fundo do Sobre) */}
      <div className="paper-sheet">
        <Method />
        <Profile />
      </div>
      <Ribbons />
      <Faq />
      <LeadForm />
    </main>
    <footer className="footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <img src="/media/logo-click-claro.png" width="640" height="74" alt="Click Expansão Digital" loading="lazy" />
          <p>Assessoria de marketing e vendas com método.</p>
        </div>
        <nav aria-label="Rodapé">
          <a href="#sistema">Sistema</a>
          <a href="#metodo">Método</a>
          <a href="#sobre">Sobre</a>
          <a href="#diagnostico">Diagnóstico gratuito</a>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
        </nav>
        <p className="footer-legal">© {new Date().getFullYear()} Click Expansão Digital. Todos os direitos reservados.</p>
      </div>
    </footer>
  </>
}
