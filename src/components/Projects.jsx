import { useState } from 'react'
import { config } from '../config'

export default function Projects({ repos, status }) {
  const [role, setRole] = useState('all')

  const tabs = [
    { id: 'all', label: '전체', n: repos.length },
    ...config.roles.map((r) => ({ ...r, n: repos.filter((p) => p.roles.includes(r.id)).length })),
  ]
  const shown = role === 'all' ? repos : repos.filter((p) => p.roles.includes(role))

  return (
    <section className="row" id="work">
      <h2 className="label">Work</h2>
      <div>
        {status === 'ready' && (
          <div className="tabs" role="tablist" aria-label="직무별 프로젝트">
            {tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={role === t.id}
                className="tab" disabled={t.n === 0} onClick={() => setRole(t.id)}>
                {t.label}<sup>{t.n}</sup>
              </button>
            ))}
          </div>
        )}

        {status === 'loading' && <p className="muted">불러오는 중…</p>}
        {status === 'error' && <p className="muted">GitHub에서 저장소를 불러오지 못했어요.</p>}

        <ol className="project-list" key={role}>
          {shown.map((p, i) => (
            <li key={p.id}>
              <a href={p.url} target="_blank" rel="noreferrer" className="project">
                <span className="no">{String(i + 1).padStart(2, '0')}</span>
                <span className="body">
                  <span className="title">{p.name}</span>
                  {p.description && <span className="desc">{p.description}</span>}
                </span>
                <span className="stack">{p.skills.join(' / ')}</span>
                <span className="year">{p.year}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
