import { config } from '../config'

export default function Skills() {
  return (
    <section>
      <h2>Skills</h2>
      <dl className="pairs">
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
