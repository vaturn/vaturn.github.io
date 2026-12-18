import { config } from '../config'

export default function About() {
  return (
    <section className="bio">
      {config.about.map((p, i) => <p key={i}>{p}</p>)}
    </section>
  )
}
