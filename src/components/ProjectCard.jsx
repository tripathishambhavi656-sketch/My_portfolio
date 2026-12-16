import { ExternalLink, GitBranch } from 'lucide-react'
import './ProjectCard.css'

export default function ProjectCard({ project }) {
  return (
    <article
      className={`card project-card${project.featured ? ' project-card-featured' : ''}`}
    >
      <div className="project-card-top">
        <span className="project-subtitle">{project.subtitle}</span>
        {project.featured && (
          <span className="badge badge-accent project-featured-badge">
            Featured
          </span>
        )}
      </div>

      <h3 className="project-title">{project.title}</h3>

      <p className="project-description">{project.description}</p>

      <ul
        className="tag-list project-tech-list"
        aria-label={`${project.title} technologies`}
      >
        {project.technologies.map((tech) => (
          <li key={tech} className="badge">
            {tech}
          </li>
        ))}
      </ul>

      <div className="project-links">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link project-link-primary"
          aria-label={`Open live demo for ${project.title}`}
        >
          <ExternalLink size={15} aria-hidden="true" />
          <span>Live Demo</span>
        </a>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
          aria-label={`View GitHub repository for ${project.title}`}
        >
          <GitBranch size={15} aria-hidden="true" />
          <span>GitHub</span>
        </a>
      </div>
    </article>
  )
}
