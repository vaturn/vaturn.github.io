import { config } from '../config'
import { norm } from '../hooks/useGithub'

export default function Skills({ repos, filter, onSelect }) {
  const countFor = (skill) => repos.filter((r) => r.skills.some((s) => norm(s) === norm(skill))).length

  return (
    <section id="skills">
      <h2>Skills</h2>
      <p className="muted hint">스킬을 누르면 관련 프로젝트만 아래에 표시돼요.</p>
      <div className="skills">
        {config.skills.map((g) => (
          <div key={g.group} className="skill-group">
            <h3>{g.group}</h3>
            <div className="chips">
              {g.items.map((item) => {
                const n = countFor(item)
                const active = filter && norm(filter) === norm(item)
                return (
                  <button key={item} className={`chip ${active ? 'active' : ''}`} aria-pressed={!!active}
                    disabled={repos.length > 0 && n === 0}
                    title={n === 0 ? '연결된 프로젝트가 없어요' : `프로젝트 ${n}개`}
                    onClick={() => onSelect(active ? null : item)}>
                    {item}{n > 0 && <> <span className="count">{n}</span></>}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
