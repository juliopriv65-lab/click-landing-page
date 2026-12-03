import { useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { ctaLabel } from '../content'
import { challenges, emptyLead, formatPhone, revenues, segments, sendLead, teamSizes, validateLead } from '../lead'
import type { LeadErrors, LeadFields } from '../lead'
import { ButtonArrow } from './ButtonArrow'
import { FitCriteria } from './FitCriteria'
import { Hastes } from './Hastes'
import { Select } from './Select'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function LeadForm() {
  const [fields, setFields] = useState<LeadFields>(emptyLead)
  const [errors, setErrors] = useState<LeadErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const form = useRef<HTMLFormElement>(null)

  const set = <K extends keyof LeadFields>(key: K, value: LeadFields[K]) => setFields((current) => ({ ...current, [key]: value }))

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validateLead(fields)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      form.current?.querySelector<HTMLElement>('#f-' + first)?.focus()
      return
    }
    setStatus('sending')
    try {
      await sendLead(fields)
      setStatus('sent')
      setFields(emptyLead)
    } catch {
      setStatus('error')
    }
  }

  const field = (name: keyof LeadFields, label: string, control: ReactNode, wide = false) => <div className={'field' + (wide ? ' field-wide' : '')}>
    <label id={'f-' + name + '-rotulo'} htmlFor={'f-' + name}>{label}</label>
    {control}
    {errors[name] && <p className="field-error" id={'f-' + name + '-erro'}>{errors[name]}</p>}
  </div>

  const aria = (name: keyof LeadFields) => ({
    id: 'f-' + name,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? 'f-' + name + '-erro' : undefined,
  })

  const select = (name: 'segmento' | 'faturamento' | 'equipe' | 'desafio', options: readonly string[], placeholder: string) =>
    <Select id={'f-' + name} labelId={'f-' + name + '-rotulo'} value={fields[name]} options={options} placeholder={placeholder}
      onChange={(value) => set(name, value)} invalid={!!errors[name]} describedBy={errors[name] ? 'f-' + name + '-erro' : undefined} />

  const errorCount = Object.keys(errors).length

  return <section className="section lead" id="diagnostico" aria-labelledby="diagnostico-title">
    <div className="glow glow-lead" aria-hidden="true" />
    <div className="shell lead-grid">
      <div className="lead-copy">
        <h2 className="section-title" id="diagnostico-title">Descubra o que está <span className="accent">travando suas vendas.</span></h2>
        <p className="section-intro">Preencha algumas informações. Nossa equipe avalia se o perfil da sua empresa combina com a assessoria e chama você no WhatsApp informado.</p>
        <FitCriteria className="lead-fit" />
        <p className="lead-note">Não prometemos resultados financeiros específicos. A análise inicial não substitui um diagnóstico completo da operação.</p>
      </div>
      <div className="glass lead-card">
        {status === 'sent'
          ? <div className="lead-sent" role="status">
              <Hastes className="lead-sent-hastes" active={3} />
              <h3>Recebemos seu pedido de diagnóstico.</h3>
              <p>Nossa equipe vai chamar você no WhatsApp informado.</p>
            </div>
          : <form ref={form} className="lead-form" onSubmit={submit} noValidate>
              <p className="form-title">Leva menos de 2 minutos.</p>
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="f-website">Não preencha este campo</label>
                <input id="f-website" name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={(event) => set('website', event.target.value)} />
              </div>
              {field('nome', 'Seu nome', <input {...aria('nome')} autoComplete="name" value={fields.nome} onChange={(event) => set('nome', event.target.value)} />)}
              {field('empresa', 'Nome da empresa', <input {...aria('empresa')} autoComplete="organization" value={fields.empresa} onChange={(event) => set('empresa', event.target.value)} />)}
              {field('whatsapp', 'WhatsApp com DDD', <input {...aria('whatsapp')} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="(11) 99999-9999" maxLength={15} value={fields.whatsapp} onChange={(event) => set('whatsapp', formatPhone(event.target.value))} />)}
              {field('segmento', 'Segmento', select('segmento', segments, 'Selecione'))}
              {field('faturamento', 'Faturamento mensal', select('faturamento', revenues, 'Selecione'))}
              {field('equipe', 'Tamanho da equipe', select('equipe', teamSizes, 'Selecione'))}
              {field('desafio', 'Maior desafio hoje (opcional)', select('desafio', challenges, 'Selecione'), true)}
              {field('historia', 'Conte um pouco sobre a empresa (opcional)', <textarea {...aria('historia')} rows={3} maxLength={2500} value={fields.historia} onChange={(event) => set('historia', event.target.value)} />, true)}
              <div className="field field-wide">
                <label className="consent" htmlFor="f-consentimento">
                  <input {...aria('consentimento')} type="checkbox" checked={fields.consentimento} onChange={(event) => set('consentimento', event.target.checked)} />
                  <span className="t-check" aria-hidden="true">
                    <svg viewBox="0 0 10.1668 10.1668"><path d="M1 5.52L3.92 9.17L9.17 1" /></svg>
                  </span>
                  <span>Autorizo a Click a usar meus dados para responder a este pedido e entrar em contato sobre seus serviços.</span>
                </label>
                {errors.consentimento && <p className="field-error" id="f-consentimento-erro">{errors.consentimento}</p>}
              </div>
              <button type="submit" className="button button-primary field-wide" disabled={status === 'sending'}>
                <span>{status === 'sending' ? 'Enviando…' : ctaLabel}</span><ButtonArrow />
              </button>
              <p className="form-status field-wide" role="status">
                {status === 'error' ? 'Não conseguimos enviar agora. Seus dados continuam no formulário; tente de novo em instantes.' : errorCount ? (errorCount === 1 ? 'Falta corrigir 1 campo.' : 'Faltam corrigir ' + errorCount + ' campos.') : ''}
              </p>
            </form>}
      </div>
    </div>
  </section>
}
