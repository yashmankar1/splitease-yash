import { useState } from 'react'

const storageKey = 'spliteasy.trip.v1'

function loadTrip() {
  try {
    const trip = JSON.parse(localStorage.getItem(storageKey))
    if (Array.isArray(trip?.people) && Array.isArray(trip.expenses)) return trip
  } catch {
    return { people: [], expenses: [] }
  }
  return { people: [], expenses: [] }
}

export default function useTrip() {
  const [trip, setTrip] = useState(loadTrip)
  const [saved, setSaved] = useState(null)
  const { people, expenses } = trip

  function saveTrip(nextTrip) {
    setTrip(nextTrip)
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextTrip))
      setSaved(true)
    } catch {
      setSaved(false)
    }
  }

  function renameTrip(title) {
    saveTrip({ ...trip, title })
  }

  function addPerson(name) {
    saveTrip({ ...trip, people: [...people, name] })
  }

  function removePerson(name) {
    saveTrip({ ...trip, people: people.filter(person => person !== name) })
  }

  function addExpense(expense) {
    saveTrip({ ...trip, expenses: [expense, ...expenses] })
  }

  function removeExpense(index) {
    saveTrip({ ...trip, expenses: expenses.filter((_, i) => i !== index) })
  }

  return { trip, saved, renameTrip, addPerson, removePerson, addExpense, removeExpense }
}
