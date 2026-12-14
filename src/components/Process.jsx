import { process } from '../data/skills'

export default function Process() {
  return (
    <section className="container section process">
      <p className="label">Process</p>
      <h2>How I work with clients</h2>
      <ol className="process__list">
        {process.map((p, i) => (
          <li className="process__step" key={p.title}>
            <span className="process__num">{i + 1}</span>
            <div>
              <h3>{p.title}</h3>
              <p className="muted">{p.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}