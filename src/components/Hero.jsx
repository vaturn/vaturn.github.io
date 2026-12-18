import { config } from '../config'

export default function Hero({ profile }) {
  return (
    <header className="hero">
      {profile?.avatar_url && <img className="avatar" src={profile.avatar_url} alt="" />}
      <h1>{config.name}</h1>
      <p className="tagline">{profile?.bio || config.tagline}</p>
      <nav className="nav">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
      </nav>
    </header>
  )
}
