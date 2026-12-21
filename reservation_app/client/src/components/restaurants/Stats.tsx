import {Reveal} from "../Reveal"
import {stats} from "../../data/landing-page-data"
export const Stats = () => (
  <section className="border-y border-gray-100 bg-white">
    <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-6 py-12 text-center md:grid-cols-4">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 100}>
          <p className="text-3xl font-bold text-red-600">{s.value}</p>
          <p className="mt-1 text-sm text-gray-500">{s.label}</p>
        </Reveal>
      ))}
    </div>
  </section>
)