import { Hastes } from './Hastes'

// Duas faixas cruzadas na divisa entre a folha clara (Sobre) e as Perguntas, correndo em sentidos opostos.
// Repetem o que a página já diz (as quatro frentes e o formato da oferta), por isso ficam ocultas para leitores de tela.
const fronts = ['Aquisição', 'Conversão', 'Recorrência', 'Gestão']
const offer = ['Diagnóstico gratuito', 'Ciclo de 3 meses', 'Funil no Click Hub', 'Execução com a sua equipe']

function Band({ items, className }: { items: string[], className: string }) {
  // o conteúdo é repetido para preencher telas largas; o trilho anda metade da largura e recomeça sem emenda
  const run = [...items, ...items, ...items]
  return <div className={'ribbon ' + className}>
    <div className="ribbon-track">
      {[0, 1].map((copy) => <div className="ribbon-run" key={copy}>
        {run.map((item, index) => <span className="ribbon-item" key={index}>{item}<Hastes className="ribbon-mark" /></span>)}
      </div>)}
    </div>
  </div>
}

export function Ribbons() {
  return <div className="ribbons" aria-hidden="true">
    <Band items={offer} className="ribbon-dark" />
    <Band items={fronts} className="ribbon-mint" />
  </div>
}
