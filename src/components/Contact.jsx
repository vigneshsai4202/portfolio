import { Mail, Phone, Linkedin, Github } from 'lucide-react'
import './Contact.css'

const LINKS = [
  { icon: Mail,     label: 'vigneshsai378@gmail.com',      href: 'mailto:vigneshsai378@gmail.com' },
  { icon: Phone,    label: '+91-7601088250',                href: 'tel:+917601088250' },
  { icon: Linkedin, label: 'linkedin.com/in/saivignesh1',  href: 'https://linkedin.com/in/saivignesh1' },
  { icon: Github,   label: 'github.com/vigneshsai4202',    href: 'https://github.com/vigneshsai4202' },
]

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-label mono amber">// POST /contact</div>
      <h2 className="section-heading mono">$ contact --sai</h2>
      <div className="contact-grid">
        {LINKS.map(({ icon: Icon, label, href }) => (
          <a key={href} href={href} target="_blank" rel="noreferrer" className="contact-link fade-up">
            <Icon size={16} className="contact-icon amber" aria-hidden="true" />
            <span className="mono contact-label">{label}</span>
          </a>
        ))}
      </div>
      <p className="eof mono dim">// end of file</p>
    </section>
  )
}
