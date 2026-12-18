import { config } from '../config'

export default function Skills() {
  return (
    <section className="row" id="skills">
      <h2 className="label">Skills</h2>
      <dl className="skill-list">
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
