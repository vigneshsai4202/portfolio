import { useEffect, useState, useRef } from 'react'
import './Hero.css'

const LINES = [
  { text: '$ whoami',                                                                      type: 'cmd' },
  { text: '> Venkata Sai Vignesh Gopisetti',                                              type: 'out' },
  { text: '$ status --check',                                                             type: 'cmd' },
  { text: '> 200 OK · open to backend / software engineering / AI engineering roles',     type: 'ok'  },
  { text: '$ cat stack.json',                                                             type: 'cmd' },
  { text: '{',                                                                            type: 'json' },
  { text: '  "role": "Backend Engineer · Java · AI Services",',                          type: 'json' },
  { text: '  "backend": ["Java", "Spring Boot", "Spring Security", "JWT", "REST APIs"],', type: 'json' },
  { text: '  "ai_services": ["Python", "FastAPI", "RAG", "FAISS", "Groq API", "scikit-learn", "LLM Evaluation"],', type: 'json' },
  { text: '  "data_and_frontend": ["MySQL", "PostgreSQL", "JPA/Hibernate", "React.js"],', type: 'json' },
  { text: '  "quality_and_devops": ["JUnit", "Mockito", "Docker", "GitHub Actions", "Swagger/OpenAPI"],', type: 'json' },
  { text: '  "exploring": ["Spring AI", "LangChain4j"],',                                type: 'json' },
  { text: '  "based_in": "India",',                                                      type: 'json' },
  { text: '  "status": "fresher — actively interviewing · open to relocation"',          type: 'json' },
  { text: '}',                                                                            type: 'json' },
]

const CHAR_DELAY = 22
const LINE_PAUSE = 160

function useTypewriter(lines, reducedMotion) {
  const [displayed, setDisplayed] = useState([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (reducedMotion) { setDisplayed(lines); setDone(true); return }
    if (currentLine >= lines.length) { setDone(true); return }

    const line = lines[currentLine].text
    if (currentChar < line.length) {
      const t = setTimeout(() => {
        setDisplayed(prev => {
          const next = [...prev]
          next[currentLine] = { ...lines[currentLine], text: line.slice(0, currentChar + 1) }
          return next
        })
        setCurrentChar(c => c + 1)
      }, CHAR_DELAY)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => { setCurrentLine(l => l + 1); setCurrentChar(0) }, LINE_PAUSE)
      return () => clearTimeout(t)
    }
  }, [currentLine, currentChar, lines, reducedMotion])

  return { displayed, done }
}

export default function Hero() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const { displayed, done } = useTypewriter(LINES, reducedMotion)
  const cursorRef = useRef(null)

  return (
    <section className="hero">
      <div className="terminal fade-up">
        <div className="terminal-bar">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
          <span className="terminal-title mono dim">profile.sh</span>
        </div>
        <div className="terminal-body mono" aria-label="Terminal output">
          {displayed.map((line, i) => (
            <div key={i} className={`t-line t-${line.type}`}>
              {line.text}
              {i === displayed.length - 1 && !done && (
                <span className="cursor" ref={cursorRef} aria-hidden="true">▋</span>
              )}
            </div>
          ))}
          {done && <div className="t-line t-cmd">$ <span className="cursor" aria-hidden="true">▋</span></div>}
        </div>
      </div>

      <div className="hero-copy fade-up" style={{ animationDelay: '0.2s' }}>
        <h1 className="hero-name mono">
          Venkata Sai Vignesh<br />Gopisetti
        </h1>
        <p className="hero-tagline">
          Backend engineer with a strong Java and Spring Boot foundation, building secure REST
          systems and extending into AI with Python-based RAG and LLM applications.
        </p>
        <div className="hero-ctas">
          <a href="#projects" className="cta-btn mono">./view-projects</a>
          <a href="#contact"  className="cta-btn mono">./contact</a>
          <a href="https://github.com/vigneshsai4202" target="_blank" rel="noreferrer" className="cta-btn mono">./github</a>
        </div>
      </div>
    </section>
  )
}
