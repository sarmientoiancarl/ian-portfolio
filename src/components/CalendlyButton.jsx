const SCRIPT_SRC = 'https://assets.calendly.com/assets/external/widget.js'
const CSS_HREF = 'https://assets.calendly.com/assets/external/widget.css'

function loadCalendly() {
  return new Promise((resolve, reject) => {
    if (window.Calendly) return resolve()

    if (!document.querySelector(`link[href="${CSS_HREF}"]`)) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = CSS_HREF
      document.head.appendChild(link)
    }

    let script = document.querySelector(`script[src="${SCRIPT_SRC}"]`)
    if (!script) {
      script = document.createElement('script')
      script.src = SCRIPT_SRC
      script.async = true
      document.body.appendChild(script)
    }
    script.addEventListener('load', resolve)
    script.addEventListener('error', reject)
  })
}

export default function CalendlyButton({ url, className = '', children }) {
  const preload = () => {
    loadCalendly().catch(() => {})
  }

  const openPopup = async (e) => {
    e.preventDefault()
    try {
      await loadCalendly()
      window.Calendly.initPopupWidget({ url })
    } catch {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <a
      href={url}
      className={className}
      onClick={openPopup}
      onMouseEnter={preload}
      onFocus={preload}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  )
}