import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="container hero">
      <p className="label">Executive Assistant • Philippines</p>
      <h1 className="hero__title">
        Need an Executive Assistant for your business?
      </h1>
      <p className="hero__text muted">
        I'm Ian Carl Sarmiento. I handle the admin work, from calendars and
        inboxes to data and email campaigns, so you can focus on running your
        business.
      </p>
      <div className="hero__actions">
        <Link to="/contact" className="btn btn--primary">
          Let's work together
        </Link>
        <Link to="/skills" className="btn btn--ghost">
          See what I do
        </Link>
      </div>
    </section>
  )
}