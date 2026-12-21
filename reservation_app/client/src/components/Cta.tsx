import type { HomeProps } from "../pages/Home";
import { Reveal } from "./Reveal";

export const Cta = ({ isAuthenticated }: HomeProps) => (
  <section className="bg-red-600 py-16 text-center text-white">
    <Reveal>
      <h2 className="text-3xl font-bold">Own a restaurant?</h2>
      <p className="mt-2 text-white/90">
        Fill more tables and manage bookings effortlessly.
      </p>
      <a
        href={isAuthenticated ? "/dashboard" : "/signup?role=restaurant"}
        className="mt-6 inline-block rounded-xl bg-white px-8 py-3 font-semibold text-red-600 shadow-lg transition hover:-translate-y-0.5"
      >
        {isAuthenticated ? "Open dashboard" : "List your restaurant"}
      </a>
    </Reveal>
  </section>
)