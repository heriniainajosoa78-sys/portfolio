import { useEffect, useState } from 'react'
import { Menu, X, Terminal, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'

const links = [['À propos', '#about'], ['Compétences', '#skills'], ['Projets', '#projects'], ['Parcours', '#education'], ['Contact', '#contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <header className={`site-header ${scrolled ? 'header-scrolled' : ''}`}>
    <nav className="nav container" aria-label="Navigation principale">
      <a className="brand" href="#home" onClick={() => setOpen(false)}>
        <span className="brand-mark"><Terminal size={17} /></span>
        <span>HJ<span className="brand-dot">.</span></span>
      </a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Ouvrir le menu">{open ? <X /> : <Menu />}</button>
      <div className={`nav-links ${open ? 'is-open' : ''}`}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href={profile.cvPath} target="_blank" rel="noreferrer">CV <ArrowUpRight size={13} /></a>
      </div>
    </nav>
  </header>
}