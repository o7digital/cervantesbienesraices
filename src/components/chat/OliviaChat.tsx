'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { LuArrowUp, LuChevronDown, LuMessageCircle, LuSparkles, LuX } from 'react-icons/lu'
import CallbackForm, { type Lead } from './CallbackForm'
import { oliviaCopy } from './oliviaCopy'
import { clientCode, createWidgetSession } from './suitesMineWidget'
import styles from './OliviaChat.module.css'

type Language = keyof typeof oliviaCopy
type Message = { role: 'assistant' | 'operator' | 'user'; content: string }
const consentKey = `oliviaConsentAt:${clientCode}`

// Adapted from the link-aware MessageBubble in SuitesMine Bot's O7Widget.
function MessageBubble({ role, content }: Message) {
  return <div className={`${styles.bubble} ${role === 'user' ? styles.outgoing : ''}`}>
    {content.split(/(https?:\/\/[^\s]+)/g).map((part, i) =>
      /^https?:\/\//.test(part)
        ? <a key={i} href={part} target="_blank" rel="noopener noreferrer">{part}</a>
        : part
    )}
  </div>
}

export default function OliviaChat() {
  const [language, setLanguage] = useState<Language | null>(null)
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [consent, setConsent] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [busy, setBusy] = useState(false)
  const [started, setStarted] = useState(false)
  const [manual, setManual] = useState(false)
  const [error, setError] = useState(false)
  const [advisorRequest, setAdvisorRequest] = useState<string | null>(null)
  const [deliveredLead, setDeliveredLead] = useState<Lead | null>(null)
  const [session] = useState(createWidgetSession)
  const locked = useRef(false)
  const received = useRef(new Set<string | number>())
  const launcher = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const copy = oliviaCopy[language ?? 'es']

  useEffect(() => {
    const locale = window.location.pathname.split('/')[1]
    setLanguage(Object.hasOwn(oliviaCopy, locale) ? locale as Language : 'es')
    try { setConsent(localStorage.getItem(consentKey) || '') } catch { /* Session-only consent. */ }
  }, [])

  function close() {
    setOpen(false)
    launcher.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!open) return
    closeButton.current?.focus({ preventScroll: true })
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (open && log.current) log.current.scrollTop = log.current.scrollHeight
  }, [open, messages, busy, advisorRequest, manual, error])

  useEffect(() => {
    if (!open || !consent || !started) return
    let active = true
    let timer: number
    async function poll() {
      try {
        const data = await session.conversation()
        if (!active) return
        const incoming = (data.messages || []).filter(message => {
          if (message.role !== 'operator' || !message.content || received.current.has(message.id)) return false
          received.current.add(message.id)
          return true
        })
        if (incoming.length) setMessages(previous => [...previous, ...incoming.map(({ content }) => ({ role: 'operator' as const, content }))])
      } catch { /* Keep the conversation open while the inbox reconnects. */ }
      if (active) timer = window.setTimeout(poll, 4000)
    }
    void poll()
    return () => { active = false; window.clearTimeout(timer) }
  }, [open, consent, started, session])

  function changeConsent(accepted: boolean) {
    const at = accepted ? new Date().toISOString() : ''
    setConsent(at)
    try {
      if (at) localStorage.setItem(consentKey, at)
      else localStorage.removeItem(consentKey)
    } catch { /* The current visit still works without storage. */ }
  }

  async function send(event: FormEvent) {
    event.preventDefault()
    const message = draft.trim()
    if (!message || !consent || locked.current) return
    locked.current = true
    setBusy(true)
    setError(false)
    const metadata = {
      language, dataConsent: true, dataConsentAt: consent, lead: deliveredLead || undefined,
      pageUrl: location.origin + location.pathname, pageTitle: document.title,
    }
    let stored = false
    try {
      const entry = await session.visitor({ content: message, source: 'website', language, metadata })
      stored = true
      setStarted(true)
      setDraft('')
      setMessages(previous => [...previous, { role: 'user', content: message }])
      const isManual = entry.conversation?.status === 'manual'
      setManual(isManual)
      if (isManual) return
      const history = messages.slice(-12).map(({ role, content }) => ({ role: role === 'operator' ? 'assistant' : role, content }))
      const data = await session.chat({ message, language, history, metadata })
      if (!data.reply?.trim()) throw new Error('Empty reply')
      const content = data.reply
      setMessages(previous => [...previous, { role: 'assistant', content }])
      if (data.leadForm || data.action === 'show_lead_form') setAdvisorRequest(data.leadForm?.initialDetails || message)
      await session.assistant({ content, model: data.model || data.mode }).catch(() => {})
    } catch {
      setError(true)
      if (!stored) input.current?.focus()
    } finally {
      locked.current = false
      setBusy(false)
    }
  }

  function recordCallback(lead: Lead) {
    setDeliveredLead(lead)
    setAdvisorRequest(null)
    setMessages(previous => [...previous, { role: 'assistant', content: copy.lead.thanks }])
    const visitorName = [lead.firstName, lead.lastName].join(' ')
    void session.visitor({
      content: [visitorName, lead.email, lead.phone, lead.need].filter(Boolean).join(' · '),
      visitorName, email: lead.email, phone: lead.phone, language, source: 'website',
      metadata: { type: 'lead', lead, dataConsent: true, dataConsentAt: consent, pageUrl: location.origin + location.pathname },
    }).catch(() => { /* The callback was already delivered; subsequent messages also include its details. */ })
  }

  function advisorHref() {
    const propertyId = window.location.pathname.match(/^\/(?:[a-z]{2}\/)?property\/([^/]+)\/?$/)?.[1]
    const title = document.querySelector('main h1')?.textContent
    if (!propertyId || !title) return '/contact#contact-form'
    return '/contact?' + new URLSearchParams({ propertyId, property: title, sourcePath: window.location.pathname }) + '#contact-form'
  }

  if (!language) return null

  return (
    <div className={styles.widget}>
      <section hidden={!open} id="olivia-conversation" className={styles.panel} role="dialog" aria-labelledby="olivia-name">
        <header className={styles.header}>
          <span className={styles.emblem} aria-hidden="true"><LuSparkles /></span>
          <div>
            <h2 id="olivia-name">{copy.name}</h2>
            <p>Cervantes Bienes Raíces</p>
          </div>
          <button ref={closeButton} type="button" className={styles.close} aria-label={copy.close} onClick={close}><LuX /></button>
        </header>

        <div ref={log} className={styles.thread}>
          <div role="log" aria-live="polite" aria-relevant="additions" className={styles.messages}>
            <MessageBubble role="assistant" content={copy.welcome} />
            {messages.map((message, index) => <MessageBubble key={index} {...message} />)}
          </div>
          {!messages.length && (
            <div className={styles.topics}>
              {copy.topics.map((topic, index) => (
                <button key={topic} type="button" onClick={() => { setDraft(copy.prompts[index]); input.current?.focus() }}>{topic}</button>
              ))}
            </div>
          )}
          {busy && <p className={styles.status} role="status">{copy.typing}</p>}
          {manual && <p className={styles.status} role="status">{copy.manual}</p>}
          {error && <p className={styles.status} role="alert">{copy.error}</p>}
          {advisorRequest !== null && !deliveredLead && (
            <CallbackForm language={language} consent={Boolean(consent)} details={advisorRequest}
              transcript={messages.map(m => m.role + ': ' + m.content).join('\n')}
              contactHref={advisorHref()} onDelivered={recordCallback} />
          )}
          {error && <a className={styles.advisor} href={advisorHref()}>{copy.advisor}</a>}
        </div>

        <form className={styles.footer} onSubmit={send}>
          <div className={styles.consent}>
            <input id="olivia-consent" type="checkbox" checked={Boolean(consent)} onChange={event => changeConsent(event.target.checked)} aria-labelledby="olivia-policy-label" />
            <span id="olivia-policy-label"><label htmlFor="olivia-consent">{copy.consent}</label>{' '}<a href={copy.privacy} target="_blank" rel="noopener noreferrer">{copy.notice}</a></span>
          </div>
          <div className={styles.composer}>
            <input ref={input} aria-label={copy.input} placeholder={copy.input} value={draft} readOnly={busy} onChange={event => setDraft(event.target.value)} />
            <button type="submit" aria-label={copy.send} disabled={!consent || !draft.trim() || busy}><LuArrowUp /></button>
          </div>
        </form>
      </section>
      <button ref={launcher} type="button" className={styles.launcher} aria-expanded={open} aria-controls="olivia-conversation" aria-label={open ? copy.close : copy.open} onClick={() => open ? close() : setOpen(true)}>
        {open ? <LuChevronDown /> : <LuMessageCircle />} <span>{copy.name}</span>
      </button>
    </div>
  )
}
