// Browser transport used by SuitesMine Bot's O7Widget, scoped to the Cervantes profile.
const origin = 'https://olivia-ai.o7digital.com'
export const clientCode = 'cervantesbienesraices'

type WidgetReply = {
  reply?: string
  model?: string
  mode?: string
  action?: string
  leadForm?: { initialDetails?: string }
  conversation?: { status?: string }
  messages?: Array<{ id: string | number; role: string; content: string }>
}

export function createWidgetSession() {
  let identity: Promise<string> | undefined
  let visitorId = ''

  async function getIdentity() {
    const response = await fetch(origin + '/api/widget/identity', { cache: 'no-store' })
    if (!response.ok) throw new Error('Olivia identity unavailable')
    const data = await response.json()
    if (data.clientCode !== clientCode || !data.identity) throw new Error('Unexpected widget identity')
    return data.identity as string
  }

  async function request(path: string, method: 'GET' | 'POST' | 'PATCH', values: Record<string, unknown> = {}) {
    if (!visitorId) visitorId = crypto.randomUUID()
    const url = new URL(path, origin)
    const payload = { ...values, clientCode, visitorId }
    if (method === 'GET') url.search = new URLSearchParams({ clientCode, visitorId }).toString()

    for (let attempt = 0; attempt < 2; attempt++) {
      identity ??= getIdentity().catch(error => { identity = undefined; throw error })
      const token = await identity
      const headers = { 'X-Olivia-Widget-Identity': token }
      const response = await fetch(url, method === 'GET'
        ? { headers, cache: 'no-store' }
        : { method, headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      if (response.status === 401 && attempt === 0) { identity = undefined; continue }
      if (!response.ok) throw new Error('Olivia request failed')
      return await response.json() as WidgetReply
    }
    throw new Error('Olivia identity expired')
  }

  return {
    visitor: (payload: Record<string, unknown>) => request('/api/widget/conversations', 'POST', payload),
    assistant: (payload: Record<string, unknown>) => request('/api/widget/conversations', 'PATCH', payload),
    chat: (payload: Record<string, unknown>) => request('/api/olivia/chat', 'POST', payload),
    conversation: () => request('/api/widget/conversations', 'GET'),
  }
}
