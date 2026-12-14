const qualities = [
  {
    title: 'Detail-Obsessed',
    text: 'I don\u2019t miss details. Every task is double-checked before it reaches you.',
  },
  {
    title: 'Quality Over Speed',
    text: 'I take my time on tasks so the output stays accurate and consistent.',
  },
  {
    title: 'Everything Documented',
    text: 'Processes, updates, and decisions are written down so anyone can pick up where I left off.',
  },
  {
    title: 'Organized Workspace',
    text: 'Your data, files, and tools stay structured, labeled, and easy to find.',
  },
]

export default function Qualities() {
  return (
    <section className="container section qualities">
      <p className="label">How I Work</p>
      <h2>What you can expect from me</h2>
      <div className="qualities__grid">
        {qualities.map((q, i) => (
          <article className="qualities__card" key={q.title}>
            <span className="qualities__num">0{i + 1}</span>
            <h3>{q.title}</h3>
            <p className="muted">{q.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}