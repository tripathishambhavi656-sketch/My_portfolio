import { Code2, Cpu, Database, Layout, Server, Wrench } from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/portfolioData'
import './Skills.css'

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  'core-cs': Cpu,
  tools: Wrench,
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Technical Stack</span>
          <h2 className="section-title">Technologies &amp; Tools</h2>
          <p className="section-subtitle">
            Core languages, frameworks, database technologies, and computer
            science fundamentals I work with.
          </p>
        </div>

        <div className="grid grid-3 skills-grid">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id]
            return (
              <article key={category.id} className="card skill-card">
                <div className="skill-card-header">
                  <span className="skill-card-icon" aria-hidden="true">
                    {Icon && <Icon size={18} />}
                  </span>
                  <h3 className="skill-card-title">{category.title}</h3>
                </div>

                <ul className="tag-list" aria-label={`${category.title} skills`}>
                  {category.items.map((skill) => (
                    <li key={skill} className="badge skill-badge">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
