import { useState, type FormEvent } from 'react'
import { cuisines, todayISO } from '../data/landing-page-data'
import { useDebounce } from './useDebounce'
import { useThrottle } from './useThrottle'

const MIN_GUESTS = 1
const MAX_GUESTS = 20

export const useBookingSearch = () => {
  const [date, setDate] = useState(todayISO())
  const [time, setTime] = useState('19:30')
  const [guests, setGuests] = useState(2)
  const [query, setQuery] = useState('')

  // suggestions update only after typing pauses
  const debouncedQuery = useDebounce(query)
  const term = debouncedQuery.trim().toLowerCase()
  const suggestions = term
    ? cuisines.map((c) => c.name).filter((name) => name.toLowerCase().includes(term))
    : []

  // repeated clicks within a second start one search
  const throttle = useThrottle(1000)

  const search = () => {
    const params = new URLSearchParams({
      date,
      time,
      guests: String(guests),
      ...(query.trim() && { q: query.trim() }),
    })
    // TODO: point this at your restaurant search route
    window.location.assign(`/restaurants?${params.toString()}`)
  }

  const handleSubmit = (e: FormEvent) => {
    // always stop the page reload, even when the search is throttled
    e.preventDefault()
    throttle(search)
  }

  return {
    date,
    setDate,
    time,
    setTime,
    guests,
    addGuest: () => setGuests((g) => Math.min(MAX_GUESTS, g + 1)),
    removeGuest: () => setGuests((g) => Math.max(MIN_GUESTS, g - 1)),
    query,
    setQuery,
    suggestions,
    handleSubmit,
  }
}