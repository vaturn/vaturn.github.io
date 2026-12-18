import { config } from '../config'
import Prompt from './Prompt'

// $ cat skills.txt
export default function Skills() {
  return (
    <section className="block">
      <Prompt>cat skills.txt</Prompt>
      <dl className="out kv">
        {config.skills.map((g) => (
          <div key={g.group}>
            <dt>{g.group}</dt>
            <dd>{g.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
