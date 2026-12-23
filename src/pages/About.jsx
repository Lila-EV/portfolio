import { site } from '../data/site.js'

export default function About() {
  return (
    <>
      <section className="panel about-intro">
        <div className="thumb portrait">
          <img src={site.portrait} alt="A headshot of Lila" />
        </div>
        <div>
          <h1>About</h1>
          {site.bio.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Want to see what I'm up to?</h2>
        <h2>Let's connect!</h2>
        <div className="actions">
          {site.links.map((link) => (
            <a key={link.label} className="button button-light" href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Skills &amp; Tools</h2>
        <ul className="tags">
          {site.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </>
  )
}
