import { Link, NavLink } from 'react-router-dom'
import { site } from '../data/site.js'
import './Header.css'

export default function Header() {
  return (
    <header className="header panel">
      <Link to="/" className="brand">
        <img src="favicon.svg" alt="" width="44" height="44" />
        <span>
          <strong>{site.name}</strong>
          <small>{site.tagline}</small>
        </span>
      </Link>
      <nav aria-label="Main">
        <NavLink to="/" end className="pill">Home</NavLink>
        <NavLink to="/projects" className="pill">Projects</NavLink>
        <NavLink to="/about" className="pill">About</NavLink>
      </nav>
    </header>
  )
}
