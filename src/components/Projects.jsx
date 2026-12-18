import { useState } from 'react'
import { config } from '../config'
import Prompt from './Prompt'

// $ ls projects/ --role=<직무> — 직무 디렉터리를 누르면 목록이 바뀝니다
export default function Projects({ repos, status }) {
  const [role, setRole] = useState('all')

  const dirs = [
    { id: 'all', n: repos.length },
    ...config.roles
      .map((r) => ({ id: r.id, label: r.label, n: repos.filter((p) => p.roles.includes(r.id)).length }))
      .filter((d) => d.n > 0),
  ]
  const shown = role === 'all' ? repos : repos.filter((p) => p.roles.includes(role))
  const current = config.roles.find((r) => r.id === role)

  return (
    <section className="block">
      <Prompt>
        ls projects/{role !== 'all' && <span className="flag"> --role={role}</span>}
      </Prompt>

      <div className="out">
        {status === 'loading' && <p className="muted">loading…</p>}
        {status === 'error' && <p className="muted">error: GitHub에서 저장소를 불러오지 못했어요.</p>}

        {status === 'ready' && (
          <>
            <div className="dirs" role="tablist" aria-label="직무별 프로젝트">
              {dirs.map((d) => (
                <button key={d.id} role="tab" aria-selected={role === d.id} title={d.label}
                  onClick={() => setRole(d.id)}>
                  {d.id}/<span className="n">{d.n}</span>
                </button>
              ))}
            </div>
            {current && <p className="comment" style={{ marginTop: 8 }}>{current.label} 직무 관련 프로젝트</p>}

            <div className="listing">
              {shown.map((p) => (
                <div key={p.id} className="entry">
                  <div className="entry-head">
                    <a href={p.url} target="_blank" rel="noreferrer">{p.name}</a>
                    <span className="lang">{p.skills.slice(0, 3).join(' · ')}</span>
                    <span className="year">{p.year}</span>
                  </div>
                  {p.description && <p className="desc">{p.description}</p>}
                </div>
              ))}
            </div>
            <p className="total">total {shown.length}</p>
          </>
        )}
      </div>
    </section>
  )
}
