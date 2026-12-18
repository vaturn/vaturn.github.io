import { config } from '../config'

export default function Hero({ profile }) {
  return (
    <header className="hero">
      {profile?.avatar_url && <img className="avatar" src={profile.avatar_url} alt="" />}
      <h1>{config.name}</h1>
      <p className="tagline">{profile?.bio || config.tagline}</p>
      <a className="btn" href={`https://github.com/${config.githubUsername}`} target="_blank" rel="noreferrer">
        GitHub
      </a>
    </header>
  )
}
