import './Nav.css'

export default function Nav() {
  return (
    <nav className="nav">
      <span className="nav-brand mono amber">sai@portfolio:~$</span>
      <ul className="nav-links">
        {[
          ['./projects', '#projects'],
          ['./stack',    '#stack'],
          ['./log',      '#log'],
          ['./contact',  '#contact'],
        ].map(([label, href]) => (
          <li key={href}>
            <a className="nav-link mono" href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
