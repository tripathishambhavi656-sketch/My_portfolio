import { ArrowUp, Briefcase, Code2, GitBranch, Terminal } from 'lucide-react'
import { FOOTER_DATA, NAV_LINKS, SOCIAL_LINKS } from '../data/portfolioData'
import './Footer.css'

const SOCIAL_ICONS = {
  GitHub: GitBranch,
  LinkedIn: Briefcase,
  LeetCode: Code2,
  Codeforces: Terminal,
}

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-name">
              {FOOTER_DATA.name}
            </a>
            <p className="footer-tagline">{FOOTER_DATA.tagline}</p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <ul className="footer-nav-list">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer-nav-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#home"
            className="footer-top-link"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {CURRENT_YEAR} {FOOTER_DATA.name}. All rights reserved.
          </p>

          <ul className="footer-social-list" aria-label="Social links">
            {SOCIAL_LINKS.map((profile) => {
              const Icon = SOCIAL_ICONS[profile.name]
              return (
                <li key={profile.name}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-link"
                    aria-label={profile.ariaLabel}
                    title={profile.name}
                  >
                    {Icon && <Icon size={16} aria-hidden="true" />}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </footer>
  )
}
