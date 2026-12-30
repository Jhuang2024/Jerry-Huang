import { useState } from 'react'
import { SITE } from '../data/site'
import { HELICYN_PROGRESS } from '../data/helicyn'
import { ArrowUpRight } from './Icons'
import MagneticButton from './MagneticButton'

/* Current venture feature with a flippable logo on the homepage
   and a more detailed milestone summary on the projects page. */
export default function BuildFeature({ num = '01', brief = false }) {
  const [showStage, setShowStage] = useState(false)

  return (
    <section id="build" className="section build-feature" data-screen-label="Current Build">
      <div className={brief ? 'bf-panel bf-brief reveal' : 'bf-panel reveal'}>
        {brief ? (
          <div className="bf-flip-scene">
            <div className="bf-flip" id="helicyn-build-stage" data-flipped={showStage ? '' : undefined}>
              <div className="bf-flip-face bf-flip-front" aria-hidden="true">
                <div className="bf-logo" />
              </div>
              <div className="bf-flip-face bf-flip-back" aria-hidden={!showStage}>
                <span className="bf-flip-label">Build stage</span>
                <strong>{HELICYN_PROGRESS.stage}</strong>
                <span>{HELICYN_PROGRESS.status}</span>
              </div>
            </div>
            <button type="button" className="bf-flip-button" aria-controls="helicyn-build-stage" aria-expanded={showStage} onClick={() => setShowStage(stage => !stage)}>
              {showStage ? 'Flip to logo' : 'Flip to see build stage'}
              <ArrowUpRight />
            </button>
          </div>
        ) : (
          <div className="bf-graphic" aria-hidden="true">
            <div className="bf-logo" />
          </div>
        )}
        <div className="bf-content">
          <span className="eyebrow"><span className="sec-num">({num})</span>Current build</span>
          <h2>Helicyn</h2>
          <p className="bf-lead">{HELICYN_PROGRESS.summary}</p>
          {!brief && (
            <ul className="bf-bullets">
              <li>Predicts energy use, runtime and peak power to recommend workload placement within operator-defined constraints.</li>
              <li>Evaluated on 288 held-out synthetic cases, with scheduling replay and a working offline demo.</li>
              <li>Seeking pilot partners for real-hardware validation.</li>
            </ul>
          )}
          {!brief && (
            <div className="tag-row">
              <span className="tag tag-secondary">Machine Learning</span>
              <span className="tag tag-outline">AI Infrastructure</span>
              <span className="tag">San Francisco</span>
            </div>
          )}
          {!brief && (
            <div className="milestone-block">
              <span className="milestone-heading">Build milestones</span>
              <ul className="milestone-list" aria-label="Helicyn build milestones">
                {HELICYN_PROGRESS.milestones.map(({ label, status, complete }) => (
                  <li key={label} className={complete ? 'milestone milestone-complete' : 'milestone milestone-current'}>
                    <span className="milestone-marker" aria-hidden="true">{complete ? '✓' : '·'}</span>
                    <span className="milestone-copy"><strong>{label}</strong><small>{status}</small></span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <MagneticButton href={SITE.helicyn} variant="primary">
            Visit Helicyn
            <ArrowUpRight />
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
