import { Award, Code2, ExternalLink, Rocket, Users } from 'lucide-react'
import {
  ACHIEVEMENTS_DATA,
  ACHIEVEMENTS_SECTION,
  CERTIFICATIONS_DATA,
} from '../data/portfolioData'
import './Achievements.css'

const ACHIEVEMENT_ICONS = {
  'competitive-programming': Code2,
  'technical-leadership': Users,
  'project-development': Rocket,
}

export default function Achievements() {
  return (
    <section id="achievements" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{ACHIEVEMENTS_SECTION.eyebrow}</span>
          <h2 className="section-title">{ACHIEVEMENTS_SECTION.title}</h2>
          <p className="section-subtitle">{ACHIEVEMENTS_SECTION.subtitle}</p>
        </div>

        <div className="achievements-blocks">
          <div className="achievements-group">
            <h3 className="achievements-group-title">Achievements</h3>
            <div className="grid grid-3">
              {ACHIEVEMENTS_DATA.map((item) => {
                const Icon = ACHIEVEMENT_ICONS[item.id]
                return (
                  <article key={item.id} className="card achievement-card">
                    <div className="achievement-card-head">
                      <span className="achievement-icon" aria-hidden="true">
                        {Icon && <Icon size={18} />}
                      </span>
                      <h4 className="achievement-title">{item.title}</h4>
                    </div>

                    <p className="achievement-description">{item.description}</p>

                    {item.links.length > 0 && (
                      <div className="achievement-links">
                        {item.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="achievement-link"
                            aria-label={`Open ${link.label}`}
                          >
                            <span>{link.label}</span>
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </div>

          <div className="achievements-group">
            <h3 className="achievements-group-title">Certifications</h3>
            <div className="grid grid-3">
              {CERTIFICATIONS_DATA.map((cert) => (
                <article key={cert.id} className="card certification-card">
                  <span className="achievement-icon" aria-hidden="true">
                    <Award size={18} />
                  </span>
                  <div className="certification-body">
                    <h4 className="certification-title">{cert.title}</h4>
                    {cert.issuer && (
                      <p className="certification-issuer">Issued by {cert.issuer}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
