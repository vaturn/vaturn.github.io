import { config } from '../config'
import Prompt from './Prompt'

// $ whoami — 이름, 역할, 자기소개
export default function Header() {
  return (
    <section className="block whoami">
      <Prompt>whoami</Prompt>
      <div className="out">
        <p>
          <span className="name">{config.nameKo}</span>
          <span className="role">{config.role}</span>
        </p>
        <div className="about">
          {config.about.map((p, i) => <p key={i} className="comment">{p}</p>)}
        </div>
      </div>
    </section>
  )
}
