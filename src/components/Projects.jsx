import { ArrowUpRight, FolderGit2, Network, ShieldCheck, Code2, Globe2 } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { projects } from '../data/profile'

const visuals = { network: Network, security: ShieldCheck, code: Code2, web: Globe2 }

export default function Projects() {
  return <section className="section section-alt" id="projects"><div className="container">
    <SectionHeading index="03" eyebrow="PROJETS ACADÉMIQUES" title="Des configurations aux applications." subtitle="Des réalisations qui illustrent mon intérêt pour les réseaux, la sécurité et le développement." />
    <div className="projects-grid">
      {projects.map((project, index) => {
        const Icon = visuals[project.visual] || FolderGit2
        return <Reveal as="article" className="project-card" delay={(index % 2) * 110} key={project.number}>
          <div className={`project-art art-${project.visual}`}><div className="art-grid" /><Icon size={46} strokeWidth={1.1} /><span className="art-code">PROJECT_{project.number}</span><span className="art-corner">↗</span></div>
          <div className="project-top"><span className="project-number">{project.number}</span><span className="project-category">{project.category}</span></div>
          <h3>{project.title}</h3><p>{project.description}</p>
          <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <div className="project-footer"><span>{project.status}</span><span className="project-arrow"><ArrowUpRight size={17} /></span></div>
        </Reveal>
      })}
    </div>
  </div></section>
}