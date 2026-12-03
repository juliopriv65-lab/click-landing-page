import { Check, X } from 'lucide-react'
import { fitCriteria, fitNotYet } from '../content'

// Critérios de perfil: quem a assessoria atende e quando ainda não é o momento.
export function FitCriteria({ className = '' }: { className?: string }) {
  return <div className={'fit-lists ' + className}>
    <div className="fit-card fit-card-yes">
      <h3>É para você se</h3>
      <ul className="fit-list">{fitCriteria.map((item) => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}</ul>
    </div>
    <div className="fit-card">
      <h3>Ainda não é o momento se</h3>
      <ul className="fit-list fit-list-no">{fitNotYet.map((item) => <li key={item}><X size={18} aria-hidden="true" />{item}</li>)}</ul>
    </div>
  </div>
}
