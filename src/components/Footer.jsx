import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'

export default function Footer() {
  return <footer className="footer"><div className="container footer-inner">
    <a className="brand" href="#home"><span className="brand-mark">HJ</span><span>HERINIAINA JOSOA<span className="brand-dot">.</span></span></a>
    <p>Réseaux · Systèmes · Technologie</p>
    <div className="footer-links"><a href={`mailto:${profile.email}`} aria-label="E-mail"><Mail size={16} /></a>{profile.github && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>}{profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>}<a href="#home" aria-label="Retour en haut"><ArrowUpRight size={16} /></a></div>
  </div><div className="container copyright">© {new Date().getFullYear()} {profile.fullName}. Tous droits réservés.</div></footer>
}