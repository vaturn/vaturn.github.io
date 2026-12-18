import { config } from '../config'

// 터미널 프롬프트 한 줄: vaturn@github:~$ <children>
export default function Prompt({ children }) {
  return (
    <p className="cmd">
      <span className="user">{config.githubUsername}@github</span>:<span className="path">~</span>$ {children}
    </p>
  )
}
