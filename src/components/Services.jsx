import { services } from '../data/skills'

export default function Services() {
  return (
    <section className="container section services">
      <p className="label">Services</p>
      <h2>What I can do for you</h2>
      <ul className="services__list">
        {services.map((s, i) => (
          <li className="services__item" key={s.title}>
            <span className="services__num">0{i + 1}</span>
            <h3>{s.title}</h3>
            <p className="muted">{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}