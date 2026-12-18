import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import RepoCard from './components/RepoCard'
import { useGithub } from './hooks/useGithub'

export default function App() {
  const { profile, repos, status } = useGithub()

  return (
    <main>
      <Hero profile={profile} />
      <About />
      <Skills />
      <section id="projects">
        <h2>Projects</h2>
        {status === 'loading' && <p className="muted">불러오는 중…</p>}
        {status === 'error' && <p className="muted">GitHub에서 저장소를 불러오지 못했어요.</p>}
        <div className="grid">
          {repos.map((r) => (
            <RepoCard key={r.id} repo={r} />
          ))}
        </div>
      </section>
    </main>
  )
}
