import './ProjectCard.css'

const METHOD_COLOR = { POST: 'amber', GET: 'teal', PUT: 'rose', DELETE: 'rose' }

export default function ProjectCard({ method, path, status, title, description, tech, stat, repo }) {
  const color = METHOD_COLOR[method] || 'teal'
  return (
    <article className="pcard fade-up">
      <div className="pcard-header">
        <span className={`method-badge mono ${color}`}>{method}</span>
        <span className="pcard-path mono dim">{path}</span>
        <span className={`pcard-status mono ${status.startsWith('2') ? 'teal' : 'rose'}`}>{status}</span>
      </div>
      <h3 className="pcard-title">{title}</h3>
      <p className="pcard-desc muted">
        {description.split('\n').map((line, i) => (
          <span key={i}>{line}{i < description.split('\n').length - 1 && <br />}</span>
        ))}
      </p>
      <div className="pcard-pills">
        {tech.map(t => <span key={t} className="pill">{t}</span>)}
      </div>
      <div className="pcard-footer">
        <span className="mono dim pcard-stat">// {stat}</span>
        <a href={repo} target="_blank" rel="noreferrer" className="pcard-repo mono amber">repo →</a>
      </div>
    </article>
  )
}
