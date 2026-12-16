import { Briefcase, Calendar } from 'lucide-react'
import { EXPERIENCE_DATA, EXPERIENCE_SECTION } from '../data/portfolioData'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{EXPERIENCE_SECTION.eyebrow}</span>
          <h2 className="section-title">{EXPERIENCE_SECTION.title}</h2>
          <p className="section-subtitle">{EXPERIENCE_SECTION.subtitle}</p>
        </div>

        <ol className="experience-timeline" aria-label="Professional experience timeline">
          {EXPERIENCE_DATA.map((item) => (
            <li key={item.id} className="experience-item">
              <div className="experience-marker" aria-hidden="true" />
              <article className="card experience-card">
                <div className="experience-header">
                  <div className="experience-heading">
                    <h3 className="experience-role">{item.role}</h3>
                    <p className="experience-org">
                      <Briefcase size={15} aria-hidden="true" />
                      <span>{item.organization}</span>
                    </p>
                  </div>

                  <span className="badge experience-duration">
                    <Calendar size={13} aria-hidden="true" />
                    <span>{item.duration}</span>
                  </span>
                </div>

                <p className="experience-description">{item.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
