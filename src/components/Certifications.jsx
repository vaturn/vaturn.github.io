import { config } from '../config'
import Prompt from './Prompt'

// $ cat certifications.txt — 취득일 · 자격명 · 발급기관
export default function Certifications() {
  const list = [...config.certifications].sort((a, b) => b.date.localeCompare(a.date))
  if (!list.length) return null

  return (
    <section className="block">
      <Prompt>cat certifications.txt</Prompt>
      <ul className="out certs">
        {list.map((c) => (
          <li key={c.name}>
            <span className="cert-date">{c.date.replaceAll('-', '.')}</span>
            <span className="cert-name">
              {c.name}
              {c.grade && <span className="cert-grade"> {c.grade}</span>}
            </span>
            <span className="cert-issuer">{c.issuer}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
