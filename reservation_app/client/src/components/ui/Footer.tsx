import { useState, type FormEvent } from "react"

import {BRAND,footerLinks} from "../../data/landing-page-data"
const Footer = () => {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    // TODO: send `email` to your backend / newsletter provider
    setSubscribed(true)
    setEmail("")
  }

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-14 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="text-xl font-bold text-white">🍴 {BRAND}</p>
          <p className="mt-2 text-sm text-gray-400">
            Great meals start with a great reservation. Get dining deals and new
            restaurant alerts in your inbox.
          </p>

          <form onSubmit={handleSubscribe} className="mt-5 flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-label="Email address"
              className="w-full rounded-lg bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-red-500"
            />
            <button
              type="submit"
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-500"
            >
              Subscribe
            </button>
          </form>
          {subscribed && (
            <p className="mt-2 text-sm text-green-400">Thanks for subscribing! 🎉</p>
          )}
        </div>

        {footerLinks.map((col) => (
          <div key={col.heading}>
            <p className="font-semibold text-white">{col.heading}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="transition hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-800 py-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} {BRAND}. All rights reserved.
      </div>
    </footer>
  )
}
export default Footer;