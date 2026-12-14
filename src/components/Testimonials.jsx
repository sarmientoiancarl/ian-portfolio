import { testimonials } from '../data/testimonials'

export default function Testimonials() {
  return (
    <section className="container section testimonials">
      <p className="label">Testimonials</p>
      <h2>What clients say</h2>
      <div className="testimonials__grid">
        {testimonials.map((t, i) => (
          <figure className="testimonials__card" key={i}>
            {t.placeholder && (
              <span className="testimonials__tag">Placeholder</span>
            )}
            <span className="testimonials__mark" aria-hidden="true">
              “
            </span>
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <strong>{t.name}</strong>
              <span className="muted">{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}