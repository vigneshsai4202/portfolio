import ProjectCard from './ProjectCard'
import './Projects.css'

const PROJECTS = [
  {
    method: 'POST',
    path: '/stayease/booking',
    status: '201 Created',
    title: 'StayEase',
    description: 'Hotel booking platform with a layered Spring Boot backend. Handles authentication, room inventory and reservations behind a JWT + Spring Security authentication layer.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'React.js', 'MySQL', 'REST APIs'],
    stat: 'Layered architecture · secured REST API',
    repo: 'https://github.com/vigneshsai4202/HOTEL-BOOKING-SYSTEM',
  },
  {
    method: 'GET',
    path: '/employees',
    status: '200 OK',
    title: 'Employee Management System',
    description: 'CRUD service for employee records with unit and integration testing and interactive API documentation, built to demonstrate production-oriented backend development practices.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'JUnit', 'Mockito', 'Swagger/OpenAPI'],
    stat: '23 unit + integration tests',
    repo: 'https://github.com/vigneshsai4202/Employee-Mangement-System',
  },
  {
    method: 'POST',
    path: '/documents/query',
    status: '200 OK',
    title: 'AI Document Intelligence Platform',
    description: 'Full-stack AI application that allows users to query their own documents using semantic search. The system combines a React interface with API services, document processing, vector embeddings, FAISS-based retrieval, and an AI-oriented query workflow.',
    tech: ['React.js', 'FastAPI', 'Node.js', 'Neon PostgreSQL', 'FAISS', 'RAG'],
    stat: 'Vector search over user documents',
    repo: 'https://github.com/vigneshsai4202',
  },
  {
    method: 'POST',
    path: '/support/triage',
    status: '200 OK',
    title: 'AI Customer Support Agent — Hiver SDE Intern Assessment',
    description: 'Support agent built for Hiver\'s SDE Intern take-home, using ~32.8K real customer→AppleSupport Twitter pairs. The pipeline:\n→ classifies each message into 10 intents (Groq LLM, context-aware)\n→ retrieves similar past replies with TF-IDF cosine similarity\n→ generates a grounded response\n→ decides AUTO or ESCALATE with a rule-based policy and a stated reason\nEvaluated on a 200-example golden set: a TF-IDF + LogReg baseline reached 75% accuracy vs 61.5% for the LLM classifier. Known limitations (low escalation recall, small eval set) and planned fixes are documented in the README.',
    tech: ['Python', 'Groq API', 'scikit-learn', 'TF-IDF', 'LLM Evaluation'],
    stat: 'Built for Hiver · evaluated against a golden set',
    repo: 'https://github.com/vigneshsai4202/hiver-sde-ai-support-agent',
  },
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-label mono amber">// GET /projects</div>
      <h2 className="section-heading mono">Requests</h2>
      <div className="projects-grid">
        {PROJECTS.map(p => <ProjectCard key={p.path} {...p} />)}
      </div>
    </section>
  )
}
