import { ArrowRight, CheckCircle2 } from 'lucide-react';

const REGISTRATION_URL = 'https://docs.google.com/forms/d/1W8UUUGm-N2CP7nyjZ6rlMkIeyZz43qpBlIK_-VSFfFM/viewform';

const outcomes = [
  'Discover positioning mistakes that could be costing you interview opportunities.',
  'Learn how to leverage your existing professional experience for PM roles.',
  'Transform how you present your own experience during the workshop.',
  'Receive individual feedback on your candidature.',
];

export default function WorkshopInvitation() {
  return (
    <section className="sl-workshop" aria-labelledby="sl-workshop-title">
      <div className="sl-workshop-icon" aria-hidden="true">
        <svg viewBox="0 0 96 96" width="80" height="80" fill="none">
          <path d="M28 77V27M68 77V27M28 36H68M28 52H68M28 68H68" stroke="#141413" strokeWidth="7" strokeLinecap="round" />
          <path d="M48 22V7M40 15L48 7L56 15" stroke="#0f6f8f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 38V50M6 44H18M83 22V34M77 28H89" stroke="#0f6f8f" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
      <small className="sl-workshop-eyebrow">Your journey doesn’t end here</small>
      <h2 id="sl-workshop-title">
        You’ve Identified the Stones.<br />
        Now Let’s Build Your <span>Next Ladder.</span>
      </h2>
      <div className="sl-workshop-copy">
        <p>
          You’ve completed PM courses, built your portfolio and started applying.
          But what if the way you’re positioning your existing experience is weakening your applications?
        </p>
        <p>Join our upcoming hands-on workshop, where you’ll:</p>
        <ul>
          {outcomes.map(outcome => (
            <li key={outcome}><CheckCircle2 aria-hidden="true" /><span>{outcome}</span></li>
          ))}
        </ul>
      </div>
      <div className="sl-workshop-event">
        <h3>StepSmart Lab 01 — The Positioning Layer</h3>
        <dl>
          <div><dt>20 December</dt><dd>Sunday</dd></div>
          <div><dt>Participation</dt><dd>₹99</dd></div>
          <div><dt>Limited to</dt><dd>10 seats</dd></div>
        </dl>
        <a className="sl-workshop-register" href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">
          <span>Strengthen My Next PM Application</span><ArrowRight aria-hidden="true" />
        </a>
        <p className="sl-workshop-caption">Register for the masterclass · Opens in a new tab</p>
      </div>
      <p className="sl-workshop-note">Don’t just discover your gaps. Start working on them.</p>
    </section>
  );
}
