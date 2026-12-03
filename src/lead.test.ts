import assert from 'node:assert/strict'
import test from 'node:test'
import { buildLeadPayload, emptyLead, formatPhone, leadEndpoint, sendLead, validateLead } from './lead.ts'

const valid = {
  ...emptyLead,
  nome: ' Ana Lima ', empresa: ' Café & Cia ', whatsapp: '(11) 99999-0000',
  segmento: 'Serviços', faturamento: 'R$ 80 mil a R$ 150 mil', equipe: '6 a 10 pessoas', consentimento: true,
}

test('rejeita campos obrigatórios vazios e opções fora da lista', () => {
  const errors = validateLead({ ...emptyLead, whatsapp: 'abc', segmento: 'Inventado' })
  assert.deepEqual(Object.keys(errors).sort(), ['consentimento', 'empresa', 'equipe', 'faturamento', 'nome', 'segmento', 'whatsapp'])
})

test('aceita um lead completo e rejeita WhatsApp sem DDD', () => {
  assert.deepEqual(validateLead(valid), {})
  assert.ok(validateLead({ ...valid, whatsapp: '99999-0000' }).whatsapp)
})

test('aplica a máscara do WhatsApp enquanto a pessoa digita', () => {
  assert.equal(formatPhone('1'), '(1')
  assert.equal(formatPhone('119'), '(11) 9')
  assert.equal(formatPhone('1199990000'), '(11) 9999-0000')
  assert.equal(formatPhone('11999990000'), '(11) 99999-0000')
  assert.equal(formatPhone('(11) 99999-00001234'), '(11) 99999-0000')
  assert.equal(formatPhone(''), '')
  assert.deepEqual(validateLead({ ...valid, whatsapp: formatPhone('11999990000') }), {})
})

test('mantém o contrato do site anterior no payload', () => {
  const payload = buildLeadPayload(valid)
  assert.equal(payload.nome, 'Ana Lima')
  assert.equal(payload.empresa, 'Café & Cia')
  assert.equal(payload.origem, 'landing-click')
  assert.equal(payload.website, '')
  assert.equal(payload.consentimento, true)
})

test('só confirma o envio quando o servidor responde ok: true', async () => {
  let calledWith = ''
  const okFetch = (async (url: string) => { calledWith = url; return new Response(JSON.stringify({ ok: true }), { status: 200 }) }) as unknown as typeof fetch
  await sendLead(valid, okFetch)
  assert.equal(calledWith, leadEndpoint)

  const noConfirm = (async () => new Response(JSON.stringify({ ok: false }), { status: 200 })) as unknown as typeof fetch
  await assert.rejects(sendLead(valid, noConfirm))
  const serverError = (async () => new Response('erro', { status: 500 })) as unknown as typeof fetch
  await assert.rejects(sendLead(valid, serverError))
})
