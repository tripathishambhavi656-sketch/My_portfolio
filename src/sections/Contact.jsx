import { useState } from 'react'
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  GitBranch,
  Mail,
  Terminal,
} from 'lucide-react'
import { CONTACT_SECTION, SOCIAL_LINKS } from '../data/portfolioData'
import './Contact.css'

const PROFILE_ICONS = {
  GitHub: GitBranch,
  LinkedIn: Briefcase,
  LeetCode: Code2,
  Codeforces: Terminal,
}

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_SECTION.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{CONTACT_SECTION.eyebrow}</span>
          <h2 className="section-title">{CONTACT_SECTION.title}</h2>
          <p className="section-subtitle">{CONTACT_SECTION.subtitle}</p>
        </div>

        <div className="contact-grid">
          <article className="card contact-email-card">
            <div className="contact-card-head">
              <span className="contact-icon" aria-hidden="true">
                <Mail size={18} />
              </span>
              <span className="contact-card-label">Direct Email</span>
            </div>

            <a
              href={CONTACT_SECTION.mailto}
              className="contact-email-address"
              aria-label={`Send email to ${CONTACT_SECTION.email}`}
            >
              {CONTACT_SECTION.email}
            </a>

            <div className="contact-actions">
              <a
                href={CONTACT_SECTION.mailto}
                className="btn btn-primary"
                aria-label="Open default email client to send a message"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </button>
            </div>

            <span className="sr-live" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>
          </article>

          <aside className="card contact-profiles-card" aria-label="Online profiles">
            <h3 className="contact-profiles-title">Profiles &amp; Coding Platforms</h3>
            <ul className="contact-profile-list">
              {SOCIAL_LINKS.map((profile) => {
                const Icon = PROFILE_ICONS[profile.name]
                return (
                  <li key={profile.name}>
                    <a
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-profile-link"
                      aria-label={profile.ariaLabel}
                    >
                      <span className="contact-profile-left">
                        {Icon && <Icon size={17} aria-hidden="true" />}
                        <span>{profile.name}</span>
                      </span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
