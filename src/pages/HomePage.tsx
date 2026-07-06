import { Hero } from '../components/sections/Hero'
import { Stats } from '../components/sections/Stats'
import { Features } from '../components/sections/Features'
import { Products } from '../components/sections/Products'
import { Partners } from '../components/sections/Partners'
import { About } from '../components/sections/About'
import { Testimonials } from '../components/sections/Testimonials'
import { FAQ } from '../components/sections/FAQ'
import { CTA } from '../components/sections/CTA'

export function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <Products />
      <Partners />
      <About />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  )
}
