import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from '../components/Icons'
import { SITE } from '../data/site'
import StageWall, { IndustryEvents } from '../components/StageWall'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Speaking() {
  usePageMeta({
    title: 'Public Stage · Jerry Huang',
    description: 'Speaking engagements as a UN Youth Delegate, including the UN STI Forum, UNESCO and Climate Week NYC, plus AI infrastructure events with Helicyn.',
    path: '/speaking',
  })

  return (
    <>
      <div className="page-head">
        <span className="eyebrow">Public stage</span>
        <h1>On the public stage.</h1>
        <p className="page-lead">
          Speaking engagements on AI and digital equity, from UN HQ to UNESCO as a UN Youth Delegate,
          and industry events in AI infrastructure.
        </p>
      </div>
      <StageWall />
      <IndustryEvents />
      <div className="hero-cta reveal" style={{ justifyContent: 'center', paddingBottom: 'clamp(3rem, 7vw, 5rem)' }}>
        <a className="btn btn-primary magnetic" href={SITE.helicyn} target="_blank" rel="noopener noreferrer">
          Visit Helicyn
          <ArrowUpRight />
        </a>
        <Link className="btn btn-ghost magnetic" to="/contact">
          Get in touch
          <ArrowRight />
        </Link>
      </div>
    </>
  )
}
