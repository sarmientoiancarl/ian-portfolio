import Hero from '../components/Hero'
import Stats from '../components/Stats'
import About from '../components/About'
import Qualities from '../components/Qualities'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Qualities />
      {/* Testimonials and Skills Summary come next */}
    </>
  )
}