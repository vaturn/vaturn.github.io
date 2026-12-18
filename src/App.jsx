import { useState } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import { useGithub } from './hooks/useGithub'

export default function App() {
  const { profile, repos, status } = useGithub()
  const [filter, setFilter] = useState(null)

  // 스킬 섹션에서 고르면 필터를 걸고 프로젝트 섹션으로 이동
  const selectFromSkills = (skill) => {
    setFilter(skill)
    if (skill) document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main>
      <Hero profile={profile} />
      <About />
      <Skills repos={repos} filter={filter} onSelect={selectFromSkills} />
      <Projects repos={repos} status={status} filter={filter} onFilter={setFilter} />
    </main>
  )
}
