import { ArrowUpRight, MapPin, GraduationCap, Target, CalendarDays, Phone, Mail } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { profile } from '../data/profile'

export default function About() {
  return <section className="section section-alt" id="about"><div className="container">
    <SectionHeading index="01" eyebrow="À PROPOS" title="Curieux de comprendre.<br/>Motivé à construire." subtitle="Un parcours orienté vers les infrastructures informatiques, les réseaux et les systèmes." />
    <div className="about-layout">
      <Reveal className="about-main">
        <div className="about-label"><span className="tiny-square" /> PROFIL PROFESSIONNEL</div>
        <p className="about-lead">Je suis <strong>{profile.fullName}</strong>, étudiant en troisième année de Licence en Informatique à <strong>{profile.school}</strong>.</p>
        <p className="body-copy">{profile.intro}</p>
        <p className="body-copy">Je souhaite rejoindre un environnement professionnel pour mettre en pratique mes acquis, renforcer mes compétences techniques et contribuer aux missions d’une équipe informatique.</p>
        <a className="text-link" href="#contact">Entrer en contact <ArrowUpRight size={16} /></a>
      </Reveal>
      <Reveal className="about-side" delay={120}>
        <div className="info-card"><span className="info-icon"><GraduationCap /></span><div><small>FORMATION</small><b>{profile.study}</b><span>{profile.school}</span></div></div>
        <div className="info-card"><span className="info-icon"><MapPin /></span><div><small>LOCALISATION</small><b>{profile.location}</b><span>{profile.address}</span></div></div>
        <div className="info-card"><span className="info-icon"><CalendarDays /></span><div><small>DISPONIBILITÉ</small><b>Janvier 2027</b><span>Stage de 6 mois</span></div></div>
        <div className="info-card"><span className="info-icon"><Phone /></span><div><small>TÉLÉPHONE</small><b>{profile.phone}</b><span><Mail size={12} className="inline-icon" /> {profile.email}</span></div></div>
      </Reveal>
    </div>
  </div></section>
}