import Hero from '../components/Hero'
import Stats from '../components/Stats'
import About from '../components/About'
import Qualities from '../components/Qualities'
import Testimonials from '../components/Testimonials'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Qualities />
      <Testimonials />
      {/* Skills Summary comes next */}
    </>
  )
}