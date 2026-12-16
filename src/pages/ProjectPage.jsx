import { Link, useParams } from 'react-router-dom'
import { projects, typeLabels } from '../data/projects.js'
import NotFound from './NotFound.jsx'
import YouTube from '../components/Youtube.jsx'

export default function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1) return <NotFound />

  const project = projects[index]
  // wraps around at both ends
  const previous = projects.at(index - 1)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="panel project">
      <Link to="/projects" className="back">← Portfolio</Link>
      <h1>{project.title}</h1>
      <p className="lead">{typeLabels[project.type]}</p>
            {project.youtube ? (
        <YouTube key={project.slug} id={project.youtube} title={project.title} />
      ) : (
        <div className="thumb wide">
          <img src={project.thumbnail} alt={`${project.title} cover`} />
        </div>
      )}

      {project.description.map((text) => (
        <p key={text}>{text}</p>
      ))}

      <ul className="tags" aria-label="Tools used">
        {project.tools.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>

      {project.links.length > 0 && (
        <div className="actions">
          {project.links.map((link) => (
            <a key={link.label} className="button" href={link.href} target="_blank" rel="noreferrer">
              {link.label} →
            </a>
          ))}
        </div>
      )}

      <div className="gallery">
        {project.gallery.map((src, i) => (
          <div className="thumb" key={src}>
            <img src={src} alt={`${project.title} detail ${i + 1}`} loading="lazy" />
          </div>
        ))}
      </div>

      <nav className="pager" aria-label="More projects">
        <Link to={`/projects/${previous.slug}`} className="pill">← {previous.title}</Link>
        <Link to={`/projects/${next.slug}`} className="pill">{next.title} →</Link>
      </nav>
    </article>
  )
}
