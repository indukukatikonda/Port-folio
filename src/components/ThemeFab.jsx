import { useEffect, useState } from 'react'

export default function ThemeFab() {
  const [theme, setTheme] = useState('sky')

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme') || 'sky'
    setTheme(current)
  }, [])

  const toggle = () => {
    const current = document.documentElement.getAttribute('data-theme') || 'sky'
    const next = current === 'sky' ? 'night' : 'sky'
    document.documentElement.setAttribute('data-theme', next)
    try { localStorage.setItem('theme', next) } catch {}
    setTheme(next)
  }

  return (
    <button className="theme-fab" aria-label="Toggle theme" onClick={toggle} title={`Switch to ${theme === 'sky' ? 'Night' : 'Sky'} mode`}>
      {theme === 'sky' ? '🌙' : '☀️'}
    </button>
  )
}


