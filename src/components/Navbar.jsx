import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/portfolioData'
import './Navbar.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#home')

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const handleNavClick = (href) => {
    setActiveHref(href)
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container nav-container">
        <a
          href="#home"
          className="nav-brand"
          onClick={() => handleNavClick('#home')}
        >
          <span className="nav-brand-mark" aria-hidden="true">
            ST
          </span>
          <span className="nav-brand-name">Shambhavi Tripathi</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`nav-link${activeHref === item.href ? ' is-active' : ''}`}
                  aria-current={activeHref === item.href ? 'page' : undefined}
                  onClick={() => handleNavClick(item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          className="nav-mobile"
          aria-label="Mobile navigation"
        >
          <ul className="container nav-mobile-list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`nav-mobile-link${activeHref === item.href ? ' is-active' : ''}`}
                  aria-current={activeHref === item.href ? 'page' : undefined}
                  onClick={() => handleNavClick(item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
