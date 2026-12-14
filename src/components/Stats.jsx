const stats = [
  { value: '85', label: 'Average WPM' },
  { value: 'C1', label: 'CEFR English Level' },
  { value: '2025', label: 'In the VA industry since' },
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
          <p className="stats__value stats__value--text">AI-assisted</p>
          <p className="stats__label">
            I use AI at every step to keep my work consistent and high quality.
          </p>
        </div>
      </div>
    </section>
  )
}