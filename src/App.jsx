import Header from './components/Header'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import { useGithub } from './hooks/useGithub'
import { config } from './config'

export default function App() {
  const { repos, status } = useGithub()

  return (
    <div className="page">
      <Header />
      <main>
        <About />
        <Skills />
        <Projects repos={repos} status={status} />
      </main>
      <footer className="footer">© {new Date().getFullYear()} {config.name}</footer>
    </div>
  )
}
