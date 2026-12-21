import { BRAND } from "../data/landing-page-data";
import type { HomeProps } from "../pages/Home";
import { BookingBar } from "./restaurants/BookingBar";

export const Hero = ({ isAuthenticated }: HomeProps) => (
  <section className="relative overflow-hidden bg-gradient-to-br from-red-600 via-red-500 to-orange-400 text-white">
    <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
    <div className="absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-black/10 blur-3xl" />
    <div className="relative mx-auto max-w-5xl px-6 py-20 text-center sm:py-28">
      <span className="mb-4 inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur">
        🍴 Book your next great meal
      </span>
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
        Reserve a table at the best restaurants
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">
        Search availability, book in seconds, and skip the phone calls. {BRAND} gets you
        to the table.
      </p>

      <BookingBar />

      {isAuthenticated && (
        <a
          href="/reservations"
          className="mt-6 inline-block text-sm font-medium underline underline-offset-4 hover:text-white/80"
        >
          View my reservations →
        </a>
      )}
    </div>
  </section>
)