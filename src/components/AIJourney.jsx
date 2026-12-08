import './AIJourney.css'

const STEPS = [
  {
    num: '01',
    phase: 'Software Engineering Foundation',
    tags: ['Java', 'OOP', 'Data Structures', 'Algorithms', 'Git'],
    desc: 'Built my core software engineering foundation around Java, object-oriented programming, problem solving, and application development.',
    accent: 'amber',
  },
  {
    num: '02',
    phase: 'Backend Engineering',
    tags: ['Spring Boot', 'Spring Security', 'REST APIs', 'MySQL'],
    desc: 'Focused on designing layered backend systems with authentication, database integration, REST APIs, testing, and clean separation of responsibilities.',
    accent: 'amber',
  },
  {
    num: '03',
    phase: 'AI Application Development',
    tags: ['Python', 'FastAPI', 'FAISS', 'Semantic Search'],
    desc: 'Started applying software engineering principles to AI applications, including document processing, semantic search, vector retrieval, and API-based AI services.',
    accent: 'teal',
  },
  {
    num: '04',
    phase: 'RAG & LLM Engineering',
    tags: ['RAG', 'Vector Search', 'LLM Applications'],
    desc: 'Exploring how retrieval and language models can be combined to build applications that work with domain-specific information instead of relying only on static application logic.',
    accent: 'teal',
  },
  {
    num: '05',
    phase: 'Next: AI-powered Java Systems',
    tags: ['Spring AI', 'LangChain4j'],
    desc: 'Extending my Java backend foundation into AI engineering by learning how LLM capabilities, retrieval, and intelligent workflows can be integrated into Spring-based applications.',
    accent: 'rose',
    next: true,
  },
]

export default function AIJourney() {
  return (
    <section id="journey">
      <div className="section-label mono amber">// GET /journey</div>
      <h2 className="section-heading mono">AI Engineering Journey</h2>
      <p className="journey-intro muted">
        Started with a foundation in software engineering and backend development, then expanded
        into AI engineering by building applications that combine APIs, retrieval, vector search,
        and intelligent interfaces.
      </p>

      <div className="journey-path" aria-label="Engineering progression">
        {STEPS.map((step, i) => (
          <div key={step.num} className={`journey-step fade-up${step.next ? ' journey-step--next' : ''}`} style={{ animationDelay: `${i * 0.07}s` }}>
            <div className="journey-connector" aria-hidden="true">
              <span className={`journey-num mono ${step.accent}`}>{step.num}</span>
              {i < STEPS.length - 1 && <span className="journey-line" aria-hidden="true" />}
            </div>
            <div className="journey-content">
              <div className="journey-header">
                <span className={`journey-phase mono ${step.accent}`}>{step.phase}</span>
                {step.next && <span className="journey-badge mono dim">in progress</span>}
              </div>
              <div className="journey-tags">
                {step.tags.map(t => (
                  <span key={t} className={`pill ${step.accent === 'amber' ? 'pill-primary' : step.accent === 'teal' ? 'pill-teal' : 'pill-dim'}`}>{t}</span>
                ))}
              </div>
              <p className="journey-desc muted">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
