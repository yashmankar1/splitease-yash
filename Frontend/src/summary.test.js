import test from 'node:test'
import assert from 'node:assert/strict'
import { summarize } from './summary.js'

const people = ['Aman', 'Riya', 'Karan']
const dinner = { description: 'Dinner', paidBy: 'Aman', amount: 90000 }
const snacks = { description: 'Snacks', paidBy: 'Riya', amount: 30000 }

test('Week 1 example in paise', () => {
  const { total, share, balances } = summarize(people, [dinner, snacks])
  assert.equal(total, 120000)
  assert.equal(share, 40000)
  assert.deepEqual(balances.map(p => p.balance), [50000, -10000, -40000])
})

test('removing snacks and then dinner recalculates balances', () => {
  assert.deepEqual(summarize(people, [dinner]).balances.map(p => p.balance), [60000, -30000, -30000])
  assert.equal(summarize(people, []).total, 0)
  assert.equal(summarize([], []).share, 0)
})

test('uneven splits account for every paisa', () => {
  const { balances } = summarize(people, [{ ...dinner, amount: 100 }])
  assert.deepEqual(balances.map(p => p.balance), [66, -33, -33])
})
