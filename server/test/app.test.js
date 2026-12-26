import mongoose from 'mongoose'
import { Expense } from '../src/models/Expense.js'
import { Person } from '../src/models/Person.js'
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
  t.mock.method(mongoose.connection, 'transaction', callback => callback({}))
  const cascade = t.mock.method(Expense, 'deleteMany', async filter => assert.deepEqual(filter, { paidBy: 'Aman' }))
  const aman = new Person({ name: 'Aman' })
  t.mock.method(Person, 'create', async ({ name }) => {
    if (name === 'aman') throw Object.assign(new Error('Duplicate'), { code: 11000 })
    assert.equal(name, 'Aman')
    return aman
  })
  t.mock.method(Person, 'find', async () => []).mock.mockImplementationOnce(async () => [aman])
  t.mock.method(Person, 'findByIdAndDelete', async () => null).mock.mockImplementationOnce(async id => {
    assert.equal(id, aman.id)
    return aman
  })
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
  assert.equal(cascade.mock.callCount(), 1)
  assert.deepEqual(await (await fetch(url)).json(), [])
})

test('expense validation and missing IDs', async t => {
  t.mock.method(mongoose.connection, 'transaction', callback => callback({}))
  t.mock.method(Person, 'findOneAndUpdate', async () => null)
  t.mock.method(Expense, 'findById', () => ({ session: async () => null }))
  const server = app.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await once(server, 'listening')
  const url = 'http://127.0.0.1:' + server.address().port + '/api/expenses'
  const request = (body, path = '') => fetch(url + path, {
    method: path ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const valid = { description: 'Dinner', amount: 900, paidBy: 'Aman' }
  for (const changes of [
    { description: undefined }, { description: ' ' }, { amount: -1 },
    { amount: 0 }, { amount: '900' }, { date: 'invalid' }, { paidBy: '' }, {},
  ]) {
    const response = await request({ ...valid, ...changes })
    assert.equal(response.status, 400)
    assert.ok((await response.json()).error)
  }
  assert.equal((await request(valid, '/bad')).status, 400)
  assert.equal((await request(valid, '/' + new mongoose.Types.ObjectId())).status, 404)
})
