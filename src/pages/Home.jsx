import { Link } from 'react-router-dom'
import ProjectGrid from '../components/ProjectGrid.jsx'
import { projects } from '../data/projects.js'
import { site } from '../data/site.js'

const featured = projects.filter((project) => project.featured).slice(0, 6)

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Hi, I'm {site.name}</h1>
          <p className="lead">{site.heroLine}</p>
          <p>{site.heroText}</p>
          <Link to="/projects" className="button button-light">Explore My Work →</Link>
        </div>
        <div className="thumb portrait">
          <img src={site.portrait} alt="Placeholder portrait" />
        </div>
      </section>

      <section className="panel">
        <div className="section-head">
          <div>
            <h2>Featured Projects</h2>
            <p>A selection of creative and web app work.</p>
          </div>
          <Link to="/projects" className="button button-light">View All →</Link>
        </div>
        <ProjectGrid projects={featured} />
      </section>
    </>
  )
}
