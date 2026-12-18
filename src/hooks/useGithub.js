import { useEffect, useState } from 'react'
import { config } from '../config'

const API = 'https://api.github.com'
const CACHE_KEY = `gh-cache-v3:${config.githubUsername}`
const CACHE_TTL = 1000 * 60 * 30 // 30분

const getJson = (url) =>
  fetch(url).then((r) => {
    if (!r.ok) throw new Error(`GitHub API ${r.status}`)
    return r.json()
  })

// 비교용 정규화: 'typescript' / 'TypeScript' 를 같은 스킬로 취급
export const norm = (s) => s.toLowerCase().replace(/[\s.-]/g, '')

function pickRepos(list) {
  const user = config.githubUsername
  if (config.visibleRepos.length) {
    return config.visibleRepos.map((n) => list.find((r) => r.name === n)).filter(Boolean)
  }
  const hidden = new Set([...config.hiddenRepos, `${user}.github.io`])
  return list.filter((r) => !r.fork && !hidden.has(r.name)).slice(0, config.maxRepos)
}

function buildSkills(repo, languages) {
  const tags = [...Object.keys(languages), ...(repo.topics || []), ...(config.projectSkills[repo.name] || [])]
  if (/react/i.test(repo.name)) tags.push('React')
  // 대소문자 차이로 인한 중복 제거 (먼저 나온 표기를 유지)
  const seen = new Map()
  for (const t of tags) if (!seen.has(norm(t))) seen.set(norm(t), t)
  return [...seen.values()]
}

// 직무 분류: projectRoles에 적혀 있으면 그대로, 아니면 스킬로 추정
function buildRoles(name, skills) {
  if (config.projectRoles[name]) return config.projectRoles[name]
  const have = new Set(skills.map(norm))
  return config.roles.filter((r) => r.match.some((m) => have.has(norm(m)))).map((r) => r.id)
}

async function load() {
  const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null')
  if (cached && Date.now() - cached.at < CACHE_TTL) return cached.data

  const user = config.githubUsername
  const [profile, list] = await Promise.all([
    getJson(`${API}/users/${user}`),
    getJson(`${API}/users/${user}/repos?per_page=100&sort=updated`),
  ])
  const picked = pickRepos(list)
  const langs = await Promise.all(picked.map((r) => getJson(r.languages_url).catch(() => ({}))))
  const repos = picked.map((r, i) => {
    const skills = buildSkills(r, langs[i])
    return {
      id: r.id,
      name: r.name,
      description: r.description,
      url: r.homepage || r.html_url,
      stars: r.stargazers_count,
      year: new Date(r.created_at).getFullYear(),
      skills,
      roles: buildRoles(r.name, skills),
    }
  })
  const data = { profile: { avatar_url: profile.avatar_url, bio: profile.bio }, repos }
  sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }))
  return data
}

export function useGithub() {
  const [state, setState] = useState({ profile: null, repos: [], status: 'loading' })

  useEffect(() => {
    load()
      .then((d) => setState({ ...d, status: 'ready' }))
      .catch(() => setState((s) => ({ ...s, status: 'error' })))
  }, [])

  return state
}
