import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import Intro from './sections/Intro'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'

function App() {
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
  }, [])

  return (
    <div className="min-h-screen text-gray-900 bg-gray-50">
      <ScrollProgress />
      <Navbar />
      <main className="space-y-20 sm:space-y-28">
        <section id="home" className="section pt-24">
          <Intro />
        </section>
        <section id="about" className="section">
          <About />
        </section>
        <section id="skills" className="section">
          <Skills />
        </section>
        <section id="projects" className="section">
          <Projects />
        </section>
        <section id="education" className="section">
          <Education />
        </section>
        <section id="achievements" className="section">
          <Achievements />
        </section>
        <section id="contact" className="section pb-16">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
