import { GraduationCap, BriefcaseBusiness, RadioTower } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { education, experiences, languages, interests } from '../data/profile'

export default function Education() {
  return <section className="section" id="education"><div className="container">
    <SectionHeading index="04" eyebrow="PARCOURS & EXPÉRIENCES" title="Apprendre, s’impliquer, évoluer." subtitle="Formation, immersion technologique et expérience d’encadrement." />
    <div className="journey-grid">
      <div className="journey-column"><h3 className="column-title"><GraduationCap size={18} /> FORMATION</h3>
        <div className="timeline">{education.map((item, index) => <Reveal className="timeline-item" delay={index * 100} key={item.title}><div className="timeline-marker"><GraduationCap size={17} /></div><div className="timeline-content"><span className="timeline-period">{item.period}</span><h3>{item.title}</h3><b>{item.place}</b><p>{item.detail}</p></div></Reveal>)}</div>
      </div>
      <div className="journey-column"><h3 className="column-title"><BriefcaseBusiness size={18} /> EXPÉRIENCES & IMMERSION</h3>
        <div className="timeline">{experiences.map((item, index) => <Reveal className="timeline-item" delay={index * 100} key={item.title}><div className="timeline-marker"><RadioTower size={17} /></div><div className="timeline-content"><span className="timeline-period">{item.period}</span><h3>{item.title}</h3><b>{item.place}</b><p>{item.detail}</p></div></Reveal>)}</div>
      </div>
    </div>
    <div className="extra-grid">
      <Reveal className="extra-panel"><h3>LANGUES</h3>{languages.map(lang => <div className="language-row" key={lang.name}><div><b>{lang.name}</b><span>{lang.level}</span></div></div>)}</Reveal>
      <Reveal className="extra-panel" delay={100}><h3>CENTRES D’INTÉRÊT</h3><div className="interest-list">{interests.map(item => <span key={item}>{item}</span>)}</div></Reveal>
    </div>
  </div></section>
}