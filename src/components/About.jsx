import { config } from '../config'

export default function About() {
  return (
    <section id="about">
      <h2>About</h2>
      {config.about.map((p, i) => (
        <p key={i} className="about-text">{p}</p>
      ))}
      {config.links.length > 0 && (
        <div className="links">
          {config.links.map((l) => (
            <a key={l.href} className="btn" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
          ))}
        </div>
      )}
    </section>
  )
}
