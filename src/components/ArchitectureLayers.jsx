import './ArchitectureLayers.css'

const LAYERS = [
  {
    label: 'Backend (Java)',
    accent: 'amber',
    skills: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'REST APIs', 'JPA/Hibernate'],
  },
  {
    label: 'AI Services (Python)',
    accent: 'teal',
    skills: ['Python', 'FastAPI', 'FAISS', 'RAG', 'Groq API', 'scikit-learn'],
  },
  {
    label: 'Data & Frontend',
    accent: 'blue',
    skills: ['MySQL', 'PostgreSQL', 'React.js', 'HTML/CSS', 'JavaScript'],
  },
  {
    label: 'Quality & DevOps',
    accent: 'rose',
    skills: ['JUnit', 'Mockito', 'Docker', 'GitHub Actions', 'Swagger/OpenAPI'],
  },
]

const LEARNING = ['Spring AI', 'LangChain4j', 'AI-powered Backend Services']

export default function ArchitectureLayers() {
  return (
    <section id="stack">
      <div className="section-label mono amber">// GET /stack</div>
      <h2 className="section-heading mono">Stack</h2>
      <div className="layers">
        {LAYERS.map(({ label, accent, skills }) => (
          <div key={label} className={`layer layer-${accent} fade-up`}>
            <span className={`layer-label mono ${accent}`}>{label}</span>
            <div className="layer-pills">
              {skills.map(s => <span key={s} className="pill">{s}</span>)}
            </div>
          </div>
        ))}
      </div>

      <div className="learning-block fade-up">
        <span className="mono amber learning-cmd">$ currently --learning</span>
        <div className="layer-pills" style={{ marginTop: '0.6rem' }}>
          {LEARNING.map(s => <span key={s} className="pill pill-dim">{s}</span>)}
        </div>
        <p className="learning-caption muted">Bringing AI into Java backend systems.</p>
      </div>
    </section>
  )
}
