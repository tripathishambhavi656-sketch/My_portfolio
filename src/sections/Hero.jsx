import { ArrowRight, Briefcase, Code2, Download, GitBranch, Terminal } from 'lucide-react'
import { HERO_DATA, SOCIAL_LINKS } from '../data/portfolioData'
import './Hero.css'

const SOCIAL_ICON_MAP = {
  GitHub: GitBranch,
  LinkedIn: Briefcase,
  LeetCode: Code2,
  Codeforces: Terminal,
}

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-status">
            <span className="hero-status-dot" aria-hidden="true" />
            <span>{HERO_DATA.status}</span>
          </div>

          <div className="hero-identity">
            <span className="hero-greeting">{HERO_DATA.greeting}</span>
            <p className="hero-name">{HERO_DATA.name}</p>
          </div>

          <h1 className="hero-headline">
            {HERO_DATA.headlineStart}{' '}
            <span className="hero-headline-accent">{HERO_DATA.headlineAccent}</span>
          </h1>

          <p className="hero-description">{HERO_DATA.description}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary hero-btn">
              <span>View My Work</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            {HERO_DATA.resumePath ? (
              <a
                href={HERO_DATA.resumePath}
                download="Shambhavi_Tripathi_Resume.pdf"
                className="btn btn-secondary hero-btn"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-secondary hero-btn hero-btn-disabled"
                disabled
                title="Resume PDF not yet added to the project"
                aria-label="Download Resume (PDF file required)"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            )}
          </div>

          <div className="hero-socials">
            <span className="hero-socials-label">Profiles</span>
            <ul className="hero-social-list" aria-label="Social and coding profiles">
              {SOCIAL_LINKS.map((profile) => {
                const Icon = SOCIAL_ICON_MAP[profile.name]
                return (
                  <li key={profile.name}>
                    <a
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hero-social-link"
                      aria-label={profile.ariaLabel}
                      title={profile.name}
                    >
                      {Icon && <Icon size={18} aria-hidden="true" />}
                      <span className="hero-social-name">{profile.name}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
