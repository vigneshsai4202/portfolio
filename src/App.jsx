import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import ArchitectureLayers from './components/ArchitectureLayers'
import Log from './components/Log'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <ArchitectureLayers />
        <Log />
        <Contact />
      </main>
    </>
  )
}
