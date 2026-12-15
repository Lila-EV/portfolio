import ProjectCard from './ProjectCard.jsx'
import './ProjectGrid.css'

export default function ProjectGrid({ projects }) {
  return (
    <ul className="grid">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  )
}
