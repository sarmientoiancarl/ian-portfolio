const facts = [
  { label: 'Role', value: 'Executive Assistant' },
  { label: 'Based in', value: 'Calamba, Laguna, Philippines' },
  { label: 'Experience', value: 'Virtual Assistant since 2025' },
  { label: 'Education', value: 'BSIT, Web and Mobile App Development' },
  { label: 'Languages', value: 'English (C1), Filipino/Tagalog (Native)' },
]

export default function About() {
  return (
    <section className="container section about" id="about">
      <p className="label">About Me</p>
      <div className="about__grid">
        <div className="about__text">
          <h2>Reliable support, so you can focus on the work that matters.</h2>
          <p className="muted">
            I'm Ian Carl Sarmiento, an Executive Assistant based in the
            Philippines. Since 2025, I've worked as a virtual assistant,
            handling calendars, inboxes, scheduling, data, and email
            campaigns for my clients.
          </p>
          <p className="muted">
            I take my time on every task to keep the quality consistent, I
            document what I do, and I keep files and workspaces organized so
            nothing gets lost. My background in web and mobile app development
            also helps me pick up new tools quickly.
          </p>
          <a
            href={`${import.meta.env.BASE_URL}Sarmiento_Ian_Carl-CV.pdf`}
            className="btn btn--ghost about__cv"
            download
          >
            Download CV
          </a>
        </div>

        <dl className="about__facts">
          {facts.map((f) => (
            <div className="about__fact" key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}