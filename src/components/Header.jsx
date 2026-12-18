import { config } from '../config'

export default function Header() {
  return (
    <header className="header">
      <h1>{config.nameKo} <span className="en">{config.name}</span></h1>
      <p className="muted">{config.role}</p>
    </header>
  )
}
