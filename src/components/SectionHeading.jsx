import Reveal from './Reveal'

export default function SectionHeading({ index, eyebrow, title, subtitle }) {
  return <Reveal className="section-heading">
    <div className="section-index"><span className="index-number">{index}</span> <span className="index-dash">/</span> {eyebrow}</div>
    <h2>{title}</h2>
    {subtitle && <p>{subtitle}</p>}
  </Reveal>
}