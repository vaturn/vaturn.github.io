import Header from './components/Header'
import Certifications from './components/Certifications'
import Projects from './components/Projects'
import Prompt from './components/Prompt'
import { useGithub } from './hooks/useGithub'
import { config } from './config'

export default function App() {
  const { repos, status } = useGithub()

  return (
    <main className="page">
      <div className="term">
        <div className="term-bar">
          <span className="dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="term-title">{config.githubUsername}@github: ~</span>
        </div>
        <div className="term-body">
          <Header />
          <Certifications />
          <Projects repos={repos} status={status} />
          <section className="block">
            <Prompt><span className="cursor" aria-hidden="true" /></Prompt>
          </section>
        </div>
      </div>
    </main>
  )
}
