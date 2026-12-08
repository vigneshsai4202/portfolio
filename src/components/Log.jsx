import './Log.css'

const ENTRIES = [
  { tag: 'hackathon', text: 'IBM Hackathon — Team Lead' },
  { tag: 'contest',   text: 'Code Test — 2nd place' },
  { tag: 'poster',    text: 'IBM Poster Presentation — 3rd place' },
  { tag: 'cert',      text: 'OCI 2023 AI Certified Foundations Associate' },
  { tag: 'cert',      text: 'CodeChef — DBMS' },
  { tag: 'cert',      text: 'CodeChef — Design & Analysis of Algorithms' },
]

const TAG_COLOR = {
  hackathon: 'amber',
  contest:   'teal',
  poster:    'rose',
  cert:      'teal',
}

export default function Log() {
  return (
    <section id="log">
      <div className="section-label mono amber">// GET /log</div>
      <h2 className="section-heading mono">Log</h2>
      <ul className="log-list">
        {ENTRIES.map((e, i) => (
          <li key={i} className="log-entry mono fade-up" style={{ animationDelay: `${i * 0.06}s` }}>
            <span className={`log-tag ${TAG_COLOR[e.tag]}`}>[{e.tag}]</span>
            <span className="log-text muted">{e.text}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
