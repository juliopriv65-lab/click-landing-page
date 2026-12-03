import { founderName, founderStory, proof } from '../content'
import { FounderPhoto } from './FounderPhoto'

// Sobre: quem está por trás da Click. A trajetória do Willian vem de founderStory (content.ts).
// Texto provisório só para ver o layout (aparece apenas em desenvolvimento). Trocar por founderStory.
const sampleStory = [
  'Texto provisório. Aqui entra como o Willian começou, o primeiro contato com vendas e o que o levou a olhar para o comercial das empresas, não só para o marketing.',
  'Um segundo parágrafo conta o que ele aprendeu acompanhando empresas de perto e por que decidiu criar a Click para estruturar a venda do começo ao fim.',
]

export function Profile() {
  return <section className="section profile" id="sobre" aria-labelledby="sobre-title">
    <div className="shell profile-grid">
      <FounderPhoto />
      <div className="profile-copy">
        <h2 className="section-title" id="sobre-title">Quem está por trás <span className="accent">da Click.</span></h2>
        {founderStory.length > 0
          ? <div className="founder-story">{founderStory.map((paragraph) => <p key={paragraph}>{paragraph.split(founderName).flatMap((part, i) => i ? [<strong key={i}>{founderName}</strong>, part] : [part])}</p>)}</div>
          : import.meta.env.DEV && <div className="founder-story is-sample">{sampleStory.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>}
        <dl className="founder-stats">
          {proof.map((item) => <div key={item.label}><dt>{item.value}</dt><dd>{item.label}</dd></div>)}
        </dl>
      </div>
    </div>
  </section>
}
