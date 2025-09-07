import { useEffect } from 'react'

export default function RevealOnScroll() {
  useEffect(() => {
    // init theme from storage or prefers-color-scheme
    const saved = (() => { try { return localStorage.getItem('theme') } catch { return null } })()
    if (saved) {
      document.documentElement.setAttribute('data-theme', saved)
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-theme', 'night')
    } else {
      document.documentElement.setAttribute('data-theme', 'sky')
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return null
}


