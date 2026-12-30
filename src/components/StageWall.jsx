import { STAGE, INDUSTRY_EVENTS } from '../data/stage'
import CardLinks from './CardLinks'
import Section from './Section'

function EventCard({ event, delay }) {
  return (
    <article className="stage-card reveal" data-delay={delay}>
      <div className="sc-top">
        <span className="sc-org">{event.org}</span>
        <span className="sc-date">{event.date}</span>
      </div>
      <h3>{event.title}</h3>
      <p>{event.text}</p>
      <CardLinks links={event.links} />
    </article>
  )
}

/* Public stage wall: speaking and presentation credits. */
export default function StageWall({ num = '01' }) {
  return (
    <Section
      id="stage"
      screenLabel="Public Stage"
      num={num}
      eyebrow="Public stage"
      title="Presenting the work, globally."
      lead="Selected forums where EmpowerAIM's work on AI and digital equity was presented, as a UN Youth Delegate."
      headClassName="blur-in"
    >
      <div className="stage-wall stagger">
        {STAGE.map((event, i) => (
          <EventCard key={event.title} event={event} delay={i > 0 ? Math.min(i, 4) : undefined} />
        ))}
      </div>
    </Section>
  )
}

export function IndustryEvents() {
  return (
    <Section
      id="industry-events"
      className="industry-events"
      screenLabel="Industry Events"
      title="Industry events."
    >
      <div className="stage-wall stagger">
        {INDUSTRY_EVENTS.map(event => <EventCard key={event.title} event={event} />)}
      </div>
    </Section>
  )
}
