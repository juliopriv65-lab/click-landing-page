export const instagramUrl = 'https://www.instagram.com/clickexpansaodigital/'
export const ctaLabel = 'Solicitar diagnóstico gratuito'

export const proof = [
  { value: '100+', label: 'empresas atendidas' },
  { value: '7+ anos', label: 'de assessoria' },
] as const

export const bottlenecks = [
  { kind: 'origin', title: 'Clientes novos só por indicação', text: 'Sem um processo de geração de oportunidades, o mês depende de quem lembrou de você.' },
  { kind: 'chat', title: 'Contatos sem retorno', text: 'Sem funil, dono e rotina de follow-up, um bom contato esfria antes de virar contrato.' },
  { kind: 'base', title: 'Base de clientes parada', text: 'Quem já comprou e não voltou é a venda mais barata que sua empresa ainda não fez.' },
] as const

export const fronts = [
  { number: '01', name: 'Aquisição', title: 'Novos clientes com constância', text: 'Definimos quem vale a pena atrair e por quais canais, para o mês não depender só de indicação.', items: ['ICP e oferta', 'Funis online', 'Prospecção ativa', 'Programa de indicação'] },
  { number: '02', name: 'Conversão', title: 'Mais contatos virando contrato', text: 'Cada oportunidade ganha dono, prazo e próximo passo dentro do CRM.', items: ['Funil no Click Hub', 'Scripts de atendimento', 'Rotina de follow-up'] },
  { number: '03', name: 'Recorrência', title: 'A base volta a comprar', text: 'Clientes antigos e inativos entram em ações de reativação e pós-venda.', items: ['Segmentação da base', 'Campanhas de retorno', 'Pós-venda'] },
  { number: '04', name: 'Gestão', title: 'Números para decidir', text: 'Indicadores por etapa do funil, revisados com você ao longo do ciclo.', items: ['Painel de indicadores', 'Metas por etapa', 'Revisão ao fim do ciclo'] },
] as const

export const steps = [
  { title: 'Diagnóstico comercial', text: 'Analisamos canais, atendimento, propostas e base de clientes para achar o que limita suas vendas hoje.', receives: 'O mapa do que trava suas vendas hoje.', tag: 'Gratuito' },
  { title: 'Plano de expansão', text: 'Priorizamos os gargalos e desenhamos as ações de cada frente, com metas por etapa do funil.', receives: 'As ações de cada frente, com metas por etapa.' },
  { title: 'Execução acompanhada', text: 'Implantamos com a sua equipe em um ciclo de 3 meses e revisamos os números ao fim dele.', receives: 'O comercial rodando com o seu time e a revisão dos números.', tag: 'Ciclo de 3 meses' },
] as const

// Trajetória do Willian, no texto enviado por ele. Cada item vira um parágrafo no bloco Sobre; o nome fica em negrito.
export const founderName = 'Willian Henrique de Souza'
export const founderStory: readonly string[] = [
  'Sou Willian Henrique de Souza, tenho 33 anos, sou casado, cristão e fundador da Click Expansão Digital.',
  'Antes de empreender, fui jardineiro, sapateiro, açougueiro e vendedor. Essas experiências me ensinaram, na prática, o valor de conquistar cada cliente e os desafios de construir um negócio.',
  'Entre decepções, recomeços e muita fé em Deus, transformei o sonho de ter minha própria empresa em realidade.',
  'Hoje, à frente da Click, ajudo empresários a superar desafios e construir negócios mais fortes. Porque, antes de trabalhar com marketing, eu já conhecia de perto a realidade de quem precisava vender.',
]

export const fitCriteria = [
  'Faturamento acima de R$ 80 mil por mês',
  'Mais de 5 colaboradores',
  'Capacidade para atender mais clientes',
  'Disposição para estruturar processos e acompanhar números',
] as const

export const fitNotYet = [
  'Você procura só alguém para postar nas redes',
  'Espera resultado sem envolver a equipe comercial',
] as const

export const faq = [
  { question: 'O diagnóstico tem custo?', answer: 'Não. O diagnóstico inicial é gratuito para empresas dentro do perfil.' },
  { question: 'Quanto tempo dura o trabalho?', answer: 'O ciclo de assessoria é de 3 meses. Ao fim, revisamos os números e decidimos juntos os próximos passos.' },
  { question: 'A verba de anúncios está incluída?', answer: 'Não. A verba de mídia é definida de acordo com a necessidade de cada empresa e paga diretamente às plataformas.' },
  { question: 'Quem atende os leads?', answer: 'A sua equipe. A Click estrutura o comercial: funil, scripts, rotina de follow-up e indicadores.' },
  { question: 'Vocês usam algum CRM?', answer: 'Sim, o Click Hub, onde cada oportunidade tem dono e próximo passo.' },
] as const
