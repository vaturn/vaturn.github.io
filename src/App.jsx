import Header from './components/Header'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import { useGithub } from './hooks/useGithub'
import { config } from './config'

export default function App() {
  const { repos, status } = useGithub()

  return (
    <main className="page">
      <Header />
      <About />
      <Projects repos={repos} status={status} />
      <Skills />
      <footer className="footer">
        {config.links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
        ))}
      </footer>
    </main>
  )
}
