import { Award, GraduationCap, Layers } from 'lucide-react'
import { ABOUT_DATA } from '../data/portfolioData'
import './About.css'

const HIGHLIGHT_ICONS = {
  Education: GraduationCap,
  'Academic Standing': Award,
  'Engineering Focus': Layers,
}

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{ABOUT_DATA.eyebrow}</span>
          <h2 className="section-title">{ABOUT_DATA.title}</h2>
        </div>

        <div className="about-grid">
          <div className="about-prose">
            {ABOUT_DATA.paragraphs.map((paragraph, index) => (
              <p key={index} className="about-paragraph">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="card about-summary" aria-label="Academic and engineering summary">
            <ul className="about-highlights">
              {ABOUT_DATA.highlights.map((item) => {
                const Icon = HIGHLIGHT_ICONS[item.label]
                return (
                  <li key={item.label} className="about-highlight-item">
                    <div className="about-highlight-icon" aria-hidden="true">
                      {Icon && <Icon size={18} />}
                    </div>
                    <div className="about-highlight-body">
                      <span className="about-highlight-label">{item.label}</span>
                      <strong className="about-highlight-value">{item.value}</strong>
                      <span className="about-highlight-detail">{item.detail}</span>
                    </div>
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
