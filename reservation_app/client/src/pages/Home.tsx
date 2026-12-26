
import { NavBar } from "../components/ui/NavBar"
import { Cuisines } from "../components/restaurants/Cuisines"
import Footer from "../components/ui/Footer"
import { Hero } from "../components/Hero"
import { Stats } from "../components/restaurants/Stats"
import { Testimonials } from "../components/Testimonial"
import { Faq } from "../components/Faq"
import { Cta } from "../components/Cta"
import { HowItWorks } from "../components/restaurants/HowItWorks"
import type { HomeProps } from "../types/types"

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