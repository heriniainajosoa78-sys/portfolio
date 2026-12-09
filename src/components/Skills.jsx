import { Braces, Cable, MonitorCog, Database } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { skillGroups } from '../data/profile'

const icons = [Cable, MonitorCog, Braces, Database]

export default function Skills() {
  return <section className="section" id="skills"><div className="container">
    <SectionHeading index="02" eyebrow="COMPÉTENCES TECHNIQUES" title="La technique, par la pratique." subtitle="Les outils et langages mentionnés dans mon CV et mobilisés dans mes travaux académiques." />
    <div className="skills-grid">
      {skillGroups.map((group, index) => {
        const Icon = icons[index]
        return <Reveal as="article" className="skill-card" delay={index * 90} key={group.group}>
          <div className="skill-card-top"><span className="skill-icon"><Icon size={22} /></span><span className="mono">MODULE_0{index + 1}</span></div>
          <h3>{group.group}</h3><p className="skill-description">{group.description}</p>
          <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
        </Reveal>
      })}
    </div>
  </div></section>
}