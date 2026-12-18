import { useEffect, useState } from 'react'
import { config } from '../config'

const API = 'https://api.github.com'

export function useGithub() {
  const [profile, setProfile] = useState(null)
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const user = config.githubUsername
    Promise.all([
      fetch(`${API}/users/${user}`).then((r) => r.json()),
      fetch(`${API}/users/${user}/repos?per_page=100&sort=updated`).then((r) => r.json()),
    ])
      .then(([p, list]) => {
        if (!Array.isArray(list)) throw new Error(list?.message || 'API error')
        const picked = config.pinnedRepos.length
          ? config.pinnedRepos.map((n) => list.find((r) => r.name === n)).filter(Boolean)
          : list.filter((r) => !r.fork && r.name !== `${user}.github.io`)
        setProfile(p)
        setRepos(picked.slice(0, config.maxRepos))
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [])

  return { profile, repos, status }
}
