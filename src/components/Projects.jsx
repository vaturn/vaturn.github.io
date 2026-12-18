import { useState } from 'react'
import { config } from '../config'

export default function Projects({ repos, status }) {
  const [role, setRole] = useState('all')

  const tabs = [
    { id: 'all', label: '전체' },
    ...config.roles.filter((r) => repos.some((p) => p.roles.includes(r.id))),
  ]
  const shown = role === 'all' ? repos : repos.filter((p) => p.roles.includes(role))

  return (
    <section>
      <div className="section-head">
        <h2>Projects</h2>
        {status === 'ready' && (
          <div className="tabs" role="tablist" aria-label="직무별 프로젝트">
            {tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={role === t.id} onClick={() => setRole(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {status === 'loading' && <p className="muted">불러오는 중…</p>}
      {status === 'error' && <p className="muted">GitHub에서 저장소를 불러오지 못했어요.</p>}

      <ul className="projects">
        {shown.map((p) => (
          <li key={p.id}>
            <div className="line">
              <a href={p.url} target="_blank" rel="noreferrer">{p.name}</a>
              <span className="muted">{p.year}</span>
            </div>
            {p.description && <p>{p.description}</p>}
            <p className="muted small">{p.skills.join(', ')}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
