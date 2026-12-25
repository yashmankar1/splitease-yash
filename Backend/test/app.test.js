import assert from 'node:assert/strict'
import { once } from 'node:events'
import test from 'node:test'
import app from '../src/app.js'

test('API returns JSON for health checks and missing routes', async t => {
  const server = app.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await once(server, 'listening')
  const url = `http://127.0.0.1:${server.address().port}`

  const health = await fetch(url + '/api/health')
  assert.equal(health.status, 200)
  assert.deepEqual(await health.json(), { status: 'ok' })

  const missing = await fetch(url + '/api/missing')
  assert.equal(missing.status, 404)
  assert.deepEqual(await missing.json(), { error: 'Route not found' })
})

test('POST /api/summary splits paise in group order and validates expenses', async t => {
  const server = app.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await once(server, 'listening')
  const post = body => fetch(`http://127.0.0.1:${server.address().port}/api/summary`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  const people = ['A', 'B']
  const expense = { paidBy: 'B', amount: 101 }
  const response = await post({ people, expenses: [expense] })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), {
    total: 101,
    share: 50.5,
    balances: [
      { person: 'A', paid: 0, balance: -51 },
      { person: 'B', paid: 101, balance: 51 },
    ],
  })

  for (const body of [
    { people: [], expenses: [] },
    { people: ['A', 'A'], expenses: [] },
    { people, expenses: [null] },
    { people, expenses: [{ ...expense, paidBy: 'C' }] },
    { people, expenses: [{ ...expense, amount: 1.5 }] },
    { people, expenses: [{ ...expense, amount: Number.MAX_SAFE_INTEGER }, expense] },
  ]) {
    assert.equal((await post(body)).status, 400)
  }
})

test('people API validates names, lists people and deletes by ID', async t => {
  const server = app.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await once(server, 'listening')
  const url = 'http://127.0.0.1:' + server.address().port + '/api/people'
  const add = name => fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  })
  const remove = id => fetch(url + '/' + id, { method: 'DELETE' })

  for (const name of [undefined, 42, '   ']) {
    assert.equal((await add(name)).status, 400)
  }
  const created = await add(' Aman ')
  assert.equal(created.status, 201)
  const person = await created.json()
  assert.equal(person.name, 'Aman')
  const duplicate = await add('aman')
  assert.equal(duplicate.status, 400)
  assert.match((await duplicate.json()).error, /already exists/)

  const list = await fetch(url)
  assert.equal(list.status, 200)
  assert.deepEqual(await list.json(), [person])
  assert.equal((await remove('bad-id')).status, 400)
  assert.equal((await remove(person._id)).status, 200)
  assert.equal((await remove(person._id)).status, 404)
  assert.deepEqual(await (await fetch(url)).json(), [])
})
