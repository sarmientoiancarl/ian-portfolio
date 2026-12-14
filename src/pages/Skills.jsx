import { Link } from 'react-router-dom'
import Services from '../components/Services'
import Tools from '../components/Tools'
import Process from '../components/Process'

export default function Skills() {
  return (
    <>
      <section className="container page-intro">
        <p className="label">Skills</p>
        <h1>Skills built for Executive Assistant work.</h1>
        <p className="muted page-intro__text">
          Here is what I handle, the tools I use, and how I keep every task
          accurate and organized.
        </p>
      </section>

      <Services />
      <Tools />
      <Process />

      <section className="container section cta">
        <h2>Need this kind of support?</h2>
        <Link to="/contact" className="btn btn--primary">
          Let’s work together
        </Link>
      </section>
    </>
  )
}