import { config } from '../config'

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="skills">
        {config.skills.map((s) => (
          <div key={s.group} className="skill-group">
            <h3>{s.group}</h3>
            <ul className="chips">
              {s.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
