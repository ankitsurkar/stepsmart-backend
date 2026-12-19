import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BriefcaseBusiness, Layers, MessagesSquare } from 'lucide-react';
import { PMX_CONFIG } from './pmxConfig';
import masterclassPhoto from './landing-v2-assets/sanket-iit-kanpur.jpg';
import mentorComment from './landing-v2-assets/sanketb-comment-4.png';
import resumeSheet from './landing-v2-assets/sanketb-resume-sheet.png';
import resumeDetail from './landing-v2-assets/sanketb-zoom-line.png';
import './LandingV2Diagram.css';

export const EARLY_ACCESS_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeuZ_N4NaSQ8b_UisM3vr6BlJmn895_-GlLUalr35A5TzMeKg/viewform?usp=publish-editor';

const BLUESTONE_MARGIN_NOTE = 'Check gold margin before discounting. How much profit did gold contribute last year versus this year?';

const HERO_SPECS = [
  { label: 'Duration', value: '6 weeks', detail: 'Weekend studios' },
  { label: 'Cohort', value: 'Up to 12 participants', detail: 'Personalised preparation' },
  { label: 'Mentorship', value: '3 individual sessions', detail: '1 live mock interview' },
  { label: 'Support', value: '4 extra weeks of group support', detail: '6 months of platform access' },
];

const DISCOVERY_EXAMPLES = [
  { effort: '₹70,000 spent on PM education', result: 'No callbacks from direct applications' },
  { effort: '400–500 applications', result: '5–6 HR calls' },
  { effort: '3 shortlists after résumé changes', result: 'Struggled with product assignments' },
];

const APPLICATION_CHOICES = [
  { label: 'Improve the résumé', advice: 'Pick one job description. Can a recruiter find an example of you solving a similar problem in the first half of your résumé?' },
  { label: 'Build another project', advice: 'Look at a project you already have. Does it show how you chose a problem, weighed options and measured the result?' },
  { label: 'Get referrals', advice: 'Choose a role that fits your background. What specific achievement could a colleague point to when recommending you?' },
  { label: 'Apply to more jobs', advice: 'Group your last ten applications by industry and seniority. Which roles use skills you can already demonstrate?' },
];

function ApplicationQuestion() {
  const [choice, setChoice] = useState<typeof APPLICATION_CHOICES[number]>();

  return (
    <div className="mt-9 border-t border-neutral-200 pt-7">
      <fieldset>
        <legend className="text-xl sm:text-2xl font-semibold tracking-tight">
          100 applications. Zero interview calls. What would you change first?
        </legend>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {APPLICATION_CHOICES.map((option) => (
            <label
              key={option.label}
              className={`flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-sm font-medium focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-[#0f6f8f] ${choice === option ? 'border-[#0f6f8f] bg-sky-50' : 'border-neutral-300 hover:border-neutral-700'}`}
            >
              <input type="radio" name="application-change" checked={choice === option}
                onChange={() => setChoice(option)} className="size-4 shrink-0 accent-[#0f6f8f]" />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite">
        {choice && (
          <div className="mt-5 border-l-4 border-[#0f6f8f] pl-4">
            <p className="font-medium">{choice.advice}</p>
            <p className="mt-2 text-sm text-neutral-600">
              Silence alone can’t tell you what went wrong. A mentor can compare your target roles, experience, portfolio and application strategy to help you decide what to change first.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const MENTORS = [
  {
    name: 'Sanket Katore',
    role: 'Senior PM, Mastercard',
    previousRole: 'Data Engineer',
    story: 'Sanket helps you spot product decisions you’ve already made at work and show their impact on customers in your résumé and interviews.',
    challenge: '“Don’t just list features—show me the payment drop-off funnel and the user decision.”',
    reviews: ['Résumé narrative', 'Product sense', 'Mock interviews'],
    image: '/mentor-sanket.webp',
    width: 639,
    height: 734,
    linkedin: 'https://www.linkedin.com/in/sanketkumar-katore/',
  },
  {
    name: 'Ankit Surkar',
    role: 'PM 2, Microsoft',
    previousRole: 'Software Engineer',
    story: 'Ankit builds enterprise AI products at Microsoft. He helps you explain the problem a feature solves and defend the trade-offs you made.',
    challenge: '“Why does this need AI? Define the latency vs. accuracy trade-off first.”',
    reviews: ['AI PRD and evals', 'Technical trade-offs', 'Mock interviews'],
    image: '/mentor-ankit.webp',
    width: 450,
    height: 451,
    linkedin: 'https://www.linkedin.com/in/ankit-surkar/',
  },
];

const FAQS = [
  {
    q: 'Can I do this alongside a full-time job?',
    a: 'Yes. The format is designed around working professionals, with live mentor touchpoints scheduled outside standard work hours and focused weekly deliverables.',
  },
  {
    q: 'Do I need coding or ML engineering experience for AI PM?',
    a: 'No. You need product judgment around AI—framing workflow problems, evaluating outputs, and managing latency, cost, and hallucination trade-offs—not writing model code from scratch.',
  },
  {
    q: 'What happens after I submit the Early Access Google Form?',
    a: 'We review your current background and invite you to a short 1:1 fit conversation to discuss your transition gaps, answer questions, and share exact batch details. There is no payment required to apply.',
  },
];

const STUDIO_DETAILS: Record<string, { icon: typeof Layers; feedback: string }> = {
  'career-transition': {
    icon: BriefcaseBusiness,
    feedback: 'See how closely your experience matches the role and which achievements to highlight in your application.',
  },
  'product-evidence': {
    icon: Layers,
    feedback: 'Check whether your work explains the user problem, the options you considered and why you chose one.',
  },
  interview: {
    icon: MessagesSquare,
    feedback: 'Practise your answer aloud and get feedback on how you structure it and respond to follow-up questions.',
  },
};

const RAHUL_ROADMAP = [
  ['Choose target roles', 'Compare technical PM roles in payments and checkout.'],
  ['Review past work', 'Find product decisions in a payment gateway project.'],
  ['Investigate failed payments', 'Explore why customers abandon checkout after a failed payment.'],
  ['Apply to selected roles', 'Tailor Rahul’s résumé and reach out to payments teams.'],
  ['Take a mock interview', 'Explain the trade-offs behind a checkout decision.'],
  ['Plan the next steps', 'Review responses with a mentor and adjust priorities.'],
];

function PersonalisedRoadmap() {
  return (
    <section id="roadmap" aria-labelledby="roadmap-heading" className="overflow-hidden border-t border-neutral-200 bg-[#f7f8f9]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pt-14 sm:px-8 lg:grid-cols-[5fr_6fr] lg:gap-16 lg:pt-16">
        <div className="lg:pb-16">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.1em] text-neutral-600">Personalised mentorship</p>
          <h2 id="roadmap-heading" className="max-w-[18ch] text-4xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-5xl">
            Your experience shapes your roadmap.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-neutral-700">
            Your mentor reviews your experience and the roles you want to pursue. Together, you build a six-week plan and adjust it as you progress.
          </p>
          <p className="mt-6 max-w-lg border-l-2 border-[#0f6f8f] pl-4 text-sm leading-relaxed text-neutral-600">
            <strong className="font-semibold text-neutral-900">Take Rahul, for example.</strong> He’s spent four years building checkout and payment systems. His plan starts with finding technical PM roles where that experience matters.
          </p>
        </div>

        <figure aria-labelledby="rahul-heading" className="v2-roadmap-preview relative mx-auto w-full max-w-xl rounded-t-3xl border border-b-0 border-neutral-300/70 bg-white/45 px-2 pt-2 shadow-[0_-8px_45px_rgba(15,23,42,0.07)] sm:px-5 sm:pt-5">
          <div className="rounded-t-2xl border border-b-0 border-neutral-200 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-2 border-b border-neutral-200 px-4 py-4 sm:px-7">
              <span className="flex items-center gap-2 text-sm font-semibold tracking-tight">
                <img src="/stepsmart-logo.webp" alt="" width={24} height={24} className="size-6 object-contain" />
                StepSmart
              </span>
              <span className="text-xs text-neutral-600">Illustrative example</span>
            </div>
            <div className="px-4 pb-10 pt-5 sm:px-7 sm:pt-6">
              <h3 id="rahul-heading" className="text-xl font-semibold tracking-tight">Rahul’s six-week roadmap</h3>
              <ol className="mt-5">
                {RAHUL_ROADMAP.map(([title, task], index) => (
                  <li key={title} className="relative pb-5 pl-5 last:pb-0 before:absolute before:bottom-0 before:left-1 before:top-2 before:w-px before:bg-neutral-200 last:before:hidden">
                    <span aria-hidden="true" className="absolute left-0 top-1.5 size-[9px] rounded-full bg-[#0f6f8f] ring-[3px] ring-white" />
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <span className="font-mono text-[11px] uppercase tracking-wide text-[#0f6f8f]">Week 0{index + 1}</span>
                      <span className="text-sm font-semibold">{title}</span>
                    </div>
                    <p className="mt-1 text-[13px] leading-5 text-neutral-600">{task}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#f7f8f9]" />
        </figure>
      </div>
    </section>
  );
}

function LiveStudios() {
  return (
    <section id="studios" aria-labelledby="studios-heading" className="border-t border-neutral-200 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <p className="mb-3 text-xs font-mono uppercase tracking-[0.1em] text-neutral-600">Live weekend studios</p>
        <h2 id="studios-heading" className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-tight">
          Bring the work you’re already doing.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-700">
          Each weekend for six weeks, choose the studios that fit your goals. Your mentor helps you decide where to focus as you progress.
        </p>
        <div className="mt-8 grid divide-y divide-neutral-200 border-y border-neutral-200 md:grid-cols-3 md:divide-x md:divide-y-0 md:py-8">
          {PMX_CONFIG.studios.map((studio) => {
            const { icon: Icon, feedback } = STUDIO_DETAILS[studio.id];
            return (
              <article key={studio.id} className="py-6 md:py-0 md:px-5 lg:px-8 first:md:pl-0 last:md:pr-0">
                <div className="flex items-center justify-between">
                  <Icon aria-hidden="true" size={24} strokeWidth={1.6} className="text-[#0f6f8f]" />
                  <span className="font-mono text-xs text-neutral-600">{studio.duration}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{studio.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700 md:min-h-[3.25em]">
                  <strong className="font-semibold text-neutral-900">Bring </strong>
                  {studio.whatToBring.replace(/^A /, 'a ')}.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">{feedback}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function DiagramReveal({ children }: { children: React.ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current!;
    const pin = pinRef.current!;
    let previous = -1;

    function update() {
      // Sticky displacement runs from zero to the full height of the scroll spacer.
      const distance = track.offsetHeight - pin.offsetHeight;
      if (!distance) return;
      const progress = (pin.getBoundingClientRect().top - track.getBoundingClientRect().top) / distance;
      if (progress === previous) return;
      previous = progress;

      function reveal(name: string, start: number, end: number) {
        const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
        pin.style.setProperty(name, String(t * t * (3 - 2 * t)));
      }

      // Lead each reveal with its connector. Leave the last fifth fully visible.
      reveal('--to-tracker', 0, 0.07);
      reveal('--to-middle', 0.04, 0.22);
      reveal('--middle', 0.10, 0.34);
      reveal('--to-operations', 0.23, 0.36);
      reveal('--to-mentor', 0.40, 0.55);
      reveal('--mentor', 0.49, 0.65);
      reveal('--to-proof', 0.60, 0.71);
      reveal('--proof', 0.62, 0.80);
    }

    const heading = pin.querySelector<HTMLElement>('.v2-diagram-heading')!;
    function measure() {
      const introHeight = heading.offsetHeight + parseFloat(getComputedStyle(heading).marginBottom);
      const availableHeight = document.documentElement.clientHeight - introHeight - 32;
      const pinned = getComputedStyle(pin).position === 'sticky';
      const scale = Math.min(1, track.clientWidth / 1088, pinned ? availableHeight / 566 : 1);
      pin.style.setProperty('--diagram-scale', String(Math.max(0.6, scale)));
      pin.style.setProperty('--intro-height', introHeight + 'px');
      update();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(heading);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', update);
    };
  }, []);

  return (
    <div ref={trackRef} className="v2-diagram-track">
      <div ref={pinRef} className="v2-diagram-pin">{children}</div>
    </div>
  );
}

export function LandingV2() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeRightArtifact, setActiveRightArtifact] = useState<'resume' | 'bluestone'>('resume');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { pathname, hash } = useLocation();
  const homePath = pathname === '/v2' ? '/v2' : '/';

  // The lazy-loaded page can mount after the browser tries to follow the fragment.
  useEffect(() => {
    if (hash !== '#studios' && hash !== '#roadmap') return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-white text-[#111111] antialiased selection:bg-[#111111] selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#111111] focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:rounded-md"
      >
        Skip to main content
      </a>

      {/* Compact single-row site header */}
      <header className="border-b border-neutral-200 bg-white">
        <nav
          aria-label="Primary"
          className="mx-auto max-w-6xl px-6 sm:px-8 py-4 grid grid-cols-[1fr_auto] sm:flex sm:items-center sm:justify-between gap-x-4"
        >
          <Link
            to={homePath}
            aria-current="page"
            className="inline-flex items-center gap-2.5 text-[#111111] font-semibold tracking-tight text-lg w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          >
            <img
              src="/stepsmart-logo.webp"
              alt=""
              width={28}
              height={28}
              loading="eager"
              decoding="async"
              className="w-7 h-7 object-contain shrink-0"
            />
            <span>StepSmart</span>
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="v2-primary-menu"
            className="sm:hidden inline-flex items-center justify-center min-h-[40px] min-w-[40px] px-3 py-2 border border-neutral-300 rounded-md text-sm font-medium text-[#111111] hover:border-[#111111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>

          <ul
            id="v2-primary-menu"
            className={`${
              mobileMenuOpen
                ? 'col-span-2 flex flex-col gap-1 border-t border-neutral-200 pt-3 mt-3'
                : 'hidden'
            } sm:flex sm:flex-row sm:items-center sm:gap-7 sm:border-0 sm:pt-0 sm:mt-0 text-sm font-medium text-neutral-700`}
          >
            <li>
              <a
                href="#mentors"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 sm:py-1.5 border-b border-neutral-100 sm:border-0 hover:text-[#111111] transition-colors"
              >
                Mentors
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 sm:py-1.5 border-b border-neutral-100 sm:border-0 hover:text-[#111111] transition-colors"
              >
                Pricing
              </a>
            </li>
            <li>
              <Link
                to="/resources"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 sm:py-1.5 border-b border-neutral-100 sm:border-0 hover:text-[#111111] transition-colors"
              >
                Resources
              </Link>
            </li>
            <li>
              <a
                href="/learn"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 sm:py-1.5 border-b border-neutral-100 sm:border-0 hover:text-[#111111] transition-colors"
              >
                Login
              </a>
            </li>
            <li className="pt-2 sm:pt-0">
              <a
                href={EARLY_ACCESS_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex w-full sm:w-auto items-center justify-center min-h-[40px] px-4 py-2 rounded-md bg-[#111111] text-white text-sm font-medium hover:bg-neutral-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                Request Early Access
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* 1. Split Editorial Hero + Key Spec Strip */}
        <section aria-labelledby="hero-heading" className="pt-10 pb-10 sm:pt-14 sm:pb-12">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 sm:mb-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-neutral-600 mb-4">
                  PM-X Accelerator · January 2027
                </p>

                <h1
                  id="hero-heading"
                  className="font-semibold tracking-[-0.03em] text-[#111111] leading-[1.1] mb-5"
                  style={{
                    fontSize: 'clamp(2.25rem, 1.5rem + 2.2vw, 3.25rem)',
                    textWrap: 'balance',
                  }}
                >
                  Your path into Product Management starts with what you already know.
                </h1>

                <p
                  className="text-base sm:text-[1.0625rem] text-neutral-700 leading-[1.6] max-w-[46ch] mb-7"
                  style={{ textWrap: 'pretty' }}
                >
                  Find out what’s holding back your transition. Work with experienced PMs to build a personalised
                  six-week plan around your skills and the roles you want to pursue.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={EARLY_ACCESS_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 xl:px-5 py-2.5 rounded-md bg-[#111111] text-white text-sm font-medium hover:bg-neutral-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] w-full sm:w-auto"
                  >
                    <span>Request a transition consultation</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href="#proof"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 xl:px-5 py-2.5 rounded-md border border-[#111111] bg-white text-[#111111] text-sm font-medium hover:bg-neutral-50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] w-full sm:w-auto"
                  >
                    <span>See how it works</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              <figure className="lg:col-span-6">
                <div className="rounded-md border border-neutral-200 overflow-hidden bg-neutral-100 aspect-[4/3]">
                  <img
                    src={masterclassPhoto}
                    alt="Sanket Katore speaking on stage at IIT Kanpur"
                    width={1024}
                    height={768}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-center grayscale contrast-[1.06]"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs font-mono text-neutral-600">
                  Sanket Katore (Senior PM, Mastercard) speaking about product thinking at IIT Kanpur.
                </figcaption>
              </figure>
            </div>

            {/* 4-Column Spec Strip utilizing full desktop width */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-neutral-200 divide-y divide-neutral-200 sm:divide-y-0 lg:divide-x">
              {HERO_SPECS.map((spec) => (
                <div key={spec.label} className="py-4 lg:px-5 first:lg:pl-0 last:lg:pr-0">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-500 mb-1">
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-semibold text-[#111111]">{spec.value}</dd>
                  <dd className="text-xs text-neutral-600 mt-0.5">{spec.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 2. Discovery calls */}
        <section id="proof" aria-labelledby="proof-heading" className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <p className="mb-3 text-xs font-mono uppercase tracking-[0.1em] text-neutral-600">
              What aspiring PMs told us
            </p>
            <h2
              id="proof-heading"
              className="max-w-2xl text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              You’ve done the prep. Why is it still so hard to land a PM role?
            </h2>

            <div className="mt-8 border-t border-neutral-200 pt-7">
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                <dl className="space-y-5">
                  <div>
                    <dt className="font-semibold">How do I show product experience without a PM title?</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-neutral-600">
                      Developers and marketers wondered whether recruiters could see their product skills behind their job titles.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold">How do I know if my work is good enough?</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-neutral-600">
                      Some had finished a course but still needed feedback on their work or help completing a portfolio project.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold">What happens when the interviewer asks why?</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-neutral-600">
                      Even after a shortlist, candidates struggled with product sense questions, strategy and take-home assignments.
                    </dd>
                  </div>
                </dl>

                <div className="self-start rounded-lg border border-neutral-200 bg-neutral-50 px-4 sm:px-6 py-5">
                  <h3 className="text-lg font-semibold tracking-tight">What happened after they applied?</h3>
                  <p className="mt-1 text-xs text-neutral-600">We spoke with 19 aspiring PMs over 23 conversations. Here’s what three of them experienced.</p>
                  <dl className="mt-4 border-t border-neutral-200 divide-y divide-neutral-200">
                    {DISCOVERY_EXAMPLES.map((example) => (
                      <div key={example.effort} className="pt-3 pb-3 last:pb-0">
                        <dt className="text-xs text-neutral-600">{example.effort}</dt>
                        <dd className="mt-1 flex flex-wrap items-baseline gap-x-2 text-sm sm:text-base tabular-nums">
                          <span className="font-semibold">{example.result}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <ApplicationQuestion />
          </div>
        </section>

        {/* 3. Mentors */}
        <section id="mentors" aria-labelledby="mentors-heading" className="border-t border-neutral-200 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <h2 id="mentors-heading" className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em]">
              They’ve made the transition you’re trying to make.
            </h2>
            <p className="mt-4 mb-8 max-w-3xl leading-relaxed text-neutral-700">
              In three one-on-one sessions, you’ll choose which roles to target, review your work with a mentor
              and decide what to work on next.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {MENTORS.map((mentor) => (
                <article
                  key={mentor.name}
                  className="p-6 sm:p-7 rounded-md border border-neutral-200 bg-white flex flex-col"
                >
                  <div className="flex items-center gap-4 sm:gap-5">
                    <img
                      src={mentor.image}
                      alt={`${mentor.name}, ${mentor.role}`}
                      width={mentor.width}
                      height={mentor.height}
                      loading="lazy"
                      decoding="async"
                      className="w-16 h-16 sm:w-28 sm:h-28 rounded-md object-cover object-top border border-neutral-200 shrink-0"
                    />
                    <div className="min-w-0 flex-1 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-x-3">
                      <h3 className="text-base sm:text-lg font-semibold text-[#111111]">{mentor.name}</h3>
                      <p className="text-sm font-medium text-neutral-600 mt-0.5 lg:col-span-2">{mentor.previousRole} → {mentor.role}</p>
                      <a
                        href={mentor.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 lg:mt-0 lg:col-start-2 lg:row-start-1 sm:self-baseline justify-self-start text-xs font-medium text-neutral-700 underline underline-offset-4 hover:text-[#111111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                      >
                        LinkedIn ↗
                      </a>
                    </div>
                  </div>
                  <p className="my-5 text-sm leading-relaxed text-neutral-700">{mentor.story}</p>
                  <blockquote className="border-l-2 border-[#0f6f8f] pl-4 text-lg font-semibold tracking-[-0.015em] text-[#111111] leading-[1.35] mb-6">
                    {mentor.challenge}
                  </blockquote>

                  <div className="mt-auto">
                    <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-500 mb-2">
                      What they review
                    </div>
                    <ul className="flex flex-wrap gap-2" aria-label={`Areas ${mentor.name} reviews`}>
                      {mentor.reviews.map((tag) => (
                        <li
                          key={tag}
                          className="text-xs font-medium text-[#111111] border border-neutral-300 bg-neutral-50 px-2.5 py-1 rounded"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Solo Job-Hunt Chaos (Ramp-style pile) + Clean Outcomes Strip */}
        <section
          id="transitions"
          aria-labelledby="transitions-heading"
          className="border-t border-neutral-200 py-12 sm:py-16 overflow-x-clip"
        >
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <DiagramReveal>
            <div className="v2-diagram-heading text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <h2
                id="transitions-heading"
                className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#111111]"
                style={{ textWrap: 'balance' }}
              >
                Months of prep. Nothing a recruiter can see.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-[1.5]" style={{ textWrap: 'pretty' }}>
                What applying alone looks like, and the one review that changes the page.
              </p>
            </div>

            <div className="lg:hidden flex items-center justify-end text-xs text-neutral-500 mb-3">
              <span>Swipe through the solo prep pile →</span>
            </div>

            {/* Ramp-style scattered UI pile on lg:, horizontal swipe row on mobile */}
            <div className="v2-diagram-canvas relative lg:h-[566px] flex items-start overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-4 -mx-6 px-6 pb-4 lg:mx-0 lg:px-0 lg:pb-0 lg:block">
              {/* Left-to-right flow connectors (Desktop) */}
              <svg
                className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-20"
                viewBox="0 0 1088 566"
                fill="none"
                aria-hidden="true"
              >
                {/* Gmail -> Centered ATS */}
                <path data-connector="middle"
                  d="M312 114 C 368 110, 408 134, 449 138"
                  stroke="#949494"
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                />
                <path data-connector="middle"
                  d="M442 133 L450 138 L442 143"
                  stroke="#949494"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Data Analyst -> Tracker */}
                <path data-connector="tracker"
                  d="M162 304 C 168 312, 158 317, 162 324"
                  stroke="#a3a3a3"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {/* Centered ATS -> Mentor comment */}
                <path data-connector="mentor"
                  d="M638 148 C 674 148, 704 162, 704 180"
                  stroke="#525252"
                  strokeOpacity="0.65"
                  strokeWidth="1.6"
                  strokeDasharray="4 3"
                />
                <path data-connector="mentor"
                  d="M699 174 L704 181 L709 174"
                  stroke="#525252"
                  strokeOpacity="0.65"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Pin 1 -> Pin 1 (Active highlight line in Right Proof Anchor) */}
                <path data-connector="proof"
                  d={
                    activeRightArtifact === 'resume'
                      ? 'M822 192 C 828 194, 830 202, 835 204'
                      : 'M822 202 C 830 214, 830 242, 835 248'
                  }
                  stroke="#111111"
                  strokeOpacity="0.88"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                <path data-connector="proof"
                  d={
                    activeRightArtifact === 'resume'
                      ? 'M829 200 L836 204 L829 208'
                      : 'M829 244 L836 248 L829 252'
                  }
                  stroke="#111111"
                  strokeOpacity="0.88"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* YouTube -> Operations Lead */}
                <path data-connector="operations"
                  d="M642 404 C 674 416, 672 438, 672 458"
                  stroke="#a3a3a3"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              </svg>

              {/* Compact Centered Validation Card: ATS & Recruiter Filter */}
              <div data-reveal="middle" className="w-[216px] shrink-0 snap-center lg:w-[178px] lg:absolute lg:top-[66px] lg:left-1/2 lg:-translate-x-1/2 rounded-xl bg-white shadow-[0_6px_18px_rgba(0,0,0,0.06)] border border-neutral-200/90 p-2.5 z-20">
                <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-neutral-100">
                  <div>
                    <div className="text-[11px] font-semibold text-[#111111] leading-tight">
                      ATS &amp; recruiter filter
                    </div>
                    <div className="text-[9px] text-neutral-500 mt-0.5">Role · Associate / PM</div>
                  </div>
                  <span className="text-[10px] text-neutral-400 leading-none select-none self-start" aria-hidden="true">
                    &times;
                  </span>
                </div>
                <div className="space-y-1.5 text-[10px]">
                  <div>
                    <div className="text-[9px] text-neutral-500 mb-0.5">Keywords scanned</div>
                    <div className="rounded border border-red-300/90 bg-red-50/25 px-2 py-0.5 text-neutral-700 truncate">
                      ETL pipelines, sprint bugs
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] text-neutral-500 mb-0.5">Live PM proof</div>
                    <div className="rounded border border-red-300/90 bg-red-50/25 px-2 py-0.5 text-neutral-400 truncate">
                      None attached
                    </div>
                    <div className="mt-1 text-[9px] text-red-600/90 flex items-center gap-1 font-medium whitespace-nowrap">
                      <span aria-hidden="true">▲</span> Likely screened out
                    </div>
                  </div>
                </div>
              </div>

              {/* ANCHOR 1 (Bottom-Left): Large Stacked Excel Application Tracker */}
              <div data-start="tracker" className="w-[310px] sm:w-[360px] shrink-0 snap-center lg:w-[366px] lg:absolute lg:top-[334px] lg:left-[8px] relative z-10">
                <div
                  className="hidden lg:block absolute -top-2.5 -left-2.5 right-2.5 bottom-2.5 rounded-lg border border-neutral-300 bg-white overflow-hidden shadow-sm"
                  aria-hidden="true"
                >
                  <div className="h-5 bg-[#1b5e39]" />
                </div>
                <div
                  className="hidden lg:block absolute -top-1.5 -left-1.5 right-1.5 bottom-1.5 rounded-lg border border-neutral-300 bg-white overflow-hidden shadow-sm"
                  aria-hidden="true"
                >
                  <div className="h-5 bg-[#1e6840]" />
                </div>
                <div className="relative rounded-lg border border-neutral-300 bg-white overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.1)]">
                  <div className="bg-[#217346] px-3.5 py-2 flex items-center justify-between text-xs text-white">
                    <span className="font-medium">Applications_Tracker.xlsx</span>
                    <span className="text-[11px] text-emerald-100">Saved locally</span>
                  </div>
                  <div className="bg-neutral-100 px-3.5 py-1.5 border-b border-neutral-200 flex items-center gap-2 text-[11px] text-neutral-500">
                    <span className="italic font-serif font-semibold text-neutral-600">fx</span>
                    <span className="bg-white border border-neutral-200 rounded px-2 py-0.5 flex-1 truncate">
                      =Cold_Applications_With_No_PM_Proof
                    </span>
                  </div>
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-neutral-50 border-b border-neutral-200 text-[10px] text-neutral-500">
                        <th className="py-1.5 px-2.5 border-r border-neutral-200 font-normal">A · Company</th>
                        <th className="py-1.5 px-2.5 border-r border-neutral-200 font-normal">B · Role</th>
                        <th className="py-1.5 px-2.5 font-normal">C · Outcome</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 text-neutral-800">
                      <tr>
                        <td className="py-2 px-2.5 border-r border-neutral-100">Consumer Fintech</td>
                        <td className="py-2 px-2.5 border-r border-neutral-100">APM</td>
                        <td className="py-2 px-2.5 text-red-700">Auto-rejected</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-2.5 border-r border-neutral-100">SaaS Platform</td>
                        <td className="py-2 px-2.5 border-r border-neutral-100">PM I</td>
                        <td className="py-2 px-2.5 text-neutral-500">No reply</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-2.5 border-r border-neutral-100">Payments App</td>
                        <td className="py-2 px-2.5 border-r border-neutral-100">APM</td>
                        <td className="py-2 px-2.5 text-neutral-500">Ghosted</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-2.5 border-r border-neutral-100">B2B Logistics</td>
                        <td className="py-2 px-2.5 border-r border-neutral-100">PM</td>
                        <td className="py-2 px-2.5 text-red-700">Auto-rejected</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Left Entry Anchor: Gmail Rejection Thread */}
              <div data-start="email" className="w-[276px] sm:w-[300px] shrink-0 snap-center lg:w-[304px] lg:absolute lg:top-[10px] lg:left-[4px] rounded-xl bg-white shadow-[0_12px_30px_rgba(0,0,0,0.09)] border border-neutral-300/90 overflow-hidden z-20">
                <div className="bg-[#f6f8fc] px-3.5 py-2 border-b border-neutral-200/80 flex items-center justify-between text-xs text-neutral-600">
                  <div className="flex items-center gap-1.5 font-semibold text-[#111111]">
                    <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden="true" />
                    <span>Gmail · Updates</span>
                  </div>
                  <span className="text-[10px] text-neutral-500">Inbox</span>
                </div>
                <div className="p-3.5 space-y-2.5 text-[11.5px]">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10.5px] text-neutral-500 mb-0.5">
                      <span className="font-semibold text-[#111111] truncate">no-reply@greenhouse.io</span>
                      <span className="shrink-0">Tue</span>
                    </div>
                    <div className="text-xs font-semibold text-[#111111] mb-0.5">Update on Associate PM role</div>
                    <p className="text-neutral-600 leading-[1.4]">
                      We are looking for candidates with direct PM experience.
                    </p>
                  </div>
                  <div className="pt-2 border-t border-neutral-100">
                    <div className="flex items-center justify-between gap-2 text-[10.5px] text-neutral-500 mb-0.5">
                      <span className="font-medium text-neutral-800 truncate">Workday · Recruiting</span>
                      <span className="shrink-0">Mon</span>
                    </div>
                    <div className="text-[11px] font-medium text-neutral-800 truncate">
                      Thank you for applying — Product Manager
                    </div>
                  </div>
                  <div className="pt-1.5 border-t border-neutral-100 text-[10px] text-neutral-400 truncate">
                    Lever · Application received — no update
                  </div>
                </div>
              </div>

              {/* Floating Single Mentor Comment / Case Insight Card (High-contrast Pivot -> Right Payoff) */}
              <div data-reveal="mentor" className="hidden lg:flex flex-col w-[166px] absolute top-[184px] left-[656px] rounded-xl bg-white p-2.5 shadow-[0_12px_28px_rgba(17,17,17,0.12)] border border-[#111111] z-30">
                <span
                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#111111] text-white font-mono text-[10px] font-bold flex items-center justify-center shadow-sm"
                  aria-hidden="true"
                >
                  1
                </span>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span
                    className="w-4 h-4 rounded-full bg-[#111111] text-white text-[9px] font-semibold flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    M
                  </span>
                  <span className="text-[10px] font-semibold text-[#111111]">
                    Mentor comment
                  </span>
                </div>
                {activeRightArtifact === 'resume' ? (
                  <img
                    src={mentorComment}
                    alt="Real Google Docs mentor comment: Highlight Usability testing"
                    width={267}
                    height={41}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto rounded border border-neutral-300/80 block"
                  />
                ) : (
                  <p className="text-[10px] text-neutral-800 leading-[1.4] rounded border border-neutral-200/80 bg-neutral-50 px-2 py-1.5">
                    {BLUESTONE_MARGIN_NOTE}
                  </p>
                )}
              </div>

              {/* Dual-Artifact Switcher Above Right Proof Anchor (Desktop) */}
              <div data-reveal="proof"
                role="tablist"
                aria-label="Proof artifacts"
                className="hidden lg:inline-flex items-center gap-0.5 p-0.5 rounded-full border border-[#111111]/30 bg-neutral-200/95 shadow-sm absolute top-[2px] right-0 z-30"
              >
                <button
                  id="proof-tab-resume"
                  type="button"
                  role="tab"
                  aria-selected={activeRightArtifact === 'resume'}
                  aria-controls="proof-viewer-panel"
                  onClick={() => setActiveRightArtifact('resume')}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                      e.preventDefault();
                      setActiveRightArtifact('bluestone');
                      document.getElementById('proof-tab-bluestone')?.focus();
                    }
                  }}
                  className={`px-2.5 py-1 rounded-full font-mono text-[9.5px] whitespace-nowrap transition-all cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                    activeRightArtifact === 'resume'
                      ? 'bg-white text-[#111111] font-semibold shadow-sm border border-[#111111]/35'
                      : 'text-[#262626] font-medium hover:text-[#111111] hover:bg-white/85 hover:shadow-xs border border-transparent'
                  }`}
                >
                  Resume &middot; after review
                </button>
                <button
                  id="proof-tab-bluestone"
                  type="button"
                  role="tab"
                  aria-selected={activeRightArtifact === 'bluestone'}
                  aria-controls="proof-viewer-panel"
                  onClick={() => setActiveRightArtifact('bluestone')}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                      e.preventDefault();
                      setActiveRightArtifact('resume');
                      document.getElementById('proof-tab-resume')?.focus();
                    }
                  }}
                  className={`px-2.5 py-1 rounded-full font-mono text-[9.5px] whitespace-nowrap transition-all cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                    activeRightArtifact === 'bluestone'
                      ? 'bg-white text-[#111111] font-semibold shadow-sm border border-[#111111]/35'
                      : 'text-[#262626] font-medium hover:text-[#111111] hover:bg-white/85 hover:shadow-xs border border-transparent'
                  }`}
                >
                  Case study &middot; BlueStone RCA
                </button>
              </div>

              {/* Subtle Stacked Artifact Sheet Edge Behind Active Viewer (Desktop) */}
              <div data-reveal="proof"
                className="hidden lg:block absolute top-[31px] left-[844px] w-[250px] h-[342px] rounded-lg border border-[#111111]/25 bg-neutral-100 shadow-xs pointer-events-none z-0"
                aria-hidden="true"
              />

              {/* ANCHOR 2 (Top-Right): High-Contrast Payoff PDF Reader — Resume_after_review.pdf | BlueStone_Product_RCA */}
              <div data-reveal="proof"
                id="proof-viewer-panel"
                role="tabpanel"
                aria-labelledby={activeRightArtifact === 'resume' ? 'proof-tab-resume' : 'proof-tab-bluestone'}
                className="w-[286px] shrink-0 snap-center lg:w-[250px] lg:absolute lg:top-[36px] lg:left-[838px] rounded-lg bg-[#f1f3f5] shadow-[0_20px_48px_rgba(17,17,17,0.14)] border-2 border-[#111111] z-10 overflow-visible"
              >
                {/* Mobile-only compact 2-pill switcher inside the swipe card */}
                <div className="lg:hidden px-2 pt-2 pb-1.5 bg-[#e9ecef] border-b border-neutral-300/70 rounded-t-lg flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveRightArtifact('resume')}
                    className={`flex-1 min-w-0 truncate py-1 px-2 rounded-full font-mono text-[9.5px] font-medium transition-colors cursor-pointer ${
                      activeRightArtifact === 'resume'
                        ? 'bg-white text-[#111111] shadow-xs border border-[#111111]/25'
                        : 'text-neutral-800 hover:bg-white/60'
                    }`}
                  >
                    Resume &middot; review
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveRightArtifact('bluestone')}
                    className={`flex-1 min-w-0 truncate py-1 px-2 rounded-full font-mono text-[9.5px] font-medium transition-colors cursor-pointer ${
                      activeRightArtifact === 'bluestone'
                        ? 'bg-white text-[#111111] shadow-xs border border-[#111111]/25'
                        : 'text-neutral-800 hover:bg-white/60'
                    }`}
                  >
                    BlueStone RCA
                  </button>
                </div>

                <div className="bg-[#e9ecef] px-2.5 py-1 flex items-center justify-between text-[9px] text-neutral-700 border-b border-neutral-300/80 lg:rounded-t-lg">
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                    <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                    <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
                  </div>
                  <span className="truncate max-w-[175px] font-medium">
                    {activeRightArtifact === 'resume' ? 'Resume_after_review.pdf' : 'BlueStone_Product_RCA · Stages 5–7'}
                  </span>
                  <span className="w-3" aria-hidden="true" />
                </div>

                <div className="bg-[#f8f9fa] px-2.5 py-1 flex items-center justify-between text-[8.5px] text-neutral-500 border-b border-neutral-200">
                  <span>
                    {activeRightArtifact === 'resume' ? '1 / 1 · Contact links cropped' : 'PM-X solved case'}
                  </span>
                  {activeRightArtifact === 'resume' ? (
                    <span className="bg-neutral-200 text-neutral-700 px-1.5 py-0.5 rounded text-[8px] font-medium">
                      Reviewed
                    </span>
                  ) : (
                    <a
                      href="/case-simulator?tab=bluestone-rca"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-neutral-100 text-[#111111] ring-1 ring-inset ring-[#111111]/25 px-1.5 py-0.5 rounded text-[8px] font-medium hover:underline"
                    >
                      Open live simulator &#8599;
                    </a>
                  )}
                </div>

                <div className="p-1.5 bg-[#eef0f3] lg:rounded-b-lg">
                  {activeRightArtifact === 'resume' ? (
                    <div className="relative bg-white shadow-sm">
                      <img
                        src={resumeSheet}
                        alt="Redacted real PM resume showing Axis Bank PPO, Autoviton, Enest SkillTech, and PMx capstone with usability testing highlighted"
                        width={2262}
                        height={2756}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto block select-none"
                      />
                      <span
                        className="absolute top-[34.6%] h-[1.8%] left-[53.8%] w-[11.6%] rounded-[1px] bg-neutral-900/15 ring-1 ring-[#111111]/85"
                        aria-hidden="true"
                      />
                      {/* Enlarged Callout Line Strip with Pin 1 so usability testing reads clearly at 100% zoom */}
                      <div
                        className="hidden lg:flex items-center gap-1.5 absolute top-[38.5%] -left-2 -right-1 rounded-md bg-white border-2 border-[#111111] shadow-[0_10px_22px_rgba(17,17,17,0.16)] px-1.5 py-1 z-20"
                        aria-hidden="true"
                      >
                        <span className="w-4 h-4 rounded-full bg-[#111111] text-white font-mono text-[9px] font-bold flex items-center justify-center shrink-0">
                          1
                        </span>
                        <div className="relative flex-1">
                          <img
                            src={resumeDetail}
                            alt=""
                            width={592}
                            height={42}
                            className="w-full h-auto block"
                          />
                          <span className="absolute top-0 bottom-0 left-[34.6%] w-[40.4%] rounded-[2px] bg-neutral-900/10 ring-1 ring-[#111111]/75" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white shadow-sm p-2.5 lg:h-[292px] flex flex-col justify-between text-[#111111] space-y-2">
                      <div>
                        <div className="flex items-start justify-between gap-1.5 pb-1.5 border-b border-neutral-200">
                          <div>
                            <div className="text-[11px] font-semibold leading-tight">BlueStone: Product RCA</div>
                            <div className="text-[8.5px] text-neutral-500 mt-0.5">
                              PM &middot; Digital Commerce (Illustrative)
                            </div>
                          </div>
                          <span className="font-mono text-[8px] px-1.5 py-0.5 rounded border border-neutral-200 bg-neutral-50 text-neutral-600 shrink-0">
                            11 stages
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5 mt-2">
                          <div className="rounded border border-neutral-200 bg-neutral-50/70 px-2 py-1.5">
                            <div className="text-[8px] text-neutral-500">Revenue (YoY)</div>
                            <div className="text-[9.5px] font-semibold mt-0.5">
                              &#8377;100 Cr &rarr; &#8377;105 Cr
                            </div>
                            <div className="text-[8px] font-mono text-emerald-700">+5%</div>
                          </div>
                          <div className="rounded border border-red-200 bg-red-50/40 px-2 py-1.5">
                            <div className="text-[8px] text-neutral-500">Gross Profit</div>
                            <div className="text-[9.5px] font-semibold mt-0.5">
                              &#8377;20.0 Cr &rarr; &#8377;17.1 Cr
                            </div>
                            <div className="text-[8px] font-mono text-red-700">-15% (-&#8377;2.9 Cr)</div>
                          </div>
                        </div>

                        <div className="mt-1.5 rounded bg-neutral-50 border border-neutral-200/80 px-2 py-1 text-[8px] text-neutral-600">
                          Sessions +10% (10L&rarr;11L) &middot; CVR 2.0%&rarr;1.9% &middot; ATC 12%&rarr;11%
                        </div>
                      </div>

                      {/* Highlighted Root Cause Callout (aligned with Pin 1 connector) */}
                      <div className="rounded-md border-2 border-[#111111] bg-neutral-50 p-2 relative -mx-0.5">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span
                            className="w-4 h-4 rounded-full bg-[#111111] text-white font-mono text-[9px] font-bold flex items-center justify-center shrink-0"
                            aria-hidden="true"
                          >
                            1
                          </span>
                          <span className="text-[9px] font-semibold text-[#111111]">
                            Gold gross profit fell ₹2.70 Cr
                          </span>
                        </div>
                        <p className="text-[9px] leading-snug text-neutral-700">
                          Gold revenue grew 25%, but margin fell from 22% to 14%.
                        </p>
                        <p className="mt-1 text-[9px] font-mono text-[#111111]">₹13.20 Cr → ₹10.50 Cr</p>
                      </div>

                      <div className="pt-1 border-t border-neutral-200 flex items-center justify-between gap-1 text-[8px]">
                        <span className="text-neutral-500 truncate">North Star: Digital Gross Profit</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile-only chip + single note/comment footer inside swipe card */}
                <div className="lg:hidden bg-white p-2.5 border-t border-neutral-200 space-y-2 rounded-b-lg">
                  {activeRightArtifact === 'resume' ? (
                    <>
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#111111]/25 bg-neutral-100 text-[#111111] font-mono text-[9.5px] font-medium">
                        Real student resume &middot; after mentor review
                      </div>
                      <div className="flex items-center gap-1.5 rounded border border-[#111111] bg-white px-1.5 py-1">
                        <span className="w-4 h-4 rounded-full bg-[#111111] text-white font-mono text-[9px] font-bold flex items-center justify-center shrink-0">
                          1
                        </span>
                        <div className="relative flex-1">
                          <img
                            src={resumeDetail}
                            alt="Enlarged resume line: validated via usability testing & crafted"
                            width={592}
                            height={42}
                            className="w-full h-auto block"
                          />
                          <span
                            className="absolute top-0 bottom-0 left-[34.6%] w-[40.4%] rounded-[2px] bg-neutral-900/10 ring-1 ring-[#111111]/75"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-medium text-neutral-700 mb-1">Mentor comment</div>
                        <img
                          src={mentorComment}
                          alt="Real Google Docs mentor comment: Highlight Usability testing"
                          width={267}
                          height={41}
                          loading="lazy"
                          decoding="async"
                          className="h-6 w-auto max-w-full rounded border border-neutral-300/80 block"
                        />
                      </div>
                    </>
                  ) : (
                    <div>
                      <div className="text-[10px] font-medium text-neutral-700 mb-1">Mentor comment</div>
                      <p className="text-[10px] text-neutral-800 leading-[1.4] rounded border border-neutral-200 bg-neutral-50 px-2 py-1.5">
                        {BLUESTONE_MARGIN_NOTE}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Smaller Supporting Card: Browser Tabs / Video Playlist + Spinner Fade */}
              <div data-reveal="middle" className="w-[268px] shrink-0 snap-center lg:w-[232px] lg:absolute lg:top-[264px] lg:left-[418px] rounded-xl bg-white shadow-[0_8px_24px_rgba(0,0,0,0.07)] border border-neutral-200/80 overflow-hidden z-20 lg:[mask-image:linear-gradient(to_bottom,black_76%,transparent)]">
                <div className="bg-neutral-100 px-2 pt-1.5 flex items-center gap-1 border-b border-neutral-200 text-[10px]">
                  <span className="bg-white rounded-t px-2 py-1 font-medium text-[#111111] border-x border-t border-neutral-200 truncate">
                    YouTube · Mocks
                  </span>
                  <span className="px-1.5 py-1 text-neutral-500 truncate">Notion</span>
                  <span className="px-1.5 py-1 text-neutral-500 truncate">PRD Notes</span>
                </div>
                <div className="p-3 space-y-2">
                  <div className="rounded bg-neutral-900 text-white p-2.5">
                    <div className="flex items-center justify-between text-[9px] text-neutral-300 mb-1">
                      <span>PM Playlist</span>
                      <span>Paused</span>
                    </div>
                    <div className="text-[11px] font-medium leading-[1.3]">
                      How to Answer Product Sense Questions
                    </div>
                    <div className="mt-2 h-1 w-full bg-neutral-700 rounded overflow-hidden">
                      <div className="h-full w-1/3 bg-red-600" />
                    </div>
                  </div>
                  <div className="flex items-center justify-center py-1.5 text-neutral-400">
                    <span
                      className="w-4 h-4 rounded-full border-2 border-neutral-300 border-t-neutral-600 animate-spin"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <article data-reveal="proof" className="w-[258px] shrink-0 snap-center lg:absolute lg:top-[416px] lg:left-[830px] rounded-xl bg-white shadow-[0_12px_28px_rgba(17,17,17,0.09)] border border-[#111111]/85 overflow-hidden z-10">
                <h3 className="bg-neutral-100 px-3 py-1.5 border-b border-neutral-300/80 font-mono text-[11px] font-semibold text-[#111111]">
                  Student PRD · MediNest
                </h3>
                <div className="px-3 py-2 space-y-1 text-[11px] leading-snug">
                  <p className="font-semibold">Two boxes of the same medicine expire on different dates.</p>
                  <p className="text-neutral-700">
                    Jiya tracks expiry per pack so a household can see which box expires first.
                  </p>
                  <a
                    href="https://www.stepsmart.net/portfolios/jiya/docs/medinest-prd.pdf#page=12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 font-medium underline underline-offset-2 focus-visible:outline-2"
                  >
                    Read the product decision <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>

              {/* Floating Bubble #1 (Muted Before-State Voice) */}
              <div className="hidden lg:flex w-[244px] absolute top-[236px] left-[36px] rounded-xl bg-neutral-50/95 border border-neutral-200 px-3.5 py-2.5 shadow-[0_6px_16px_rgba(0,0,0,0.05)] items-center gap-2.5 z-30 opacity-90">
                <div
                  className="w-7 h-7 rounded-full bg-neutral-500 text-white text-[11px] font-semibold flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  A
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-medium text-neutral-500">Data Analyst</div>
                  <p className="text-xs text-neutral-800 leading-[1.35]">
                    Resume has metrics, still filtered out for zero PM title.
                  </p>
                </div>
              </div>

              {/* Floating Bubble #2 (Muted Before-State Voice, Cleanly below YouTube & clear left of MediNest PRD) */}
              <div data-reveal="middle" className="hidden lg:flex w-[264px] absolute top-[460px] left-[534px] rounded-xl bg-neutral-50/95 border border-neutral-200 px-3.5 py-2.5 shadow-[0_6px_16px_rgba(0,0,0,0.05)] items-center gap-2.5 z-30 opacity-90">
                <div
                  className="w-7 h-7 rounded-full bg-neutral-500 text-white text-[11px] font-semibold flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  O
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-medium text-neutral-500">Operations Lead</div>
                  <p className="text-xs text-neutral-800 leading-[1.35]">
                    Worried I would sound like I’m faking it without real PM work.
                  </p>
                </div>
              </div>
            </div>
            </DiagramReveal>

            <p className="mt-3 text-[11px] text-neutral-500 text-center">
              Real student resume snippet shown with name &amp; contact links cropped (written consent &amp; plain pre-comment draft pending before launch). BlueStone RCA figures illustrative from stepsmart.net.
            </p>

          </div>
        </section>

        {/* 5. Personalised roadmap */}
        <PersonalisedRoadmap />

        {/* 6. Live studios */}
        <LiveStudios />

        {/* 7. Previous cohorts */}
        <section aria-labelledby="cohort-heading" className="pb-12 sm:pb-16">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
                <h2 id="cohort-heading" className="text-lg font-semibold text-[#111111]">Cohort transitions</h2>
                <p className="text-xs sm:text-sm text-neutral-600">
                  Real alumni outcomes from previous batches
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    name: 'Triya',
                    transition: 'Business Analyst → PM, ACKO',
                    quote: '“The resume repositioning, mock interviews, and mentor feedback were invaluable.”',
                  },
                  {
                    name: 'Nishtha',
                    transition: 'PM, Amex',
                    quote: '“Breaking case studies into clear, actionable chunks helped me land my first PM role.”',
                  },
                  {
                    name: 'Riya',
                    transition: 'PM, Bajaj',
                    quote: '“I now think in complete systems: how teams connect and business goals tie to decisions.”',
                  },
                  {
                    name: 'Nishant',
                    transition: 'Student → APM Intern, Surepass',
                    quote: '“From zero interview calls to landing a PM internship in under a month.”',
                  },
                ].map((alum) => (
                  <figure
                    key={alum.name}
                    className="p-4 rounded-md border border-neutral-200 bg-white flex flex-col justify-between gap-3"
                  >
                    <blockquote className="text-xs sm:text-sm text-[#111111] leading-[1.5]">
                      {alum.quote}
                    </blockquote>
                    <figcaption className="pt-2.5 border-t border-neutral-100">
                      <div className="text-xs font-semibold text-[#111111]">{alum.name}</div>
                      <div className="font-mono text-[11px] text-neutral-600 mt-0.5">{alum.transition}</div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. Pricing, Honest Fit, Early Access & FAQs */}
        <section id="pricing" aria-labelledby="pricing-heading" className="border-t border-neutral-200 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
              <h2
                id="pricing-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111111]"
              >
                Pricing and early access
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 leading-[1.5] max-w-[50ch]">
                Simple, transparent pricing with zero hidden upsells. You only pay after your 1:1 fit conversation.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
              <div className="lg:col-span-7 p-6 sm:p-8 rounded-md border border-[#111111] bg-white flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs uppercase tracking-wider text-neutral-600">
                      PERSONALIZED AI PM PROGRAMME
                    </span>
                    <span className="font-mono text-[11px] text-neutral-600">DRAFT LAYOUT</span>
                  </div>

                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]">
                      ₹XX,XXX
                    </span>
                    <span className="text-sm text-neutral-600">final tuition TBD · installments available</span>
                  </div>

                  <p className="text-sm text-neutral-700 leading-[1.6] mb-6">
                    Small, personalised cohort focused on turning your existing experience into PM proof.
                  </p>

                  <ul className="space-y-2.5 text-sm text-[#111111] mb-8">
                    <li className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-neutral-500">·</span>
                      <span>1:1 resume, LinkedIn, and PM narrative repositioning</span>
                    </li>
                    <li className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-neutral-500">·</span>
                      <span>Real domain AI workflow product + mentor-reviewed PRD</span>
                    </li>
                    <li className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-neutral-500">·</span>
                      <span>Live mock interview sparring with Sanket &amp; Ankit</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <a
                    href={EARLY_ACCESS_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md bg-[#111111] text-white text-sm sm:text-base font-medium hover:bg-neutral-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  >
                    <span>Request Early Access</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <p className="text-xs text-neutral-600 mt-2.5 text-center">
                    No payment required to apply · 2-minute Google Form
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 rounded-md border border-neutral-200 bg-neutral-50 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="text-base font-semibold text-[#111111] mb-4">Our honest boundaries</h3>
                  <ul className="space-y-3 text-sm text-neutral-700 leading-[1.5]">
                    <li>
                      <strong className="font-semibold text-[#111111] block">No fake job guarantees</strong>
                      We build real proof and interview readiness—not false placement promises.
                    </li>
                    <li>
                      <strong className="font-semibold text-[#111111] block">Small &amp; personalised</strong>
                      Strictly capped so mentors review your actual work, not 400-person webinars.
                    </li>
                    <li>
                      <strong className="font-semibold text-[#111111] block">1-week full refund</strong>
                      If it isn&rsquo;t the right fit after week one, full refund without friction.
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-neutral-200">
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-neutral-600 mb-2">
                    After you apply
                  </h3>
                  <ol className="space-y-1.5 text-xs text-neutral-700">
                    <li className="flex items-baseline gap-2.5">
                      <span className="font-mono text-neutral-500 shrink-0">01</span>
                      <span>Submit 2-min Early Access Google Form</span>
                    </li>
                    <li className="flex items-baseline gap-2.5">
                      <span className="font-mono text-neutral-500 shrink-0">02</span>
                      <span>Short 1:1 fit call (not a sales pitch)</span>
                    </li>
                    <li className="flex items-baseline gap-2.5">
                      <span className="font-mono text-neutral-500 shrink-0">03</span>
                      <span>Confirm format, schedule &amp; seat</span>
                    </li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Asymmetric FAQ Split utilizing full width */}
            <div className="border-t border-neutral-200 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              <div className="lg:col-span-4">
                <h3 className="text-lg font-semibold text-[#111111] mb-2">Common questions</h3>
                <p className="text-sm text-neutral-600 leading-[1.5]">
                  Clear answers before you spend two minutes on the form.
                </p>
              </div>
              <div className="lg:col-span-8 divide-y divide-neutral-200 border-y border-neutral-200">
                {FAQS.map((faq) => (
                  <details key={faq.q} className="group py-4">
                    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-medium text-sm sm:text-base text-[#111111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]">
                      <span>{faq.q}</span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-neutral-500 group-open:rotate-45 transition-transform"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm text-neutral-700 leading-[1.6] max-w-[65ch]">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-neutral-200 py-10">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-neutral-600">
          <div>
            <span className="font-semibold text-[#111111]">StepSmart</span> · administrator@stepsmart.net
          </div>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
            <Link to="/resources" className="hover:text-[#111111] transition-colors">
              Resources
            </Link>
            <Link to="/blog" className="hover:text-[#111111] transition-colors">
              Blog
            </Link>
            <Link to="/case-simulator" className="hover:text-[#111111] transition-colors">
              Case Simulator
            </Link>
            <a href="/learn" className="hover:text-[#111111] transition-colors">
              Login
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default LandingV2;
