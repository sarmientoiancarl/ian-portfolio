import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

const TARGETS = [
  '.hero > *',
  '.page-intro > *',
  '.section > .label',
  '.section > h2',
  '.section > .btn',
  '.stats__item',
  '.about__text > *',
  '.about__fact',
  '.qualities__card',
  '.testimonials__card',
  '.services__item',
  '.tools__group',
  '.process__step',
  '.summary__col',
  '.contact__item',
  '.contact__form',
  '.works-table-wrap',
  '.works__item',
].join(',')

export default function useScrollReveal() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (reduceMotion) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    const counts = new Map()
    document.querySelectorAll(TARGETS).forEach((el) => {
      const index = counts.get(el.parentElement) || 0
      counts.set(el.parentElement, index + 1)
      el.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 80}ms`)
      el.classList.add('reveal')
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [pathname])
}