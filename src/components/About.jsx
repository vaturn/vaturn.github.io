import { config } from '../config'

export default function About() {
  return (
    <section className="row" id="about">
      <h2 className="label">About</h2>
      <div>
        {config.about.map((p, i) => (
          <p key={i} className="lead">{p}</p>
        ))}
        {config.links.length > 0 && (
          <p className="links">
            {config.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>
            ))}
          </p>
        )}
      </div>
    </section>
  )
}
