import { toolGroups } from '../data/skills'

export default function Tools() {
  return (
    <section className="container section tools">
      <p className="label">Tools</p>
      <h2>Software I work with</h2>
      <div className="tools__grid">
        {toolGroups.map((g) => (
          <div className="tools__group" key={g.group}>
            <h3>{g.group}</h3>
            <ul>
              {g.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}