import ProjectCard from '../components/ProjectCard'
import { PROJECTS_DATA, PROJECTS_SECTION } from '../data/portfolioData'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{PROJECTS_SECTION.eyebrow}</span>
          <h2 className="section-title">{PROJECTS_SECTION.title}</h2>
          <p className="section-subtitle">{PROJECTS_SECTION.subtitle}</p>
        </div>

        <div className="grid grid-3 projects-grid">
          {PROJECTS_DATA.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
