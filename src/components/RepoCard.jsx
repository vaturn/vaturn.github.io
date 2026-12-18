export default function RepoCard({ repo }) {
  return (
    <a className="card" href={repo.url} target="_blank" rel="noreferrer">
      <h3>{repo.name}</h3>
      <p>{repo.description || '설명이 없습니다.'}</p>
      <ul className="tags">
        {repo.skills.map((s) => <li key={s}>{s}</li>)}
      </ul>
      <div className="meta">
        <span>★ {repo.stars}</span>
      </div>
    </a>
  )
}
