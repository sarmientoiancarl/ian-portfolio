import Hero from '../components/Hero'
import Stats from '../components/Stats'
import About from '../components/About'
import Qualities from '../components/Qualities'
import Testimonials from '../components/Testimonials'
import SkillsSummary from '../components/SkillsSummary'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Qualities />
      <Testimonials />
      <SkillsSummary />
    </>
  )
}