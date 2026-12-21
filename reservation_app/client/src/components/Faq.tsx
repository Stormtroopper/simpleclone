import { useState } from "react"
import { Reveal } from "./Reveal"
import { faqs } from "../data/landing-page-data"

export const Faq = () => {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-2xl px-6">
        <Reveal>
          <h2 className="text-center text-3xl font-bold text-gray-900">
            Frequently asked questions
          </h2>
        </Reveal>
        <div className="mt-10 space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q} className="rounded-xl bg-white shadow-sm">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-5 py-4 text-left font-medium text-gray-900"
                >
                  {item.q}
                  <span
                    className={`ml-4 text-red-600 transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <p className="overflow-hidden px-5 text-gray-600">
                    <span className="block pb-4">{item.a}</span>
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}