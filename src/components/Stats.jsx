import CountUp from './CountUp'

const stats = [
  { value: <CountUp to={85} />, label: 'Avg. WPM' },
  { value: 'C1', label: 'CEFR English' },
  { value: <CountUp from={2000} to={2025} />, label: 'In VA since' },
]

export default function Stats() {
  return (
    <section className="container stats">
      <div className="stats__grid">
        {stats.map((s) => (
          <div className="stats__item" key={s.label}>
            <p className="stats__value">{s.value}</p>
            <p className="stats__label">{s.label}</p>
          </div>
        ))}
        <div className="stats__item stats__item--ai">
          <p className="stats__value">AI-assisted</p>
          <p className="stats__label">
            AI at every step for consistent, quality work.
          </p>
        </div>
      </div>
    </section>
  )
}