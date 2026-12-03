import { useState } from 'react'
import { faq } from '../content'

export function Faq() {
  const [open, setOpen] = useState<string | null>(faq[0].question)
  return <section className="section faq" id="perguntas" aria-labelledby="perguntas-title">
    <div className="shell faq-grid">
      <div>
        <h2 className="section-title" id="perguntas-title">O que perguntam <span className="accent">antes do diagnóstico.</span></h2>
      </div>
      <div className="faq-list">
        {faq.map(({ question, answer }, index) => {
          const expanded = open === question
          return <div className="faq-item t-acc" key={question} data-open={expanded}>
            <h3>
              <button type="button" aria-expanded={expanded} aria-controls={'resposta-' + index} id={'pergunta-' + index} onClick={() => setOpen(expanded ? null : question)}>
                {question}<span className="faq-sign t-acc-chevron" aria-hidden="true" />
              </button>
            </h3>
            {/* a resposta fica no DOM para a altura animar; fechada, sai do foco e do leitor de tela (inert) */}
            <div className="t-acc-panel" id={'resposta-' + index} role="region" aria-labelledby={'pergunta-' + index} inert={!expanded}>
              <div className="t-acc-panel-inner"><p className="faq-answer">{answer}</p></div>
            </div>
          </div>
        })}
      </div>
    </div>
  </section>
}
