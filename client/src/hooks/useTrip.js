import { useEffect, useState } from 'react'
import { request } from '../api/request'

const toPaise = expense => ({ ...expense, amount: Math.round(expense.amount * 100) })

export default function useTrip() {
  const [members, setMembers] = useState([])
  const [expenses, setExpenses] = useState([])
  const [title, renameTrip] = useState(() => localStorage.getItem('tripTitle'))
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loaded, setLoaded] = useState(false)
  const [pending, setPending] = useState('')
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    Promise.all(['people', 'expenses'].map(path => request(path, 'GET', undefined, controller.signal)))
      .then(([people, rows]) => {
        if (controller.signal.aborted) return
        setMembers(people)
        setExpenses(rows.map(toPaise))
        setLoaded(true)
      })
      .catch(err => { if (!controller.signal.aborted) setError(err.message) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [attempt])

  function reload() {
    setError('')
    setLoading(true)
    setAttempt(n => n + 1)
  }

  async function save(label, action) {
    if (pending || loading) return false
    setPending(label)
    setError('')
    try {
      await action()
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setPending('')
    }
  }

  const addPerson = name => save('Adding member', async () => {
    const person = await request('people', 'POST', { name })
    setMembers([...members, person])
  })

  const removePerson = name => save('Removing member', async () => {
    const person = members.find(member => member.name === name)
    await request('people/' + person._id, 'DELETE')
    setMembers(members.filter(member => member !== person))
    setExpenses(expenses.filter(row => row.paidBy !== name))
    setEditing(null)
  })

  const addExpense = body => save(editing ? 'Saving changes' : 'Adding expense', async () => {
    const row = toPaise(editing
      ? await request('expenses/' + editing._id, 'PUT', body)
      : await request('expenses', 'POST', body))
    setExpenses([row, ...expenses.filter(item => item._id !== row._id)]
      .sort((a, b) => b.date.localeCompare(a.date) || b._id.localeCompare(a._id)))
    setEditing(null)
  })

  const removeExpense = id => save('Deleting expense', async () => {
    await request('expenses/' + id, 'DELETE')
    setExpenses(expenses.filter(row => row._id !== id))
    if (editing?._id === id) setEditing(null)
  })

  return {
    trip: { title, loaded, people: members.map(member => member.name), expenses },
    renameTrip(value) {
      localStorage.setItem('tripTitle', value)
      renameTrip(value)
    },
    loading, pending, error, reload, editing, setEditing,
    addPerson, removePerson, addExpense, removeExpense,
  }
}
