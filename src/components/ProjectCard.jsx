import { Link } from 'react-router-dom'
import { typeLabels } from '../data/projects.js'

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="card">
      <div className="thumb">
        <img src={project.thumbnail} alt="" loading="lazy" />
      </div>
      <div className="card-info">
        <span className="card-text">
          <strong>{project.title}</strong>
          <small>{typeLabels[project.type]}</small>
        </span>
        <span className="card-arrow" aria-hidden="true">→</span>
      </div>
    </Link>
  )
}
