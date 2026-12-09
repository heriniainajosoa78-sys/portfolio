import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone, Send, CalendarDays } from 'lucide-react'
import { profile } from '../data/profile'
import Reveal from './Reveal'

export default function Contact() {
  const mailHref = `mailto:${profile.email}?subject=${encodeURIComponent('Candidature / Prise de contact — Heriniaina Josoa RAKOTOMALALA')}`
  const [showCarteVisite, setShowCarteVisite] = useState(false)
  return <section className="section contact-section" id="contact"><div className="container">
    <Reveal className="contact-panel">
      <div className="contact-glow" /><div className="section-index">05 <span>/</span> CONTACT</div>
      <p className="contact-kicker">DISPONIBLE POUR UN STAGE À PARTIR DE JANVIER 2027</p>
      <h2>Connectons nos<br /><span>compétences.</span></h2>
      <p className="contact-copy">Je recherche un stage de six mois en administration systèmes et réseaux. Je serais heureux d’échanger sur une opportunité ou un projet.</p>
      <div className="contact-actions"><a className="button button-primary" href={mailHref}><Mail size={17} /> Envoyer un e-mail <ArrowUpRight size={17} /></a><a className="button button-ghost" href={profile.cvPath} target="_blank" rel="noreferrer">Consulter mon CV <ArrowUpRight size={16} /></a></div>
      <div className="carte-visite-section"><h3 className="carte-visite-title">Ma carte de visite</h3>{showCarteVisite ? <iframe src="/carte-visite.html" className="carte-visite-frame" title="Carte de visite" loading="lazy" /> : <button className="button button-ghost" onClick={() => setShowCarteVisite(true)}>Afficher ma carte de visite</button>}</div>
      <div className="contact-meta"><span><MapPin size={15} /> {profile.address}</span><a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={15} /> {profile.phone}</a><a href={`mailto:${profile.email}`}><Send size={15} /> {profile.email}</a><span><CalendarDays size={15} /> Stage de 6 mois · Janvier 2027</span></div>
    </Reveal>
  </div></section>
}