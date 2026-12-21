import { useState } from "react"
import { steps } from "../../data/landing-page-data"
import { Reveal } from "../Reveal"

export const HowItWorks = () => {
  const [activeId, setActiveId] = useState<string>(steps[0].id)
  const active = steps.find((s) => s.id === activeId) ?? steps[0]

  return (
    <section id="how-it-works" className="bg-gray-50 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="text-center text-3xl font-bold text-gray-900">How it works</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-gray-600">
            From craving to confirmed in three steps.
          </p>
        </Reveal>

        <div role="tablist" className="mt-10 flex flex-wrap justify-center gap-3">
          {steps.map((s) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={s.id === activeId}
              onClick={() => setActiveId(s.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                s.id === activeId
                  ? "bg-red-600 text-white shadow"
                  : "bg-white text-gray-700 hover:bg-red-50"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div
          key={active.id}
          role="tabpanel"
          className="mx-auto mt-8 max-w-2xl animate-[fadeIn_0.4s_ease] rounded-2xl bg-white p-8 text-center shadow-md"
        >
          <div className="text-5xl">{active.icon}</div>
          <h3 className="mt-4 text-xl font-semibold text-gray-900">{active.title}</h3>
          <p className="mt-2 text-gray-600">{active.description}</p>
        </div>
      </div>
    </section>
  )
}
