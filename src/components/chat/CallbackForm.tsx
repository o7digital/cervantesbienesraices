import { useState, useRef, type FormEvent } from 'react'
import { clientCode } from './suitesMineWidget'
import { oliviaCopy } from './oliviaCopy'
import styles from './OliviaChat.module.css'

export type Lead = { firstName: string; lastName: string; email: string; phone: string; need: string }
type Props = {
  language: keyof typeof oliviaCopy
  consent: boolean
  details: string
  transcript: string
  contactHref: string
  onDelivered: (lead: Lead) => void
}

const fields = [
  { key: 'firstName', type: 'text', autoComplete: 'given-name' },
  { key: 'lastName', type: 'text', autoComplete: 'family-name' },
  { key: 'email', type: 'email', autoComplete: 'email' },
  { key: 'phone', type: 'tel', autoComplete: 'tel' },
] as const

export default function CallbackForm({ language, consent, details, transcript, contactHref, onDelivered }: Props) {
  const copy = oliviaCopy[language]
  const [pending, setPending] = useState(false)
  const [error, setError] = useState(false)
  const sending = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current || !consent) return
    const data = new FormData(event.currentTarget)
    const field = (key: string) => String(data.get(key) || '').trim()
    const lead = { firstName: field('firstName'), lastName: field('lastName'), email: field('email'), phone: field('phone'), need: field('need') }
    if (fields.some(({ key }) => !lead[key])) { setError(true); return }
    sending.current = true
    setPending(true)
    setError(false)
    try {
      const res = await fetch('https://www.o7digital.com/api/o7-lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...lead, language, siteCode: clientCode, source: 'Chat Olivia AI Cervantes Bienes Raices',
          message: `Lead Chat Olivia AI Cervantes Bienes Raices (${language}, ${clientCode})\nNeed: ${lead.need}\n\n${transcript}` }),
      })
      if (!res.ok) throw new Error('Lead delivery failed')
      onDelivered(lead)
    } catch {
      setError(true)
    } finally {
      sending.current = false
      setPending(false)
    }
  }

  return <details className={styles.callback}>
    <summary>{copy.advisor}</summary>
    <form onSubmit={submit}>
      {fields.map(({ key, type, autoComplete }) =>
        <label key={key}>{copy.lead[key]}<input name={key} type={type} autoComplete={autoComplete} required /></label>
      )}
      <label className={styles.wide}>{copy.lead.need}<textarea name="need" defaultValue={details} rows={2} /></label>
      {error && <p className={styles.wide} role="alert">{copy.lead.error}{' '}<a href={contactHref}>{copy.advisor}</a></p>}
      <button className={styles.wide} disabled={pending || !consent}>{copy.lead.submit}</button>
    </form>
  </details>
}
