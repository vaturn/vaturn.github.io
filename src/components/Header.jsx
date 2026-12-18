import { config } from '../config'
import Prompt from './Prompt'

const host = `${config.githubUsername}@github`
const display = (href) => href.replace(/^(https?:\/\/|mailto:)/, '')

// $ neofetch — 왼쪽 사진, 오른쪽 이름·역할·스킬·연락처
export default function Header() {
  return (
    <section className="block">
      <Prompt>neofetch</Prompt>

      <div className="out fetch">
        {config.photo && (
          <img className="photo" src={`${import.meta.env.BASE_URL}${config.photo}`}
            alt={`${config.nameKo} 프로필 사진`} width="487" height="665" />
        )}

        <div className="info">
          <p className="host">{host}</p>
          <p className="rule" aria-hidden="true">{'-'.repeat(host.length)}</p>

          <dl className="kv">
            <div><dt>Name</dt><dd><span className="name">{config.nameKo}</span> <span className="muted">{config.name}</span></dd></div>
            <div><dt>Role</dt><dd>{config.role}</dd></div>
            {config.skills.map((g) => (
              <div key={g.group}><dt>{g.group}</dt><dd>{g.items.join(', ')}</dd></div>
            ))}
            {config.links.map((l) => (
              <div key={l.href}>
                <dt>{l.label}</dt>
                <dd><a href={l.href} target={l.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">{display(l.href)}</a></dd>
              </div>
            ))}
          </dl>

          <p className="swatches" aria-hidden="true">
            {['#3a4048', '#ff7b72', '#7ee787', '#e3b341', '#79c0ff', '#d2a8ff', '#56d4dd', '#c9d1d9'].map((c) => (
              <i key={c} style={{ background: c }} />
            ))}
          </p>
        </div>
      </div>

      <div className="about">
        {config.about.map((p, i) => <p key={i} className="comment">{p}</p>)}
      </div>
    </section>
  )
}
