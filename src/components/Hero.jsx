import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Network, ShieldCheck, Server, MapPin, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import Reveal from './Reveal'

const letters = (text, start = 0) => {
  let i = start
  return text.split(' ').map((word, w) => <span key={w}>{w > 0 && ' '}<span className="word">{[...word].map((c, k) => <span key={k} className="char" style={{ '--i': i++ }}>{c}</span>)}</span></span>)
}

export default function Hero() {
  return <section className="hero section" id="home">
    <div className="hero-grid container">
      <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot pulse" /> PORTFOLIO PERSONNEL <span className="eyebrow-line" /></div>
          <p className="hero-pretitle">Bonjour, je suis</p>
          <h1 aria-label={profile.fullName}><span className="name-first">{letters(profile.firstName)}</span><br /><span className="name-last">{letters(profile.lastName, 16)}</span></h1>
          <div className="hero-role"><span className="role-line" /> {profile.role}</div>
          <div className="hero-specialty"><span className="typing-caret">{profile.specialty}</span></div>
          <p className="hero-description">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explorer mes projets <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href={profile.cvPath} target="_blank" rel="noreferrer"><Download size={16} /> Télécharger mon CV</a>
          </div>
          <div className="hero-socials">
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>}
            <span><MapPin size={14} /> {profile.location}</span>
          </div>
      </div>
      <Reveal className="hero-visual-wrap" delay={180}>
        <div className="hero-visual">
          <div className="visual-scan" />
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" /><div className="visual-orbit orbit-three" />
          <div className="visual-core">
            <div className="portrait-frame"><img width="300" height="324" fetchPriority="high" src={profile.portrait} alt="Portrait de Heriniaina Josoa Rakotomalala" /></div>
            <span>NETWORKS / SYSTEMS</span>
          </div>
          <div className="float-card card-top"><span className="mini-icon"><ShieldCheck size={17} /></span><span><b>NETWORK SECURITY</b><small>Secure · Monitor · Improve</small></span></div>
          <div className="float-card card-bottom"><span className="mini-icon cyan"><Server size={17} /></span><span><b>INFRASTRUCTURE</b><small>Connect everything</small></span></div>
          <div className="visual-coordinates">LAT: MADAGASCAR<br />SYS.STATUS: LEARNING_MODE</div>
          <span className="visual-cross cross-one">+</span><span className="visual-cross cross-two">+</span>
          <div className="orbit-label label-a">01 / CONNECT</div><div className="orbit-label label-b">02 / SECURE</div>
        </div>
      </Reveal>
    </div>
    <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
  </section>
}