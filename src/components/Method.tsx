import { steps } from '../content'
import { ButtonArrow } from './ButtonArrow'
import { Hastes } from './Hastes'

// Método em folha clara de ponta a ponta (como "O que acontece em 90 dias?" da Reprise): as três etapas em cards iguais aos de Gargalos, cada uma com o que a empresa recebe.
export function Method() {
  return <section className="section method method-panel" id="metodo" aria-labelledby="metodo-title">
    <Hastes className="panel-hastes method-hastes" />
    <div className="shell">
      <div>
        <header className="method-head">
          <h2 className="section-title" id="metodo-title">Do diagnóstico à <span className="accent">execução acompanhada.</span></h2>
          <p className="section-intro">Um ciclo de 3 meses com a sua equipe. A Click estrutura o comercial; quem atende os clientes continua sendo o seu time.</p>
        </header>
        <ol className="cycle">
          {steps.map((step, index) => <li className="cycle-step" key={step.title} style={{ '--i': index } as React.CSSProperties}>
            <div className="cycle-top">
              <span className="cycle-num">0{index + 1}</span>
              {'tag' in step && <span className="cycle-tag">{step.tag}</span>}
            </div>
            <h3>{step.title}</h3>
            <p className="cycle-text">{step.text}</p>
            <p className="cycle-receives"><strong>Você recebe</strong>{step.receives}</p>
          </li>)}
        </ol>
        <div className="method-cta">
          <a className="button button-primary" href="#diagnostico"><span>Começar pelo diagnóstico gratuito</span><ButtonArrow /></a>
        </div>
      </div>
    </div>
  </section>
}
