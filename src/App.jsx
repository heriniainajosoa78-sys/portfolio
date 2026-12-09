import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import TechBackground from './components/TechBackground'
import ScrollProgress from './components/ScrollProgress'

export default function App() {
  useEffect(() => {
    const move = e => {
      const card = e.target.closest?.('.project-card, .skill-card')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', move, { passive: true })
    return () => document.removeEventListener('pointermove', move)
  }, [])
  return <>
    <TechBackground />
    <ScrollProgress />
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <Navbar />
    <main><Hero /><About /><Skills /><Projects /><Education /><Contact /></main>
    <Footer />
    <a className="back-top" href="#home" aria-label="Retour en haut">↑</a>
  </>
}