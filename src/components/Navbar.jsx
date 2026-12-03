import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const NAV_LINKS = [
  { label: 'Projects', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  // Always returns home AND scrolls smoothly to the top
  const handleHomeClick = () => {
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Works reliably whether you are on Home or on a Project Detail page
  const handleSectionClick = (sectionId) => {
    setMobileOpen(false)
    const scrollToEl = () => {
      const el = document.getElementById(sectionId)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(scrollToEl, 100)
    } else {
      scrollToEl()
    }
  }

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 88%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Hand-drawn boxed AS Monogram (Home Button) */}
        <button
          type="button"
          onClick={handleHomeClick}
          className="group relative flex cursor-pointer items-center"
          aria-label="Go to Home"
        >
          <svg
            width="44"
            height="36"
            viewBox="0 0 44 36"
            fill="none"
            className="transition-transform duration-200 group-hover:-rotate-2"
          >
            <path
              d="M3 5.5C12 4.2 31 3.8 40.5 4.8C41.2 12 41.5 24 40.2 31.5C30 32.3 13 32.8 3.5 31.2C2.6 23 2.5 13 3 5.5Z"
              stroke="var(--text-primary)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <text
              x="22"
              y="23"
              textAnchor="middle"
              fill="var(--text-primary)"
              className="font-display text-[15px] font-bold tracking-tight"
            >
              AS
            </text>
          </svg>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleSectionClick(item.id)}
              className="cursor-pointer text-sm font-medium transition-opacity duration-200 hover:opacity-100"
              style={{ color: 'var(--text-secondary)' }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Controls: Theme Toggle + Contact CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex cursor-pointer items-center gap-2.5 rounded-full border px-3 py-1.5 font-mono text-xs transition-colors duration-200"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--text-primary)',
            }}
            aria-label="Toggle Light and Dark Theme"
          >
            <span>{theme === 'light' ? 'Sketch' : 'Olive'}</span>
            <span
              className="relative inline-flex h-4 w-8 items-center rounded-full transition-colors duration-300"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <span
                className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform duration-300 ${
                  theme === 'dark' ? 'translate-x-4.5' : 'translate-x-0.5'
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSectionClick('contact')}
            className="cursor-pointer rounded-md px-4 py-2 text-sm font-medium transition-opacity duration-200 hover:opacity-90"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-text)',
            }}
          >
            Contact
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border px-2.5 py-1 font-mono text-[11px]"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'light' ? 'Sketch' : 'Olive'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            style={{ color: 'var(--text-primary)' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className="border-t px-6 py-4 md:hidden"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
        >
          <div className="flex flex-col items-start gap-4">
            {NAV_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSectionClick(item.id)}
                className="text-sm font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleSectionClick('contact')}
              className="rounded-md px-4 py-2 text-sm font-medium"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-text)',
              }}
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  )
}