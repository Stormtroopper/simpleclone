import { TIMES, todayISO } from "../data/landing-page-data"
import { useBookingSearch } from "../hooks/useBookingSearch"


export const BookingBar = () => {
  const {
    date, setDate, time, setTime, guests, addGuest, removeGuest, query, setQuery, handleSubmit,
  } = useBookingSearch()

  const field =
    "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-red-500"
  const label = "mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500"

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-10 grid max-w-4xl gap-4 rounded-2xl bg-white p-5 text-left shadow-2xl sm:grid-cols-2 lg:grid-cols-5"
    >
      <div className="lg:col-span-2">
        <label className={label} htmlFor="q">Restaurant or cuisine</label>
        <input
          id="q"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. Italian, Sushi…"
          className={field}
        />
      </div>
      <div>
        <label className={label} htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          min={todayISO()}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={field}
          required
        />
      </div>
      <div>
        <label className={label} htmlFor="time">Time</label>
        <select id="time" value={time} onChange={(e) => setTime(e.target.value)} className={field}>
          {TIMES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      <div>
        <label className={label} htmlFor="guests">Guests</label>
        <div className="flex items-center overflow-hidden rounded-lg border border-gray-200">
          <button
            type="button"
            aria-label="Fewer guests"
            onClick={removeGuest}
            className="px-3 py-2 text-gray-700 hover:bg-gray-100"
          >
            −
          </button>
          <span id="guests" className="flex-1 text-center text-sm font-medium text-gray-900">
            {guests}
          </span>
          <button
            type="button"
            aria-label="More guests"
            onClick={addGuest}
            className="px-3 py-2 text-gray-700 hover:bg-gray-100"
          >
            +
          </button>
        </div>
      </div>
      <button
        type="submit"
        className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 sm:col-span-2 lg:col-span-5"
      >
        Find a table
      </button>
    </form>
  )
}