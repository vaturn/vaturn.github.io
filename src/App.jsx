import { useState } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import { useGithub } from './hooks/useGithub'

export default function App() {
  const { profile, repos, status } = useGithub()
  const [filter, setFilter] = useState(null)

  return (
    <main>
      <Hero profile={profile} />
      <About />
      <Skills />
      <Projects repos={repos} status={status} filter={filter} onFilter={setFilter} />
    </main>
  )
}
