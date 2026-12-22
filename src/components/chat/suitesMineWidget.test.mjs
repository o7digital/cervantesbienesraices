import assert from 'node:assert/strict'
import test from 'node:test'
import { clientCode, createWidgetSession } from './suitesMineWidget.ts'

test('the first message, AI reply and operator inbox share a visitor when the widget identity is renewed', async t => {
  let identities = 0
  const visitorIds = new Set()
  const methods = []
  t.mock.method(globalThis, 'fetch', async (input, options) => {
    const url = new URL(input)
    if (url.pathname === '/api/widget/identity') {
      identities++
      return Response.json({ clientCode, identity: 'test-' + identities })
    }
    const token = options.headers['X-Olivia-Widget-Identity']
    const payload = options.body ? JSON.parse(options.body) : Object.fromEntries(url.searchParams)
    assert.equal(payload.clientCode, clientCode)
    assert.ok(payload.visitorId)
    visitorIds.add(payload.visitorId)
    if (url.pathname === '/api/olivia/chat' && token === 'test-1') return new Response(null, { status: 401 })
    assert.equal(token, 'test-' + identities)
    methods.push([options.method || 'GET', url.pathname])
    return Response.json({})
  })
  const session = createWidgetSession()
  await session.visitor({ content: 'Hola' })
  await session.chat({ message: 'Hola' })
  await session.assistant({ content: 'Hola' })
  await session.conversation()
  assert.equal(identities, 2)
  assert.equal(visitorIds.size, 1)
  assert.deepEqual(methods, [
    ['POST', '/api/widget/conversations'], ['POST', '/api/olivia/chat'],
    ['PATCH', '/api/widget/conversations'], ['GET', '/api/widget/conversations'],
  ])
})

test('a different site profile cannot receive a Cervantes message', async t => {
  const fetch = t.mock.method(globalThis, 'fetch', () => Response.json({ clientCode: 'suitesmine', identity: 'test' }))
  await assert.rejects(createWidgetSession().visitor({ content: 'Hola' }), /Unexpected widget identity/)
  assert.equal(fetch.mock.callCount(), 1)
})
