export default function RepoCard({ repo }) {
  return (
    <a className="card" href={repo.homepage || repo.html_url} target="_blank" rel="noreferrer">
      <h3>{repo.name}</h3>
      <p>{repo.description || '설명이 없습니다.'}</p>
      <div className="meta">
        {repo.language && <span>{repo.language}</span>}
        <span>★ {repo.stargazers_count}</span>
      </div>
    </a>
  )
}
