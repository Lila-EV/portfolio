import { site } from '../data/site.js'

export default function About() {
  return (
    <>
      <section className="panel about-intro">
        <div className="thumb portrait">
          <img src={site.portrait} alt="Placeholder portrait" />
        </div>
        <div>
          <h1>About Me</h1>
          {site.bio.map((text) => (
            <p key={text}>{text}</p>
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

      <section className="panel">
        <h2>Let's connect!</h2>
        <p>Click on the links below!</p>
        <div className="actions">
          {site.links.map((link) => (
            <a key={link.label} className="button button-light" href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      </section>
    </>
  )
}
