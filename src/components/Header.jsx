import { config } from '../config'

export default function Header() {
  return (
    <>
      <header className="topbar">
        <a href="#top" className="wordmark">{config.name}</a>
        <nav>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href={`https://github.com/${config.githubUsername}`} target="_blank" rel="noreferrer">GitHub ↗</a>
        </nav>
      </header>

      <section className="intro" id="top">
        <p className="eyebrow">{config.nameKo} · {config.role}</p>
        <h1>
          {config.headline.split('\n').map((line, i) => (
            <span key={i}>{line}<br /></span>
          ))}
        </h1>
      </section>
    </>
  )
}
