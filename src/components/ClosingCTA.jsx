import { Link } from 'react-router-dom'

export default function ClosingCTA() {
  return (
    <section className="container section cta">
      <p className="label">Get in touch</p>
      <h2>Ready to hand off the admin work?</h2>
      <Link to="/contact" className="btn btn--primary">
        Let’s work together
      </Link>
    </section>
  )
}