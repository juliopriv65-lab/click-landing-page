import { bottlenecks } from '../content'
import { Hastes } from './Hastes'

function OriginMock() {
  const rows = [
    { label: 'Indicação', value: 9, width: 100 },
    { label: 'Anúncios', value: 0, width: 0 },
    { label: 'Prospecção', value: 0, width: 0 },
    { label: 'Site', value: 0, width: 0 },
  ]
  return <div className="mock" role="img" aria-label="Gráfico de origem dos clientes no mês: nove vieram de indicação e nenhum de anúncios, prospecção ou site">
    <p className="mock-title">Origem dos clientes no mês</p>
    <ul className="bars" aria-hidden="true">
      {rows.map((row) => <li key={row.label}><span>{row.label}</span><i style={{ '--w': row.width + '%' } as React.CSSProperties} /><b>{row.value}</b></li>)}
    </ul>
  </div>
}

function ChatMock() {
  return <div className="mock chat" role="img" aria-label="Conversa de WhatsApp: um cliente pede orçamento na terça, cobra resposta na quinta e segue sem retorno">
    <div aria-hidden="true">
      <p className="chat-day">Terça, 10:14</p>
      <p className="bubble">Bom dia! Conseguem me mandar um orçamento para 40 unidades até sexta?</p>
      <p className="chat-day">Quinta, 16:02</p>
      <p className="bubble">Oi, conseguiram ver meu pedido?</p>
      <p className="chat-alert">Sem resposta há 2 dias</p>
    </div>
  </div>
}

function BaseMock() {
  const clients = [['Cliente 0142', '214 dias'], ['Cliente 0087', '163 dias'], ['Cliente 0311', '128 dias']]
  return <div className="mock" role="img" aria-label="Lista de clientes sem compra há mais de 120 dias e sem contato da empresa">
    <p className="mock-title">Clientes sem compra</p>
    <ul className="base-list" aria-hidden="true">
      {clients.map(([name, days]) => <li key={name}><span>{name}</span><span>há {days}</span><em>Sem contato</em></li>)}
    </ul>
  </div>
}

const mocks = { origin: OriginMock, chat: ChatMock, base: BaseMock }

export function Bottlenecks() {
  return <section className="section bottlenecks" id="gargalos" aria-labelledby="gargalos-title">
    <div className="shell">
      <div className="bottleneck-panel">
      <Hastes className="panel-hastes" />
      <h2 className="section-title" id="gargalos-title">Vender mais não começa com <span className="accent">postar mais.</span></h2>
      <p className="section-intro">Em empresas que já faturam bem, o gargalo costuma estar depois do anúncio: no atendimento, na proposta e na base de clientes.</p>
      <div className="bottleneck-grid">
        {bottlenecks.map(({ kind, title, text }) => {
          const Mock = mocks[kind]
          return <article className="bottleneck-card" key={title}>
            <Mock />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        })}
      </div>
      </div>
    </div>
  </section>
}
