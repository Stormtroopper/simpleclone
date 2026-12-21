import {Reveal} from "../Reveal"
import {cuisines} from "../../data/landing-page-data"
export const Cuisines = () => (
  <section className="bg-white py-14">
    <div className="mx-auto max-w-5xl px-6">
      <Reveal>
        <h2 className="text-center text-2xl font-bold text-gray-900">Craving something?</h2>
      </Reveal>
      <div className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-6">
        {cuisines.map((c, i) => (
          <Reveal key={c.name} delay={i * 60}>
            <a
              href={`/restaurants?q=${encodeURIComponent(c.name)}`}
              className="group flex flex-col items-center gap-2 rounded-2xl bg-red-50 p-4 transition hover:-translate-y-1 hover:bg-red-100 hover:shadow"
            >
              <span className="text-3xl transition-transform group-hover:scale-125">{c.emoji}</span>
              <span className="text-sm font-medium text-gray-800">{c.name}</span>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)