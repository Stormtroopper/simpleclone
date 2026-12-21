
import { NavBar } from "../components/ui/NavBar"
import { Cuisines } from "../components/restaurants/Cuisines"
import Footer from "../components/ui/Footer"
import { Hero } from "../components/Hero"
import { Stats } from "../components/restaurants/Stats"
import { Testimonials } from "../components/Testimonial"
import { Faq } from "../components/Faq"
import { Cta } from "../components/Cta"
import { HowItWorks } from "../components/restaurants/HowItWorks"
export interface HomeProps {
  isAuthenticated: boolean
}

/* ----------------------------- Data ----------------------------- */

// const BRAND = "TableNow" // TODO: replace with your app name

// const steps = [
//   {
//     id: "search",
//     label: "1. Search",
//     title: "Find the perfect spot",
//     description:
//       "Browse restaurants by cuisine, location, price and availability. Filter down to exactly the vibe you want.",
//     icon: "🔍",
//   },
//   {
//     id: "book",
//     label: "2. Book",
//     title: "Reserve in seconds",
//     description:
//       "Pick your date, time and party size, then confirm instantly. No phone calls, no waiting on hold.",
//     icon: "📅",
//   },
//   {
//     id: "dine",
//     label: "3. Dine",
//     title: "Just show up and enjoy",
//     description:
//       "Get reminders, easy changes and cancellations, and a table that's ready when you arrive.",
//     icon: "🍽️",
//   },
// ]

// const cuisines = [
//   { name: "Italian", emoji: "🍝" },
//   { name: "Indian", emoji: "🍛" },
//   { name: "Japanese", emoji: "🍣" },
//   { name: "Mexican", emoji: "🌮" },
//   { name: "Cafés", emoji: "☕" },
//   { name: "Desserts", emoji: "🍰" },
// ]

// const stats = [
//   { value: "500+", label: "Partner restaurants" },
//   { value: "50k+", label: "Tables booked" },
//   { value: "4.8/5", label: "Diner rating" },
//   { value: "30 sec", label: "Average booking time" },
// ]

// const testimonials = [
//   {
//     name: "Ananya Rao",
//     role: "Food blogger",
//     quote:
//       "I booked a Saturday-night table in under a minute. No calls, no back and forth, just a confirmation.",
//   },
//   {
//     name: "Rohit Sharma",
//     role: "Owner, Spice Route Kitchen",
//     quote:
//       "Our no-shows dropped noticeably once reminders kicked in, and the table view makes our evenings far calmer.",
//   },
//   {
//     name: "Meera Iyer",
//     role: "Regular diner",
//     quote:
//       "Planning birthday dinners used to be a hassle. Now I check availability for the whole group at a glance.",
//   },
//   {
//     name: "Kabir Singh",
//     role: "Manager, The Copper Pot",
//     quote:
//       "Walk-ins and reservations finally live in one place. Our staff picked it up on day one.",
//   },
// ]

// const faqs = [
//   {
//     q: "Is it free to make a reservation?",
//     a: "Yes. Booking a table is free for diners. Some restaurants may require a deposit for large parties or special events.",
//   },
//   {
//     q: "Can I change or cancel my booking?",
//     a: "Of course. You can modify or cancel from your reservations page, subject to each restaurant's cancellation window.",
//   },
//   {
//     q: "How do I list my restaurant?",
//     a: "Create an account, choose 'For restaurants', and set up your tables and opening hours. You can be taking bookings the same day.",
//   },
//   {
//     q: "Will I get a confirmation?",
//     a: "You'll get an instant confirmation and a reminder before your reservation.",
//   },
// ]

// const footerLinks = [
//   { heading: "Diners", links: ["Find a table", "My reservations", "Gift cards"] },
//   { heading: "Restaurants", links: ["List your restaurant", "Pricing", "Owner login"] },
//   { heading: "Company", links: ["About", "Contact", "Privacy & Terms"] },
// ]

// const TIMES = [
//   "12:00", "12:30", "13:00", "13:30", "14:00",
//   "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30",
// ]

// const todayISO = () => new Date().toISOString().split("T")[0]

/* ----------------------------- Helpers ----------------------------- */

// Fades/slides children in when they scroll into view.
// const Reveal = ({ children, delay = 0 }: { children: ReactNode; delay?: number }) => {
//   const ref = useRef<HTMLDivElement>(null)
//   const [visible, setVisible] = useState(false)

//   useEffect(() => {
//     const el = ref.current
//     if (!el) return
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setVisible(true)
//           observer.disconnect()
//         }
//       },
//       { threshold: 0.15 }
//     )
//     observer.observe(el)
//     return () => observer.disconnect()
//   }, [])

//   return (
//     <div
//       ref={ref}
//       style={{ transitionDelay: `${delay}ms` }}
//       className={`transition-all duration-700 ease-out ${
//         visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
//       }`}
//     >
//       {children}
//     </div>
//   )
// }

/* ----------------------------- Sections ----------------------------- */

// const BookingBar = () => {
//   const [date, setDate] = useState(todayISO())
//   const [time, setTime] = useState("19:30")
//   const [guests, setGuests] = useState(2)
//   const [query, setQuery] = useState("")

//   const handleSubmit = (e: FormEvent) => {
//     e.preventDefault()
//     const params = new URLSearchParams({
//       date,
//       time,
//       guests: String(guests),
//       ...(query.trim() && { q: query.trim() }),
//     })
//     // TODO: point this at your restaurant search route
//     window.location.assign(`/restaurants?${params.toString()}`)
//   }

//   const field =
//     "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-red-500"
//   const label = "mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500"

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="mx-auto mt-10 grid max-w-4xl gap-4 rounded-2xl bg-white p-5 text-left shadow-2xl sm:grid-cols-2 lg:grid-cols-5"
//     >
//       <div className="lg:col-span-2">
//         <label className={label} htmlFor="q">Restaurant or cuisine</label>
//         <input
//           id="q"
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           placeholder="e.g. Italian, Sushi…"
//           className={field}
//         />
//       </div>
//       <div>
//         <label className={label} htmlFor="date">Date</label>
//         <input
//           id="date"
//           type="date"
//           min={todayISO()}
//           value={date}
//           onChange={(e) => setDate(e.target.value)}
//           className={field}
//           required
//         />
//       </div>
//       <div>
//         <label className={label} htmlFor="time">Time</label>
//         <select id="time" value={time} onChange={(e) => setTime(e.target.value)} className={field}>
//           {TIMES.map((t) => (
//             <option key={t} value={t}>{t}</option>
//           ))}
//         </select>
//       </div>
//       <div>
//         <label className={label} htmlFor="guests">Guests</label>
//         <div className="flex items-center overflow-hidden rounded-lg border border-gray-200">
//           <button
//             type="button"
//             aria-label="Fewer guests"
//             onClick={() => setGuests((g) => Math.max(1, g - 1))}
//             className="px-3 py-2 text-gray-700 hover:bg-gray-100"
//           >
//             −
//           </button>
//           <span id="guests" className="flex-1 text-center text-sm font-medium text-gray-900">
//             {guests}
//           </span>
//           <button
//             type="button"
//             aria-label="More guests"
//             onClick={() => setGuests((g) => Math.min(20, g + 1))}
//             className="px-3 py-2 text-gray-700 hover:bg-gray-100"
//           >
//             +
//           </button>
//         </div>
//       </div>
//       <button
//         type="submit"
//         className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 sm:col-span-2 lg:col-span-5"
//       >
//         Find a table
//       </button>
//     </form>
//   )
// }

// const Hero = ({ isAuthenticated }: HomeProps) => (
//   <section className="relative overflow-hidden bg-gradient-to-br from-red-600 via-red-500 to-orange-400 text-white">
//     <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
//     <div className="absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-black/10 blur-3xl" />
//     <div className="relative mx-auto max-w-5xl px-6 py-20 text-center sm:py-28">
//       <span className="mb-4 inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur">
//         🍴 Book your next great meal
//       </span>
//       <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
//         Reserve a table at the best restaurants
//       </h1>
//       <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">
//         Search availability, book in seconds, and skip the phone calls. {BRAND} gets you
//         to the table.
//       </p>

//       <BookingBar />

//       {isAuthenticated && (
//         <a
//           href="/reservations"
//           className="mt-6 inline-block text-sm font-medium underline underline-offset-4 hover:text-white/80"
//         >
//           View my reservations →
//         </a>
//       )}
//     </div>
//   </section>
// )

// const Cuisines = () => (
//   <section className="bg-white py-14">
//     <div className="mx-auto max-w-5xl px-6">
//       <Reveal>
//         <h2 className="text-center text-2xl font-bold text-gray-900">Craving something?</h2>
//       </Reveal>
//       <div className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-6">
//         {cuisines.map((c, i) => (
//           <Reveal key={c.name} delay={i * 60}>
//             <a
//               href={`/restaurants?q=${encodeURIComponent(c.name)}`}
//               className="group flex flex-col items-center gap-2 rounded-2xl bg-red-50 p-4 transition hover:-translate-y-1 hover:bg-red-100 hover:shadow"
//             >
//               <span className="text-3xl transition-transform group-hover:scale-125">{c.emoji}</span>
//               <span className="text-sm font-medium text-gray-800">{c.name}</span>
//             </a>
//           </Reveal>
//         ))}
//       </div>
//     </div>
//   </section>
// )

// const Stats = () => (
//   <section className="border-y border-gray-100 bg-white">
//     <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-6 py-12 text-center md:grid-cols-4">
//       {stats.map((s, i) => (
//         <Reveal key={s.label} delay={i * 100}>
//           <p className="text-3xl font-bold text-red-600">{s.value}</p>
//           <p className="mt-1 text-sm text-gray-500">{s.label}</p>
//         </Reveal>
//       ))}
//     </div>
//   </section>
// )

// const HowItWorks = () => {
//   const [activeId, setActiveId] = useState(steps[0].id)
//   const active = steps.find((s) => s.id === activeId) ?? steps[0]

//   return (
//     <section id="how-it-works" className="bg-gray-50 py-20">
//       <div className="mx-auto max-w-5xl px-6">
//         <Reveal>
//           <h2 className="text-center text-3xl font-bold text-gray-900">How it works</h2>
//           <p className="mx-auto mt-3 max-w-xl text-center text-gray-600">
//             From craving to confirmed in three steps.
//           </p>
//         </Reveal>

//         <div role="tablist" className="mt-10 flex flex-wrap justify-center gap-3">
//           {steps.map((s) => (
//             <button
//               key={s.id}
//               role="tab"
//               aria-selected={s.id === activeId}
//               onClick={() => setActiveId(s.id)}
//               className={`rounded-full px-5 py-2 text-sm font-medium transition ${
//                 s.id === activeId
//                   ? "bg-red-600 text-white shadow"
//                   : "bg-white text-gray-700 hover:bg-red-50"
//               }`}
//             >
//               {s.label}
//             </button>
//           ))}
//         </div>

//         <div
//           key={active.id}
//           role="tabpanel"
//           className="mx-auto mt-8 max-w-2xl animate-[fadeIn_0.4s_ease] rounded-2xl bg-white p-8 text-center shadow-md"
//         >
//           <div className="text-5xl">{active.icon}</div>
//           <h3 className="mt-4 text-xl font-semibold text-gray-900">{active.title}</h3>
//           <p className="mt-2 text-gray-600">{active.description}</p>
//         </div>
//       </div>
//     </section>
//   )
// }

// const Testimonials = () => {
//   const [index, setIndex] = useState(0)
//   const [paused, setPaused] = useState(false)
//   const total = testimonials.length

//   const next = () => setIndex((i) => (i + 1) % total)
//   const prev = () => setIndex((i) => (i - 1 + total) % total)

//   // Auto-advance, paused while hovering.
//   useEffect(() => {
//     if (paused) return
//     const id = setInterval(() => setIndex((i) => (i + 1) % total), 5000)
//     return () => clearInterval(id)
//   }, [paused, total])

//   return (
//     <section className="bg-white py-20">
//       <div className="mx-auto max-w-3xl px-6">
//         <Reveal>
//           <h2 className="text-center text-3xl font-bold text-gray-900">
//             Loved by diners and restaurants
//           </h2>
//         </Reveal>

//         <div
//           className="relative mt-10"
//           onMouseEnter={() => setPaused(true)}
//           onMouseLeave={() => setPaused(false)}
//         >
//           <div className="overflow-hidden rounded-2xl bg-red-50">
//             <div
//               className="flex transition-transform duration-500 ease-out"
//               style={{ transform: `translateX(-${index * 100}%)` }}
//             >
//               {testimonials.map((t) => (
//                 <figure key={t.name} className="w-full shrink-0 p-8 text-center sm:p-12">
//                   <blockquote className="text-lg text-gray-800 sm:text-xl">
//                     “{t.quote}”
//                   </blockquote>
//                   <figcaption className="mt-6">
//                     <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-red-600 font-bold text-white">
//                       {t.name.charAt(0)}
//                     </div>
//                     <p className="font-semibold text-gray-900">{t.name}</p>
//                     <p className="text-sm text-gray-500">{t.role}</p>
//                   </figcaption>
//                 </figure>
//               ))}
//             </div>
//           </div>

//           <button
//             onClick={prev}
//             aria-label="Previous testimonial"
//             className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow transition hover:bg-white"
//           >
//             ‹
//           </button>
//           <button
//             onClick={next}
//             aria-label="Next testimonial"
//             className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow transition hover:bg-white"
//           >
//             ›
//           </button>
//         </div>

//         <div className="mt-6 flex justify-center gap-2">
//           {testimonials.map((t, i) => (
//             <button
//               key={t.name}
//               onClick={() => setIndex(i)}
//               aria-label={`Show testimonial ${i + 1}`}
//               className={`h-2.5 rounded-full transition-all ${
//                 i === index ? "w-6 bg-red-600" : "w-2.5 bg-gray-300 hover:bg-gray-400"
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

// const Faq = () => {
//   const [open, setOpen] = useState<number | null>(0)

//   return (
//     <section className="bg-gray-50 py-20">
//       <div className="mx-auto max-w-2xl px-6">
//         <Reveal>
//           <h2 className="text-center text-3xl font-bold text-gray-900">
//             Frequently asked questions
//           </h2>
//         </Reveal>
//         <div className="mt-10 space-y-3">
//           {faqs.map((item, i) => {
//             const isOpen = open === i
//             return (
//               <div key={item.q} className="rounded-xl bg-white shadow-sm">
//                 <button
//                   onClick={() => setOpen(isOpen ? null : i)}
//                   aria-expanded={isOpen}
//                   className="flex w-full items-center justify-between px-5 py-4 text-left font-medium text-gray-900"
//                 >
//                   {item.q}
//                   <span
//                     className={`ml-4 text-red-600 transition-transform ${
//                       isOpen ? "rotate-45" : ""
//                     }`}
//                   >
//                     +
//                   </span>
//                 </button>
//                 <div
//                   className={`grid transition-all duration-300 ${
//                     isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
//                   }`}
//                 >
//                   <p className="overflow-hidden px-5 text-gray-600">
//                     <span className="block pb-4">{item.a}</span>
//                   </p>
//                 </div>
//               </div>
//             )
//           })}
//         </div>
//       </div>
//     </section>
//   )
// }

// const Cta = ({ isAuthenticated }: HomeProps) => (
//   <section className="bg-red-600 py-16 text-center text-white">
//     <Reveal>
//       <h2 className="text-3xl font-bold">Own a restaurant?</h2>
//       <p className="mt-2 text-white/90">
//         Fill more tables and manage bookings effortlessly.
//       </p>
//       <a
//         href={isAuthenticated ? "/dashboard" : "/signup?role=restaurant"}
//         className="mt-6 inline-block rounded-xl bg-white px-8 py-3 font-semibold text-red-600 shadow-lg transition hover:-translate-y-0.5"
//       >
//         {isAuthenticated ? "Open dashboard" : "List your restaurant"}
//       </a>
//     </Reveal>
//   </section>
// )

// const Footer = () => {
//   const [email, setEmail] = useState("")
//   const [subscribed, setSubscribed] = useState(false)

//   const handleSubscribe = (e: FormEvent) => {
//     e.preventDefault()
//     if (!email.trim()) return
//     // TODO: send `email` to your backend / newsletter provider
//     setSubscribed(true)
//     setEmail("")
//   }

//   return (
//     <footer className="bg-gray-900 text-gray-300">
//       <div className="mx-auto grid max-w-5xl gap-10 px-6 py-14 md:grid-cols-5">
//         <div className="md:col-span-2">
//           <p className="text-xl font-bold text-white">🍴 {BRAND}</p>
//           <p className="mt-2 text-sm text-gray-400">
//             Great meals start with a great reservation. Get dining deals and new
//             restaurant alerts in your inbox.
//           </p>

//           <form onSubmit={handleSubscribe} className="mt-5 flex gap-2">
//             <input
//               type="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="you@example.com"
//               aria-label="Email address"
//               className="w-full rounded-lg bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-red-500"
//             />
//             <button
//               type="submit"
//               className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-500"
//             >
//               Subscribe
//             </button>
//           </form>
//           {subscribed && (
//             <p className="mt-2 text-sm text-green-400">Thanks for subscribing! 🎉</p>
//           )}
//         </div>

//         {footerLinks.map((col) => (
//           <div key={col.heading}>
//             <p className="font-semibold text-white">{col.heading}</p>
//             <ul className="mt-3 space-y-2 text-sm">
//               {col.links.map((l) => (
//                 <li key={l}>
//                   <a href="#" className="transition hover:text-white">
//                     {l}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         ))}
//       </div>
//       <div className="border-t border-gray-800 py-5 text-center text-sm text-gray-500">
//         © {new Date().getFullYear()} {BRAND}. All rights reserved.
//       </div>
//     </footer>
//   )
// }

/* ----------------------------- Page ----------------------------- */

const Home = ({ isAuthenticated }: HomeProps) => {
  return (
    <>
      <NavBar isAuthenticated={isAuthenticated} />
      <main>

        <Hero isAuthenticated={isAuthenticated} />
        <Cuisines />
        <Stats />
        <HowItWorks />
        <Testimonials />
        <Faq />
        <Cta isAuthenticated={isAuthenticated} />
      </main>
      <Footer />
    </>
  )
}

export default Home