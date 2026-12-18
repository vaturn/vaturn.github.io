import { useMemo } from 'react'
import RepoCard from './RepoCard'
import { norm } from '../hooks/useGithub'

export default function Projects({ repos, status, filter, onFilter }) {
  // 프로젝트에 등장하는 스킬을 많이 쓰인 순으로
  const allSkills = useMemo(() => {
    const count = new Map()
    for (const r of repos)
      for (const s of r.skills) {
        const k = norm(s)
        const c = count.get(k) || { label: s, n: 0 }
        c.n += 1
        count.set(k, c)
      }
    return [...count.values()].sort((a, b) => b.n - a.n || a.label.localeCompare(b.label))
  }, [repos])

  const shown = filter ? repos.filter((r) => r.skills.some((s) => norm(s) === norm(filter))) : repos

  return (
    <section id="projects">
      <h2>Projects</h2>
      {status === 'loading' && <p className="muted">불러오는 중…</p>}
      {status === 'error' && <p className="muted">GitHub에서 저장소를 불러오지 못했어요.</p>}
      {status === 'ready' && (
        <div className="filter-bar" role="group" aria-label="스킬로 필터">
          <button className={`chip ${!filter ? 'active' : ''}`} aria-pressed={!filter} onClick={() => onFilter(null)}>
            전체 <span className="count">{repos.length}</span>
          </button>
          {allSkills.map((s) => {
            const active = filter && norm(filter) === norm(s.label)
            return (
              <button key={s.label} className={`chip ${active ? 'active' : ''}`} aria-pressed={!!active}
                onClick={() => onFilter(active ? null : s.label)}>
                {s.label} <span className="count">{s.n}</span>
              </button>
            )
          })}
        </div>
      )}
      {status === 'ready' && filter && shown.length === 0 && (
        <p className="muted">‘{filter}’를 사용한 프로젝트가 아직 없어요.</p>
      )}
      <div className="grid">
        {shown.map((r) => <RepoCard key={r.id} repo={r} filter={filter} />)}
      </div>
    </section>
  )
}
