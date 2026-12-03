// Envio do formulário de diagnóstico. Mantém o contrato do site anterior:
// POST JSON para /api/leads.php, resposta { ok: true } quando o lead foi gravado.
export const leadEndpoint = '/api/leads.php'

export const segments = ['Saúde / Clínicas', 'Varejo / Comércio', 'Alimentação', 'Serviços', 'Indústria / Distribuição', 'Outro'] as const
export const revenues = ['Até R$ 80 mil', 'R$ 80 mil a R$ 150 mil', 'R$ 150 mil a R$ 300 mil', 'Acima de R$ 300 mil'] as const
export const teamSizes = ['1 a 5 pessoas', '6 a 10 pessoas', '11 a 25 pessoas', 'Mais de 25 pessoas'] as const
export const challenges = ['Conquistar novos clientes', 'Converter mais oportunidades', 'Reativar clientes antigos', 'Organizar o processo comercial', 'Crescer com previsibilidade'] as const

export type LeadFields = {
  nome: string
  empresa: string
  whatsapp: string
  segmento: string
  faturamento: string
  equipe: string
  desafio: string
  historia: string
  consentimento: boolean
  website: string // campo-isca contra robôs: fica vazio para pessoas
}

export type LeadErrors = Partial<Record<keyof LeadFields, string>>

export const emptyLead: LeadFields = {
  nome: '', empresa: '', whatsapp: '', segmento: '', faturamento: '', equipe: '', desafio: '', historia: '', consentimento: false, website: '',
}

/** Máscara do WhatsApp: (11) 9999-9999 ou (11) 99999-9999, conforme a quantidade de dígitos. */
export function formatPhone(value: string): string {
  const d = value.replace(/\D/g, '').slice(0, 11)
  if (!d) return ''
  if (d.length <= 2) return '(' + d
  const split = d.length === 11 ? 7 : 6
  if (d.length <= split) return '(' + d.slice(0, 2) + ') ' + d.slice(2)
  return '(' + d.slice(0, 2) + ') ' + d.slice(2, split) + '-' + d.slice(split)
}

const isOneOf = (list: readonly string[], value: string) => list.includes(value)

export function validateLead(fields: LeadFields): LeadErrors {
  const errors: LeadErrors = {}
  if (fields.nome.trim().length < 2) errors.nome = 'Escreva seu nome.'
  if (fields.empresa.trim().length < 2) errors.empresa = 'Escreva o nome da empresa.'
  const digits = fields.whatsapp.replace(/\D/g, '')
  if (!/^[\d\s()+.-]+$/.test(fields.whatsapp.trim()) || digits.length < 10 || digits.length > 13) errors.whatsapp = 'Escreva o WhatsApp com DDD, por exemplo (11) 99999-0000.'
  if (!isOneOf(segments, fields.segmento)) errors.segmento = 'Escolha o segmento da empresa.'
  if (!isOneOf(revenues, fields.faturamento)) errors.faturamento = 'Escolha a faixa de faturamento.'
  if (!isOneOf(teamSizes, fields.equipe)) errors.equipe = 'Escolha o tamanho da equipe.'
  if (fields.desafio && !isOneOf(challenges, fields.desafio)) errors.desafio = 'Escolha um dos desafios da lista.'
  if (fields.historia.length > 2500) errors.historia = 'Use até 2.500 caracteres.'
  if (!fields.consentimento) errors.consentimento = 'Marque a autorização para podermos responder.'
  return errors
}

export function buildLeadPayload(fields: LeadFields) {
  return {
    website: fields.website,
    nome: fields.nome.trim(),
    empresa: fields.empresa.trim(),
    whatsapp: fields.whatsapp.trim(),
    segmento: fields.segmento,
    faturamento: fields.faturamento,
    equipe: fields.equipe,
    desafio: fields.desafio,
    historia: fields.historia.trim(),
    consentimento: fields.consentimento,
    origem: 'landing-click',
  }
}

/** Envia o lead. Só resolve quando o servidor confirma { ok: true }. */
export async function sendLead(fields: LeadFields, fetcher: typeof fetch = fetch): Promise<void> {
  const response = await fetcher(leadEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(buildLeadPayload(fields)),
  })
  if (!response.ok) throw new Error('Falha no envio (' + response.status + ')')
  const data: unknown = await response.json().catch(() => null)
  if (!data || typeof data !== 'object' || (data as { ok?: unknown }).ok !== true) throw new Error('O servidor não confirmou o envio')
}
