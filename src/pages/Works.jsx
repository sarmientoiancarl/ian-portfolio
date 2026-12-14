import { Link } from 'react-router-dom'
import { workRows, featuredWorks } from '../data/works'

export default function Works() {
  return (
    <>
      <section className="container page-intro">
        <p className="label">Works</p>
        <h1>What I do, and how it looks in practice.</h1>
        <p className="muted page-intro__text">
          A quick overview of the work I handle, followed by real examples from
          the tools I use every day.
        </p>
      </section>

      <section className="container section works">
        <p className="label">Overview</p>
        <h2>What I do</h2>
        <div className="works-table-wrap">
          <table className="works-table">
            <thead>
              <tr>
                <th>Work</th>
                <th>What it involves</th>
                <th>Tools</th>
              </tr>
            </thead>
            <tbody>
              {workRows.map((r) => (
                <tr key={r.task}>
                  <td data-label="Work">{r.task}</td>
                  <td data-label="What it involves" className="muted">
                    {r.details}
                  </td>
                  <td data-label="Tools">{r.tools}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="container section works">
        <p className="label">Featured Work</p>
        <h2>Examples from my workspace</h2>
        <div className="works__list">
          {featuredWorks.map((w) => (
            <article className="works__item" key={w.title}>
              <img
                className="works__img"
                src={w.image}
                alt={w.alt}
                loading="lazy"
              />
              <div className="works__body">
                <span className="works__tool">{w.tool}</span>
                <h3>{w.title}</h3>
                <p className="muted">{w.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section cta">
        <h2>Want this kind of support?</h2>
        <Link to="/contact" className="btn btn--primary">
          Let’s work together
        </Link>
      </section>
    </>
  )
}