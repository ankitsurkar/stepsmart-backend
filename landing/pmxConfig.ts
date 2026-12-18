/**
 * Single source of truth for PM-X Accelerator programme facts, fees, limits,
 * mentor profiles, approved links, and media asset availability.
 *
 * Updating the next cohort:
 * 1. Update `cohort.cohortMonth`, `cohort.cohortCutoffIso`, `cohort.confirmedSchedule`,
 *    and `cohort.status` below.
 * 2. When the approved January 2027 brochure PDF is placed in `landing/public/Stepsmart_PM-X_Accelerator.pdf`,
 *    set `links.brochurePdfUrl` to `'/Stepsmart_PM-X_Accelerator.pdf'`.
 * 3. When Rahul's approved video, poster, and WebVTT captions are placed in `landing/public/`,
 *    populate `media.rahulVideo.src`, `media.rahulVideo.poster`, and `media.rahulVideo.captionsVtt`.
 */

export type ConcernId =
  | 'few-calls'
  | 'resume-relevance'
  | 'level-compensation'
  | 'interview-performance';

export interface ProfessionalConcernItem {
  id: ConcernId;
  chipLabel: string;
  questionSummary: string;
  whatMentorExamines: string;
  evidenceUsed: string[];
  relevantLayerIds: Array<PmxLayer['id']>;
  relevantLayerLabels: string[];
  relevantTargetId: string;
  relevantActionLabel: string;
  honestBoundary: string;
}

export const PROFESSIONAL_CONCERNS: ProfessionalConcernItem[] = [
  {
    id: 'few-calls',
    chipLabel: 'Getting few interview calls',
    questionSummary: 'You are applying to PM openings with real industry experience, yet screening calls are rare or inconsistent.',
    whatMentorExamines:
      'A mentor checks how your target job descriptions line up with the roles you applied to, whether domain transfer is working for or against you, and where employer signal drops off.',
    evidenceUsed: [
      'Your CV alongside 2–3 recent target job descriptions',
      'Available application response history (which domains replied vs stalled)',
      'One real work decision you led or influenced',
    ],
    relevantLayerIds: ['direction', 'positioning', 'conversion'],
    relevantLayerLabels: ['Direction', 'Positioning', 'Conversion'],
    relevantTargetId: 'how-it-works',
    relevantActionLabel: 'See how the 5 layers find the gap',
    honestBoundary:
      'Selecting this shows what a mentor inspects. It does not diagnose your search or assign an automated plan from a webpage click.',
  },
  {
    id: 'resume-relevance',
    chipLabel: 'Making my resume sound like PM',
    questionSummary: 'Your CV reads like execution in engineering, analysis, QA, BA or ops rather than customer problems, choices and outcomes.',
    whatMentorExamines:
      'A mentor separates delivery tasks from product judgement: which customer or business constraint you clarified, which alternatives you weighed and what you can credibly stand behind.',
    evidenceUsed: [
      'Current resume bullets that describe delivery instead of decisions',
      'One sanitised work sample, brief or product note',
      'What you personally influenced vs what the wider team shipped',
    ],
    relevantLayerIds: ['evidence', 'positioning'],
    relevantLayerLabels: ['Evidence', 'Positioning'],
    relevantTargetId: 'sample-work',
    relevantActionLabel: 'See sample positioning work',
    honestBoundary:
      'StepSmart includes focused review and your revision priorities, not outsourced ghostwriting or unlimited CV rewrites.',
  },
  {
    id: 'level-compensation',
    chipLabel: 'Concern about role level or pay dip',
    questionSummary: 'You have years of experience and want clarity on whether you are targeting the right PM level without underselling or pricing yourself out.',
    whatMentorExamines:
      'A mentor compares your real scope (stakeholder complexity, ambiguity, domain ownership) against role bands you are targeting and discusses realistic trade-offs.',
    evidenceUsed: [
      'Non-salary role scope & decision examples from your recent work',
      'Target PM job levels and company stages you are considering',
      'Constraints around level or compensation trade-offs (no salary disclosure needed)',
    ],
    relevantLayerIds: ['direction', 'positioning'],
    relevantLayerLabels: ['Direction', 'Positioning'],
    relevantTargetId: 'faq',
    relevantActionLabel: 'Read level & fit FAQs',
    honestBoundary:
      'Employers decide hiring bands and compensation. StepSmart helps you choose realistic targets and present senior judgement clearly.',
  },
  {
    id: 'interview-performance',
    chipLabel: 'Converting interviews into offers',
    questionSummary: 'You get into product rounds or assignments, yet struggle to structure trade-offs, metrics or senior product reasoning under follow-up questioning.',
    whatMentorExamines:
      'A mentor reviews a short case response and reconstructs where clarity broke down: problem framing, option comparison, success measures or ownership separation.',
    evidenceUsed: [
      'One short baseline case response',
      'Follow-up points from recent interviews or take-home assignments',
      'Decision rationale behind your own work sample',
    ],
    relevantLayerIds: ['capability', 'conversion'],
    relevantLayerLabels: ['Capability', 'Conversion'],
    relevantTargetId: 'studios',
    relevantActionLabel: 'See interview studio format',
    honestBoundary:
      'Live mock and studio feedback focus on structured product reasoning and clearer trade-off defence.',
  },
];

export interface PmxMentor {
  id: 'sanket' | 'ankit';
  name: string;
  role: string;
  company: string;
  photo: string;
  linkedinUrl: string;
  focus: string;
  exampleQuestion: string;
  badgeBg: string;
}

export interface PmxStoryExcerpt {
  id: string;
  theme: string;
  participant: string;
  excerpt: string;
}

export interface PmxStudio {
  id: string;
  name: string;
  duration: string;
  whatToBring: string;
  cardBg: string;
  tagBg: string;
}

export interface PmxLayer {
  id: 'direction' | 'capability' | 'evidence' | 'positioning' | 'conversion';
  number: string;
  name: string;
  visitorQuestion: string;
  mentorReview: string;
  exampleOutput: string;
  accentBg: string;
}

export interface PmxPickerFollowUpOption {
  id: string;
  label: string;
  nextStep: string;
}

export interface PmxPickerChoice {
  id: 'few-calls' | 'unsure-roles' | 'unsure-work' | 'interviews-no-offers' | 'new-to-pm';
  label: string;
  initialSuggestion: string;
  layers: Array<PmxLayer['id']>;
  layerLabels: string[];
  mentorReviewMaterial: string;
  followUpQuestion: string;
  followUpOptions: PmxPickerFollowUpOption[];
  isBeginner?: boolean;
}

export const PMX_CONFIG = {
  cohort: {
    programmeName: 'PM-X Accelerator',
    cohortMonth: 'January 2027',
    cohortCutoffIso: '2027-01-31',
    duration: '6 weeks',
    scheduleSummary: 'Weekend studios',
    confirmedSchedule: null as string | null,
    pendingScheduleCopy: 'Exact start date and timings will be announced.',
    capacity: 15,
    capacityLabel: '15 participants',
    status: 'Open for 1:1 consultations',
    expiredStatusCopy: 'Upcoming cohort dates are being refreshed. Book a 1:1 consultation for the next schedule.',
  },
  pmxLab: {
    enabled: true,
    label: 'PM-X Lab',
    ctaLabel: 'Register',
    liveLabel: 'Live Now',
    // Sunday Dec 20, 2026 in IST (Asia/Kolkata, UTC+05:30). Update targetTime once exact IST slot is confirmed.
    targetDate: '2026-12-20',
    targetTime: '11:00:00',
    timeZone: 'Asia/Kolkata',
    utcOffset: '+05:30',
    href: '/case-simulator?tab=stones-and-ladders',
  },
  fees: {
    startingPrice: 15000,
    startingPriceFormatted: '₹15,000',
    accelerator: {
      id: 'accelerator' as const,
      name: 'PM-X Accelerator',
      total: 15000,
      totalFormatted: '₹15,000 total',
      description:
        'Already preparing? Review your applications, existing evidence and interview performance. Work on the gaps that matter for your target roles.',
      ctaLabel: 'Discuss Accelerator',
    },
    foundations: {
      id: 'foundations' as const,
      name: 'Accelerator + Foundations',
      total: 20000,
      totalFormatted: '₹20,000 total',
      description:
        'Need fundamentals? Add a structured recorded PM curriculum, recommended learning sequence, weekly briefs, exercises, examples, review criteria and a guided practical project.',
      ctaLabel: 'Discuss Foundations',
    },
    extraFoundationsAmount: '₹5,000',
    extraFoundationsSummary:
      'Structured learning and project preparation. Both options use the same live studios and individual mentor time. Project scoping begins in Week 1 and guided work starts in Week 2. No coding or launch required. Beginners may need more preparation after six weeks.',
    sharedSupportSummary:
      'Five-layer assessment and roadmap, 30 available group studio hours, three individual 30-minute sessions, one individual live mock interview, one focused studio review subject to timely submission, four additional weeks of group support and six months of core platform access.',
    studentInstalments:
      'For eligible students on the ₹15,000 Accelerator, ₹5,000 before the programme, ₹5,000 after Week 2 and ₹5,000 after Week 4.',
  },
  supportLimits: {
    weeklyGroupHours: 5,
    totalGroupHours: 30,
    individualSessionsCount: 3,
    individualSessionMinutes: 30,
    individualMocksCount: 1,
    focusedStudioReviewsCount: 1,
    postCohortGroupWeeks: 4,
    corePlatformAccessMonths: 6,
  },
  refund: {
    shortLine: 'Full refund if you opt out within the first two weeks',
    statement:
      'Opt out within the first two weeks of the programme for a full refund of the amount paid. No deductions. No questions asked.',
  },
  outcomesDisclaimer:
    'Employers make hiring decisions. StepSmart does not guarantee interview calls, referrals, placements or offers.',
  links: {
    calendarUrl: 'https://calendly.com/Sanket-stepsmart',
    earlyAccessUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSeuZ_N4NaSQ8b_UisM3vr6BlJmn895_-GlLUalr35A5TzMeKg/viewform',
    whatsappUrl: 'https://api.whatsapp.com/message/GH5C7YLAYIEHN1?autoload=1&app_absent=0',
    whatsappCommunityUrl: 'https://chat.whatsapp.com/BCeLjXhQHrxFxOlxkb7DPc',
    email: 'admin@stepsmart.net',
    emailHref: 'mailto:admin@stepsmart.net',
    loginHref: '/learn',
    brochurePdfUrl: '/Stepsmart_PM-X_Accelerator.pdf' as string | null,
    brochureFilename: 'Stepsmart_PM-X_Accelerator.pdf',
  },
  media: {
    rahulVideo: {
      src: '/rahul-next-step.mp4' as string | null,
      poster: null as string | null,
      captionsVtt: null as string | null,
    },
  },
  mentors: [
    {
      id: 'sanket',
      name: 'Sanket',
      role: 'Senior PM',
      company: 'Mastercard',
      photo: '/mentor-sanket.webp',
      linkedinUrl: 'https://www.linkedin.com/in/sanketkumar-katore/',
      focus: 'Product sense, behavioural interviews and global fintech products.',
      exampleQuestion: 'What did you personally influence, and what changed for the customer?',
      badgeBg: 'bg-[#FEF08A]',
    },
    {
      id: 'ankit',
      name: 'Ankit',
      role: 'Product Manager 2',
      company: 'Microsoft',
      photo: '/mentor-ankit.webp',
      linkedinUrl: 'https://www.linkedin.com/in/ankit-surkar/',
      focus: 'Product strategy, enterprise AI and early-stage product development.',
      exampleQuestion: 'Which assumption would you test before investing in this idea?',
      badgeBg: 'bg-[#BAE6FD]',
    },
  ] satisfies PmxMentor[],
  stories: [
    {
      id: 'shagun',
      theme: 'Product thinking',
      participant: 'Shagun Chaudhary',
      excerpt: '“This helped me develop my own thought process rather than just memorize frameworks.”',
    },
    {
      id: 'vaibhav',
      theme: 'Interview reasoning',
      participant: 'Vaibhav Itauriya',
      excerpt: '“My interview answers became more structured and I could explain trade-offs and metrics with confidence.”',
    },
    {
      id: 'sanket-bansal',
      theme: 'Resume feedback',
      participant: 'Sanket Bansal',
      excerpt:
        '“I particularly remember how Sanket took regular meetings to discuss my resume pointers and shared his professional perspective on how to improve them.”',
    },
  ] satisfies PmxStoryExcerpt[],
  storiesDisclaimer:
    'These experiences are from previous StepSmart cohorts. The new PM-X Accelerator has a different format.',
  studios: [
    {
      id: 'career-transition',
      name: 'Career Transition',
      duration: '90 min',
      whatToBring: 'A role, application, CV or outreach challenge',
      cardBg: 'bg-[#FEF08A]',
      tagBg: 'bg-white',
    },
    {
      id: 'product-evidence',
      name: 'Product & Evidence',
      duration: '120 min',
      whatToBring: 'A product decision, project question or work sample',
      cardBg: 'bg-[#BAE6FD]',
      tagBg: 'bg-white',
    },
    {
      id: 'interview',
      name: 'Interview',
      duration: '90 min',
      whatToBring: 'A case, interview answer or assignment',
      cardBg: 'bg-[#E9D5FF]',
      tagBg: 'bg-white',
    },
  ] satisfies PmxStudio[],
} as const;

export function isCohortSchedulePending(): boolean {
  return !PMX_CONFIG.cohort.confirmedSchedule;
}

export function isCohortDatePassed(referenceDate: Date = new Date()): boolean {
  const cutoff = new Date(`${PMX_CONFIG.cohort.cohortCutoffIso}T23:59:59`);
  return referenceDate.getTime() > cutoff.getTime();
}

export function getCohortBadgeLabel(referenceDate: Date = new Date()): string {
  if (isCohortDatePassed(referenceDate)) {
    return `${PMX_CONFIG.cohort.programmeName} · Next dates to be confirmed`;
  }
  return `${PMX_CONFIG.cohort.programmeName} · ${PMX_CONFIG.cohort.cohortMonth}`;
}

export const PMX_LAYERS: PmxLayer[] = [
  {
    id: 'direction',
    number: '01',
    name: 'Direction',
    visitorQuestion: 'Which roles fit my background?',
    mentorReview: 'Experience against real job descriptions',
    exampleOutput: 'Opportunity map',
    accentBg: 'bg-[#FEF08A]',
  },
  {
    id: 'capability',
    number: '02',
    name: 'Capability',
    visitorQuestion: 'Can I do the work the role requires?',
    mentorReview: 'Product reasoning and decisions',
    exampleOutput: 'Targeted practice plan',
    accentBg: 'bg-[#BAE6FD]',
  },
  {
    id: 'evidence',
    number: '03',
    name: 'Evidence',
    visitorQuestion: 'What work can I show?',
    mentorReview: 'Existing projects and professional contributions',
    exampleOutput: 'Evidence inventory or revised work sample',
    accentBg: 'bg-[#D1FAE5]',
  },
  {
    id: 'positioning',
    number: '04',
    name: 'Positioning',
    visitorQuestion: 'Can a recruiter see my relevance?',
    mentorReview: 'CV, LinkedIn and professional story',
    exampleOutput: 'Revised profile excerpt',
    accentBg: 'bg-[#E9D5FF]',
  },
  {
    id: 'conversion',
    number: '05',
    name: 'Conversion',
    visitorQuestion: 'Where do applications or interviews stall?',
    mentorReview: 'Application history, outreach and interview responses',
    exampleOutput: 'Application experiment or mock feedback',
    accentBg: 'bg-[#FED7AA]',
  },
];

export const PMX_PICKER_CHOICES: PmxPickerChoice[] = [
  {
    id: 'few-calls',
    label: 'I’m applying but getting few calls.',
    initialSuggestion: 'Compare one target job description with your CV.',
    layers: ['direction', 'positioning', 'conversion'],
    layerLabels: ['Direction', 'Positioning', 'Conversion'],
    mentorReviewMaterial: 'recent applications and CV',
    followUpQuestion: 'Are most applications in a familiar domain?',
    followUpOptions: [
      { id: 'yes', label: 'Yes', nextStep: 'Mark one requirement your CV fails to demonstrate.' },
      { id: 'no', label: 'No', nextStep: 'Compare one familiar-domain role with one new-domain role.' },
      { id: 'unsure', label: 'Unsure', nextStep: 'Group your last five applications by domain.' },
    ],
  },
  {
    id: 'unsure-roles',
    label: 'I’m unsure which PM roles fit me.',
    initialSuggestion: 'List two decisions you influenced at work or on a project.',
    layers: ['direction'],
    layerLabels: ['Direction'],
    mentorReviewMaterial: 'role shortlist',
    followUpQuestion: 'Can you name a customer problem you worked on?',
    followUpOptions: [
      { id: 'yes', label: 'Yes', nextStep: 'Find two PM roles that own a similar problem.' },
      {
        id: 'no-unsure',
        label: 'No or unsure',
        nextStep: 'Start with a workflow you understand and identify who struggles with it.',
      },
    ],
  },
  {
    id: 'unsure-work',
    label: 'I’m unsure what work to show.',
    initialSuggestion: 'Choose one decision you can defend.',
    layers: ['capability', 'evidence'],
    layerLabels: ['Capability', 'Evidence'],
    mentorReviewMaterial: 'work sample',
    followUpQuestion: 'Do you already have a work sample?',
    followUpOptions: [
      { id: 'yes', label: 'Yes', nextStep: 'Add the alternatives considered and evidence behind your choice.' },
      {
        id: 'no',
        label: 'No',
        nextStep: 'Outline one non-confidential example from work, study or volunteering.',
      },
    ],
  },
  {
    id: 'interviews-no-offers',
    label: 'I get interviews but no offers.',
    initialSuggestion: 'Reconstruct the last round that felt difficult.',
    layers: ['capability', 'conversion'],
    layerLabels: ['Capability', 'Conversion'],
    mentorReviewMaterial: 'interview answer',
    followUpQuestion: 'Which round was hardest?',
    followUpOptions: [
      { id: 'case', label: 'Case', nextStep: 'Practise stating the objective before proposing solutions.' },
      { id: 'behavioural', label: 'Behavioural', nextStep: 'Separate your contribution from the team’s.' },
      { id: 'assignment', label: 'Assignment', nextStep: 'Explain one trade-off and a success metric.' },
      { id: 'unsure', label: 'Unsure', nextStep: 'Note the first follow-up that changed your answer.' },
    ],
  },
  {
    id: 'new-to-pm',
    label: 'I’m new to Product Management.',
    initialSuggestion: 'Start with a familiar problem and practise describing the user and need.',
    layers: ['direction', 'capability'],
    layerLabels: ['Direction', 'Capability'],
    mentorReviewMaterial: 'first project scope',
    followUpQuestion: 'Have you applied a PM concept to a real problem?',
    followUpOptions: [
      { id: 'yes', label: 'Yes', nextStep: 'Show your example to a mentor before choosing a plan.' },
      {
        id: 'no-unsure',
        label: 'No or unsure',
        nextStep: 'Explore the guided Foundations pathway and sample brief.',
      },
    ],
    isBeginner: true,
  },
];

export const RAHUL_STORY = {
  label: 'Illustrative story · Rahul is a fictional candidate.',
  heading: 'Would Rahul need to build another project?',
  posterCopy: '4 years in engineering. What counts as product experience?',
  synopsisSentences: [
    'Rahul has spent four years building e-commerce checkout systems and wants to move into Product Management without automatically starting another portfolio project.',
    'Instead, a mentor compares his payment-gateway and failed-transaction work against checkout PM roles to check whether he can explain the customer problem, alternatives and recovery metrics.',
    'His six-week plan builds on what already exists, turning missing evidence and trade-off defence into targeted practice.',
  ],
  narrationBeats: [
    {
      time: '0–10s',
      visual: 'Rahul’s profile and a blank portfolio page',
      narration:
        '“Rahul has spent four years building e-commerce checkout systems. Now he wants to move into Product Management. Should he start another portfolio project?”',
    },
    {
      time: '10–25s',
      visual: 'Checkout, failed payment and retry steps',
      narration:
        '“He’s integrated payment gateways and handled failed transactions. A mentor asks him a different question. What happened to the customer when a payment failed?”',
    },
    {
      time: '25–45s',
      visual: 'A job description beside a sample checkout decision',
      narration:
        '“They compare his experience with checkout PM roles. He can explain the integration. Can he also explain the customer problem, the alternatives and how he would measure recovery?”',
    },
    {
      time: '45–65s',
      visual: 'Sample roadmap with overlapping activities',
      narration:
        '“His plan might start with two relevant roles and one payment recovery decision. He documents what he contributed, identifies missing evidence and practises defending the trade-offs.”',
    },
    {
      time: '65–80s',
      visual: 'Mentor feedback and a revised next step',
      narration:
        '“If his existing work answers the question, he can build on it. If an important skill is missing, that becomes his next exercise. What would your starting point be?”',
    },
  ],
  roadmapNote: 'Illustrative plan. Activities overlap and adapt to feedback.',
  roadmap: [
    {
      week: '1',
      focus: 'Compare target roles and previous applications',
      output: 'Opportunity map and priorities',
    },
    {
      week: '2',
      focus: 'Review checkout and payment recovery experience',
      output: 'Evidence inventory',
    },
    {
      week: '3',
      focus: 'Investigate gaps in product thinking and communication',
      output: 'One revised decision story',
    },
    {
      week: '4',
      focus: 'Test the CV against relevant roles and review responses',
      output: 'Targeted CV and outreach experiment',
    },
    {
      week: '5',
      focus: 'Defend trade-offs and practise a mock when ready',
      output: 'Individual feedback and practice priorities',
    },
    {
      week: '6',
      focus: 'Reassess progress against the five layers',
      output: 'Continued action plan',
    },
  ],
};

export interface SampleWorkPreview {
  id: 'opportunity-map' | 'professional-positioning' | 'interview-feedback';
  title: string;
  tag: string;
  cardBg: string;
  summary: string;
  before?: string;
  after?: string;
  mentorPrompt?: string;
  detailNote: string;
}

export const SAMPLE_WORK_PREVIEWS: SampleWorkPreview[] = [
  {
    id: 'opportunity-map',
    title: 'Opportunity map',
    tag: 'Illustrative example',
    cardBg: 'bg-[#FEF08A]',
    summary: 'Checkout PM | Relevant experience in payment integrations | Investigate ownership of recovery metrics.',
    detailNote:
      'Maps your existing domain and technical touchpoints against live PM job descriptions so you prioritise roles where your background already carries signal.',
  },
  {
    id: 'professional-positioning',
    title: 'Professional positioning',
    tag: 'Illustrative example',
    cardBg: 'bg-[#BAE6FD]',
    summary: 'From “Integrated a payment gateway.” to “Implemented payment gateway integration for checkout and handled transaction failures.”',
    before: 'Integrated a payment gateway.',
    after: 'Implemented payment gateway integration for checkout and handled transaction failures.',
    mentorPrompt: 'What did you personally decide? Which customer outcome can you substantiate?',
    detailNote:
      'Rewrites generic implementation bullets into verifiable ownership without fabricating metrics or inflating titles.',
  },
  {
    id: 'interview-feedback',
    title: 'Interview feedback',
    tag: 'Illustrative example',
    cardBg: 'bg-[#E9D5FF]',
    summary: 'You identified failed transactions. Next, distinguish a failed payment from an abandoned order and define a recovery metric.',
    detailNote:
      'Specific, line-level critique from live studio practice or your individual mock interview so you know exactly what to adjust on the next attempt.',
  },
];

export const ADDITIONAL_POSSIBLE_OUTPUTS = [
  'Transition report',
  'Personal roadmap',
  'Capability plan',
  'Application strategy',
];

export const PMX_FAQS: Array<{ id: string; question: string; answer: string }> = [
  {
    id: 'repeat-course',
    question: 'I’ve completed a PM course. Will I repeat it?',
    answer: 'We review what you know and can demonstrate, then agree on priorities with you.',
  },
  {
    id: 'another-project',
    question: 'Do I need another portfolio project?',
    answer:
      'We look at your existing work first. A new project or smaller work sample may help if something important is missing.',
  },
  {
    id: 'already-interviews',
    question: 'What if I already get interviews?',
    answer:
      'Bring a recent interview question or assignment. You can focus on reasoning, communication, live practice and individual feedback.',
  },
  {
    id: 'beginners-students',
    question: 'Can beginners and students join?',
    answer:
      'Subject to fit. Foundations adds structured learning and guided application. A consultation can help you decide.',
  },
  {
    id: 'all-five-hours',
    question: 'Do I have to attend all five hours?',
    answer: 'No. You can attend any or all of the three weekly studios. Your priorities guide your choice.',
  },
  {
    id: 'personal-feedback',
    question: 'How much personal feedback will I get?',
    answer:
      'Three 30-minute individual mentor sessions, an individual live mock and a scheduled focused studio review with timely submission. Other live reviews are selected.',
  },
  {
    id: 'when-starts',
    question: 'When does it start?',
    answer: 'January 2027. Weekend dates and timings will be announced.',
  },
  {
    id: 'after-six-weeks',
    question: 'What happens after six weeks?',
    answer: 'You have four additional weeks of group support. Core platform access lasts six months.',
  },
  {
    id: 'referral-or-job',
    question: 'Will I get a referral or a job?',
    answer:
      'We help you target roles, demonstrate experience and practise interviews. Hiring decisions remain with employers. No interview, referral, placement or offer is guaranteed.',
  },
  {
    id: 'unsure-after-joining',
    question: 'What if I’m unsure after joining?',
    answer:
      'Opt out within the first two weeks of the programme for a full refund of the amount paid, with no deductions or questions asked.',
  },
];
