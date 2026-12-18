import { config } from '../config'
import Prompt from './Prompt'

// $ cat contact.txt — 링크 목록
export default function About() {
  return (
    <section className="block">
      <Prompt>cat contact.txt</Prompt>
      <dl className="out kv">
        {config.links.map((l) => (
          <div key={l.href}>
            <dt>{l.label}</dt>
            <dd><a href={l.href} target="_blank" rel="noreferrer">{l.href.replace(/^(https?:\/\/|mailto:)/, '')}</a></dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
