import { useState } from 'react'
import { contact } from '../data/contact'
import CalendlyButton from '../components/CalendlyButton'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const hasFormspree = Boolean(contact.formspreeId)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // Fallback: open the visitor's email app until Formspree is set up
    if (!hasFormspree) {
      const subject = encodeURIComponent(`Inquiry from ${data.get('name')}`)
      const body = encodeURIComponent(
        `${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`
      )
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        form.reset()
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <section className="container page-intro">
        <p className="label">Contact</p>
        <h1>Let’s talk about your business.</h1>
        <p className="muted page-intro__text">
          Tell me what you need help with and I’ll get back to you. Prefer a
          call? Book a quick intro below.
        </p>
      </section>

      <section className="container section contact">
        <div className="contact__grid">
          <div className="contact__info">
            <dl className="contact__list">
              <div className="contact__item">
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </dd>
              </div>
              <div className="contact__item">
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${contact.phoneLink}`}>{contact.phone}</a>
                </dd>
              </div>
              <div className="contact__item">
                <dt>Country</dt>
                <dd>{contact.country}</dd>
              </div>
            </dl>

            {contact.calendlyUrl && (
              <CalendlyButton
                url={contact.calendlyUrl}
                className="btn btn--ghost contact__book"
              >
                Book an intro call
              </CalendlyButton>
            )}
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required autoComplete="name" />
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" />
            </div>

            <div className="field">
              <label htmlFor="message">How can I help?</label>
              <textarea id="message" name="message" rows="6" required />
            </div>

            {/* Spam trap: real visitors never see or fill this */}
            <input
              type="text"
              name="_gotcha"
              tabIndex="-1"
              autoComplete="off"
              className="field__trap"
              aria-hidden="true"
            />

            <button
              type="submit"
              className="btn btn--primary"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>

            {status === 'success' && (
              <p className="form-status" role="status">
                Thank you! Your message was sent. I’ll reply soon.
              </p>
            )}
            {status === 'error' && (
              <p className="form-status form-status--error" role="alert">
                Something went wrong. Please try again or email me directly.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  )
}