import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'

type Props = {
  id: string
  labelId: string
  value: string
  options: readonly string[]
  placeholder: string
  onChange: (value: string) => void
  invalid?: boolean
  describedBy?: string
}

// Seletor próprio no padrão "select-only combobox" do WAI-ARIA: abre com clique, Enter, Espaço ou setas;
// setas, Home e End navegam; letras pulam para a opção; Enter ou Espaço escolhem; Esc fecha; Tab escolhe e sai.
export function Select({ id, labelId, value, options, placeholder, onChange, invalid, describedBy }: Props) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const typed = useRef({ text: '', time: 0 })
  const listId = useId()
  const optionId = (index: number) => listId + '-op-' + index

  const show = (index = Math.max(0, options.indexOf(value))) => { setActive(index); setOpen(true) }
  const choose = (index: number) => { onChange(options[index]); setOpen(false) }

  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  useEffect(() => {
    if (open) list.current?.querySelector<HTMLElement>('#' + CSS.escape(optionId(active)))?.scrollIntoView({ block: 'nearest' })
  }, [open, active]) // eslint-disable-line react-hooks/exhaustive-deps

  const jumpTo = (key: string) => {
    const now = Date.now()
    typed.current = { text: (now - typed.current.time > 600 ? '' : typed.current.text) + key.toLowerCase(), time: now }
    const index = options.findIndex((option) => option.toLowerCase().startsWith(typed.current.text))
    if (index >= 0) { if (open) setActive(index); else onChange(options[index]) }
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = options.length - 1
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) { event.preventDefault(); show() }
      else if (event.key.length === 1 && /\S/.test(event.key)) jumpTo(event.key)
      return
    }
    switch (event.key) {
      case 'ArrowDown': event.preventDefault(); setActive((index) => Math.min(last, index + 1)); break
      case 'ArrowUp': event.preventDefault(); setActive((index) => Math.max(0, index - 1)); break
      case 'Home': case 'PageUp': event.preventDefault(); setActive(0); break
      case 'End': case 'PageDown': event.preventDefault(); setActive(last); break
      case 'Enter': case ' ': event.preventDefault(); choose(active); break
      case 'Escape': event.preventDefault(); setOpen(false); break
      case 'Tab': choose(active); break
      default: if (event.key.length === 1 && /\S/.test(event.key)) jumpTo(event.key)
    }
  }

  return <div className={'select' + (open ? ' is-open' : '')} ref={root}>
    <div
      id={id}
      className={'select-trigger' + (value ? '' : ' is-placeholder')}
      role="combobox"
      tabIndex={0}
      aria-labelledby={labelId + ' ' + id}
      aria-controls={listId}
      aria-expanded={open}
      aria-haspopup="listbox"
      aria-activedescendant={open ? optionId(active) : undefined}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      onClick={() => (open ? setOpen(false) : show())}
      onKeyDown={onKeyDown}
    >
      {value || placeholder}
    </div>
    <ul className="select-list" id={listId} role="listbox" aria-labelledby={labelId} ref={list} hidden={!open}>
      {options.map((option, index) => <li
        key={option}
        id={optionId(index)}
        role="option"
        aria-selected={option === value}
        className={index === active ? 'is-active' : undefined}
        onPointerMove={() => setActive(index)}
        onPointerDown={(event) => event.preventDefault()}
        onClick={() => choose(index)}
      >
        {option}
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </li>)}
    </ul>
  </div>
}
