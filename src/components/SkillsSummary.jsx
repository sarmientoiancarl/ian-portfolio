import { Link } from 'react-router-dom'
import { services, toolGroups } from '../data/skills'

const featuredTools = toolGroups.flatMap((g) => g.tools)

export default function SkillsSummary() {
  return (
    <section className="container section summary">
      <p className="label">Skills Summary</p>
      <h2>What I can handle for you</h2>

      <div className="summary__grid">
        <div className="summary__col">
          <h3 className="summary__heading">Services</h3>
          <ul className="summary__services">
            {services.map((s) => (
              <li key={s.title}>{s.title}</li>
            ))}
          </ul>
        </div>

        <div className="summary__col">
          <h3 className="summary__heading">Tools</h3>
          <ul className="summary__tools">
            {featuredTools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>

      <Link to="/skills" className="btn btn--ghost">
        See all skills
      </Link>
    </section>
  )
}