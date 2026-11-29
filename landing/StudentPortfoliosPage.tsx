import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ExternalLink,
  Download,
  FileText,
  Award,
  Briefcase,
  Code,
  Sparkles,
  MapPin,
  Mail,
  Phone,
  Linkedin,
  Github,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Layers,
  Terminal,
  Smartphone,
  Calendar,
  BookOpen,
  Target,
  Search,
  Zap,
  Globe,
  TrendingUp,
  UserCheck
} from 'lucide-react';
import { Logo, AnnouncementBanner } from './AppBrutalism';

interface Project {
  title: string;
  category: string;
  year?: string;
  summary: string[];
  highlights: string[];
  tags: string[];
  image: string;
  liveUrl?: string;
  repoUrl?: string;
}

interface CaseStudy {
  title: string;
  type: string;
  description: string;
  url: string;
  kicker?: string;
}

interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  summary?: string;
  points?: string[];
  image?: string;
}

interface StudentPortfolioData {
  id: 'jiya' | 'aaditya';
  name: string;
  firstName: string;
  role: string;
  targetRole: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github?: string;
  photo: string;
  resumeUrl: string;
  originalSiteUrl: string;
  tagline: string;
  intro: string;
  bioParagraphs: string[];
  stats: { value: string; label: string }[];
  featuredProject: Project;
  caseStudies: CaseStudy[];
  experience: Experience[];
  skills?: { group: string; items: string[] }[];
  documents: { title: string; type: string; description: string; url: string }[];
}

const STUDENTS: Record<'jiya' | 'aaditya', StudentPortfolioData> = {
  jiya: {
    id: 'jiya',
    name: 'Jiya Maikhuri',
    firstName: 'Jiya',
    role: 'Software Engineer',
    targetRole: 'Associate Product Manager / PM',
    location: 'Greater Noida, Delhi NCR',
    email: 'jiya.maikhuri02@gmail.com',
    phone: '+91 99974 91565',
    linkedin: 'https://www.linkedin.com/in/jiya-maikhuri-9b15871aa',
    photo: '/portfolios/jiya/images/jiya.jpg',
    resumeUrl: '/portfolios/jiya/docs/jiya-maikhuri-resume.pdf',
    originalSiteUrl: 'https://jiya-maikhuri-portfolio.vercel.app/',
    tagline: 'Enterprise engineering rigor paired with customer-first product execution.',
    intro: 'Software Engineer at Coforge with 2 years of experience turning complex business needs into intuitive enterprise features. StepSmart PM-X Accelerator graduate ready for APM and Product roles.',
    bioParagraphs: [
      'I build enterprise products and think like a product person while doing it. For the last two years at Coforge, I have turned business needs into features that people actually use.',
      'I enjoy the messy middle: untangling workflows, chasing edge cases, and getting product and engineering teams working towards the exact same goal.'
    ],
    stats: [
      { value: '2 Years', label: 'Enterprise Experience' },
      { value: '10K+', label: 'Onboardings Supported' },
      { value: '200+', label: 'Global Funds Handled' },
      { value: 'PM-X', label: 'StepSmart Certified' }
    ],
    featuredProject: {
      title: 'MediNest',
      category: 'Personal Project · Health at Home',
      year: '2026',
      summary: [
        'A household medicine cabinet that lives entirely in the browser. It keeps track of what medicines a family has, where they are kept, when they expire, and when they will run out.',
        'There is no account and no server: every record stays on the device. It works offline and installs like a progressive web application.'
      ],
      highlights: [
        'Tracks each pack separately, so two boxes of the same medicine with different expiry dates never get mixed up',
        'Groups medicines by how soon they expire and shows the exact date to restock by, plus a consolidated shopping list',
        'Family profiles, designated storage places, a daily dose checklist, and calendar export for medicine reminders',
        'Built on Angular signals with zero third-party packages, ensuring it never loses a change even if a tab closes mid-save'
      ],
      tags: ['Angular', 'TypeScript', 'IndexedDB', 'Offline PWA', 'Signals Architecture'],
      image: '/portfolios/jiya/images/medinest.png'
    },
    caseStudies: [
      {
        title: 'Alive: From Supply to Frequency',
        type: 'Product Teardown',
        kicker: 'Curated Experiences Marketplace',
        description:
          'A teardown of the Bengaluru startup behind curated weekend experiences. It covers user personas, discovery & booking UX, the creator supply model, unit economics, and growth bets — concluding with a product brief for an "Alive Pass" recurring membership model.',
        url: '/portfolios/jiya/docs/alive-teardown.pdf'
      },
      {
        title: 'Spotify is Not a Music App',
        type: 'Product Teardown',
        kicker: 'Recommendation Architecture & Funnel',
        description:
          'Analyzing Spotify as a recommendation machine: the Free-to-Premium conversion funnel, a crowded Home screen layout, steerable personalization algorithms, and non-music formats. Concludes with three RICE-ranked bets and a 12-month execution roadmap.',
        url: '/portfolios/jiya/docs/spotify-teardown.pdf'
      },
      {
        title: 'MediNest PRD: Requirements Document',
        type: 'Product Requirements (PRD)',
        kicker: 'End-to-End Spec',
        description:
          'The comprehensive PRD behind MediNest: problem statement, non-goals, user personas, user stories, functional requirements, offline-first data model, core success metrics, and a staged release roadmap.',
        url: '/portfolios/jiya/docs/medinest-prd.pdf'
      }
    ],
    experience: [
      {
        role: 'Software Engineer',
        company: 'Coforge',
        location: 'Greater Noida, India',
        period: 'Oct 2024 — Present',
        summary:
          'Shipping investor onboarding, compliance, and workflow features across investor, fund administrator, and fund manager portals. Supporting 10,000+ onboardings across 200+ funds and 70+ international regulatory jurisdictions.',
        image: '/portfolios/jiya/images/coforge.png'
      },
      {
        role: 'Engineering Intern',
        company: 'ESDS Software Solutions',
        location: 'Mumbai, India',
        period: 'Jul 2022 — Aug 2022',
        summary:
          'Learned how enterprise cloud, hosting, co-location, and cybersecurity infrastructure services are packaged, priced, SLA-contracted, and delivered to enterprise clients.',
        image: '/portfolios/jiya/images/esds.webp'
      }
    ],
    skills: [
      {
        group: 'Product Management',
        items: [
          'User Journey Mapping',
          'PRD Authoring',
          'Feature Prioritization',
          'Edge Case Mapping',
          'Product Teardowns',
          'Release Roadmapping',
          'Stakeholder Alignment',
          'User Empathy'
        ]
      },
      {
        group: 'Technical & Engineering',
        items: [
          'Angular',
          'TypeScript',
          'IndexedDB / PWA',
          'RESTful Services',
          'State Management',
          'JavaScript / HTML5 / CSS3',
          'Git & CI/CD',
          'Enterprise Portals'
        ]
      }
    ],
    documents: [
      {
        title: 'Jiya Maikhuri Resume',
        type: 'PDF Document',
        description: 'Comprehensive resume with experience, engineering achievements, and PM foundations.',
        url: '/portfolios/jiya/docs/jiya-maikhuri-resume.pdf'
      },
      {
        title: 'Product Management Foundations Certificate',
        type: 'StepSmart Verified',
        description: 'PM-X Accelerator certification by StepSmart, covering PM logic, problem breakdowns, and interview prep.',
        url: '/portfolios/jiya/docs/pm-x-certificate.pdf'
      }
    ]
  },
  aaditya: {
    id: 'aaditya',
    name: 'Aaditya Partap Singh',
    firstName: 'Aaditya',
    role: 'Software Engineer (Java Full Stack)',
    targetRole: 'Associate Product Manager',
    location: 'Greater Noida, India',
    email: 'aidtyaaps13@gmail.com',
    phone: '+91 8295676860',
    linkedin: 'https://www.linkedin.com/in/aditya-partap-singh-13aps/',
    github: 'https://github.com/aditya13-partapsingh',
    photo: '/portfolios/aditya/images/profile.jpeg',
    resumeUrl: '/portfolios/aditya/docs/Aditya_Partap_Singh_Resume.pdf',
    originalSiteUrl: 'https://aditya-partap-singh-portfolio.vercel.app/',
    tagline: 'Turning user problems into products people rely on, with an engineer’s sense of what it takes to ship.',
    intro:
      'Software engineer moving into product management. Two years of building customer-facing banking systems taught me how products get built; a PM internship at Techjockey and PM-X certification taught me how to decide what to build.',
    bioParagraphs: [
      'I’m a Software Engineer (Java Full Stack) at Coforge, building customer-facing digital banking features for Santander. Working across Spring Boot microservices, REST APIs, and Angular front ends has shown me how ideas turn into shipped features, and where they get stuck along the way.',
      'Product is where I want to build my career. At Techjockey I ran market and user research, wrote 10+ PRDs, and launched GTM campaigns. Since then I’ve designed and built Handled, and published extensive product teardowns, competitive analyses, and market research. I’m looking for an Associate Product Manager role where my engineering background helps me work closely with developers, scope realistically, and ship what users need.'
    ],
    stats: [
      { value: '2+ Yrs', label: 'Full-Stack Banking Dev' },
      { value: '10+', label: 'PRDs & Feature Specs' },
      { value: '6+', label: 'Deep-Dive Case Studies' },
      { value: '15+', label: 'Core Technologies & Tools' }
    ],
    featuredProject: {
      title: 'Handled',
      category: 'Shared Responsibility Tracker',
      year: '2026',
      summary: [
        'A shared operational space for families, roommates, and small squads where every responsibility (bills, utilities, grocery restocking, rent) has an explicit owner, deadline, and status.',
        'Its signature "No Owner" detection algorithm flags critical tasks nobody has claimed before deadlines hit, preventing the bystander effect where everyone assumes someone else is handling it.'
      ],
      highlights: [
        'Tactile dashboard with No-Owner, Overdue, Due-Today, and Done-This-Week summary tiles, plus one-click Claim and weighted workload Auto-assign',
        'Recurring tasks from daily to yearly with automatic owner rotation — completing one schedules the next and passes responsibility',
        'Productivity insights on workload distribution, frequently missed tasks, and weekly completion trends with one-click rebalancing',
        'Calendar syncing, contextual reminder notifications, member on-time reliability rates, invite-code squads, and theme switching'
      ],
      tags: ['AI Integration', 'Angular', 'TypeScript', 'Workload Balancing Algorithm', 'PWA'],
      image: '/portfolios/aditya/images/handled-mobile.png',
      liveUrl: 'https://handled-shared-responsibility-track.vercel.app/home',
      repoUrl: 'https://github.com/aditya13-partapsingh/Handled-Shared-responsibility-tracker'
    },
    caseStudies: [
      {
        title: 'Handled PRD v2: Staged Launch & Strategy',
        type: 'Product Requirements (PRD)',
        kicker: 'Full Product Specification',
        description:
          'Product requirements for Handled reworked after a senior PM review: validation hypotheses, addressable market sizing, WhatsApp reminder strategy, activation funnel, escalation rules, analytics tracking plan, and staged rollout.',
        url: '/portfolios/aditya/docs/Handled_PRD.pdf'
      },
      {
        title: 'Alive App: Can a Weekend Become a Habit?',
        type: 'Product Teardown',
        kicker: 'Two-Sided Marketplace Dynamics',
        description:
          'Teardown of Alive experiences marketplace: creator economics, supply aggregation, city-by-city expansion barriers, competitor positioning, and three RICE-scored experiments to drive 30-day repeat bookings.',
        url: '/portfolios/aditya/docs/Alive_Product_Teardown.pdf'
      },
      {
        title: 'Spotify, Seen from an Indian Phone',
        type: 'Product Teardown',
        kicker: 'Emerging Market Monetization',
        description:
          'Analyzing why India is Spotify’s toughest market: the Free-plan paywall, average revenue per user (ARPU) vs. YouTube Free competition, with three RICE-scored growth bets to accelerate premium conversions.',
        url: '/portfolios/aditya/docs/Spotify_Product_Teardown.pdf'
      },
      {
        title: 'PlayStation 5: From Console to Platform',
        type: 'Product Teardown',
        kicker: 'Hardware to Ecosystem Platform',
        description:
          'How Sony converted the PS5 into a recurring platform and where experience value leaks: business model breakdown, seven core gamer journeys audited end to end, three product bets, and a RICE-ranked roadmap.',
        url: '/portfolios/aditya/docs/PlayStation5_Product_Teardown.pdf'
      },
      {
        title: 'UPI: Same Rail, Different Bets',
        type: 'Competitive Analysis',
        kicker: 'PhonePe vs Google Pay vs Paytm',
        description:
          'PhonePe, Google Pay, and Paytm all run on the same zero-fee UPI infrastructure. Analyzes where each app actually differentiates, how monetization occurs, the impact of the proposed 30% market cap, and strategic bets.',
        url: '/portfolios/aditya/docs/UPI_Competitive_Analysis.pdf'
      },
      {
        title: 'EV Charging: Finding One That Works',
        type: 'Market Research',
        kicker: 'Infrastructure & Consumer Pain Points',
        description:
          'Who relies on EV charging apps across India and why public charging remains erratic: customer segments, seven failure modes ranked by frequency and severity, root cause analysis, and five high-leverage product opportunities.',
        url: '/portfolios/aditya/docs/EV_Charging_Market_Research.pdf'
      }
    ],
    experience: [
      {
        role: 'Software Engineer – Java Full Stack',
        company: 'Coforge',
        location: 'Greater Noida, India',
        period: 'Oct 2024 — Present',
        points: [
          'Delivered 10+ customer-facing banking features across responsible banking, card controls, and support flows for Santander digital banking.',
          'Implemented a 48-hour cooling-off period for gambling transaction blocks, adhering to regulatory mandates while boosting customer safety via contextual nudges.',
          'Owned the complete frontend of the Payments Control module, providing fraud checks via Kingfisher integration.',
          'Upgraded 10+ Spring Boot microservices, enhancing system uptime and reducing transaction failure rates.',
          'Architected and enhanced 20+ REST APIs in Java & Spring Boot, accelerating data communication across banking microservices.'
        ]
      },
      {
        role: 'Product Management Intern',
        company: 'Techjockey',
        location: 'Delhi, India',
        period: 'Jun 2024 — Sep 2024',
        points: [
          'Conducted market and user research across 7+ video editing software tools, evaluating buyer pain points, competitive pricing, and recommending Filmora.',
          'Authored 10+ PRDs and requirement specs establishing target user personas, core friction points, feature roadmaps, and positioning.',
          'Analyzed user funnels and campaign metrics across 15+ customer touchpoints to refine product messaging and go-to-market execution.',
          'Collaborated with Product, Marketing, and Design squads to launch Filmora GTM campaigns, achieving a 2.7% CTR on initial rollout.'
        ]
      }
    ],
    skills: [
      {
        group: 'Product Management',
        items: [
          'Product Strategy',
          'PRD Authoring',
          'User & Market Research',
          'A/B Testing & Funnels',
          'Customer Journey Mapping',
          'Feature Prioritization (RICE)',
          'Product Metrics & KPIs',
          'GTM Strategy',
          'Agile / Scrum',
          'Stakeholder Alignment'
        ]
      },
      {
        group: 'Technical & Engineering',
        items: [
          'Java',
          'Spring Boot',
          'Microservices Architecture',
          'REST APIs',
          'Angular',
          'TypeScript',
          'MySQL',
          'Docker',
          'Postman / Bruno',
          'Git / GitHub',
          'Harbor',
          'Power BI'
        ]
      }
    ],
    documents: [
      {
        title: 'Aditya Partap Singh Resume',
        type: 'PDF Document',
        description: 'Complete CV highlighting full-stack banking engineering and PM internship experience.',
        url: '/portfolios/aditya/docs/Aditya_Partap_Singh_Resume.pdf'
      },
      {
        title: 'Product Management Foundations Certificate',
        type: 'StepSmart Verified',
        description: 'PM-X Accelerator credential by StepSmart certifying mastery of product logic, PRDs, and case prep.',
        url: '/portfolios/aditya/docs/Product_Management_Certificate.pdf'
      },
      {
        title: 'AWS Certified Cloud Practitioner',
        type: 'AWS Official',
        description: 'Official Amazon Web Services certification validating cloud architecture and services understanding.',
        url: '/portfolios/aditya/docs/AWS_Certified_Cloud_Practitioner.pdf'
      }
    ]
  }
};

export function StudentPortfoliosPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const studentParam = searchParams.get('student');
  
  const [activeStudent, setActiveStudent] = useState<'jiya' | 'aaditya'>(
    studentParam === 'aaditya' ? 'aaditya' : 'jiya'
  );

  useEffect(() => {
    if (studentParam === 'aaditya' || studentParam === 'jiya') {
      setActiveStudent(studentParam);
    }
  }, [studentParam]);

  const handleSelectStudent = (id: 'jiya' | 'aaditya') => {
    setActiveStudent(id);
    setSearchParams({ student: id });
  };

  const student = STUDENTS[activeStudent];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111111] font-sans antialiased selection:bg-[#FFF3A7] selection:text-[#111111]">
      <AnnouncementBanner />

      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-[#FFFFFF] border-b-[3px] border-[#111111] shadow-[0_4px_0px_0px_rgba(17,17,17,1)]">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Logo toHome={true} />
            <nav className="hidden md:flex items-center gap-6 text-sm font-black text-[#111111]">
              <Link to="/professionals" className="hover:underline decoration-2 decoration-[#188ab2] underline-offset-4">
                For Professionals
              </Link>
              <Link to="/students" className="hover:underline decoration-2 decoration-[#188ab2] underline-offset-4">
                For Students
              </Link>
              <Link to="/resources" className="hover:underline decoration-2 decoration-[#188ab2] underline-offset-4">
                Resources
              </Link>
              <Link to="/blog" className="hover:underline decoration-2 decoration-[#188ab2] underline-offset-4">
                Blog
              </Link>
              <span className="bg-[#FFF3A7] border-2 border-[#111111] px-2 py-0.5 text-xs font-black shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] rotate-[-1deg]">
                Student Portfolios 🎓
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/students#enroll"
              className="hidden sm:inline-flex items-center gap-2 bg-[#188ab2] text-white border-2 border-[#111111] px-4 py-2 font-black text-xs uppercase shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(17,17,17,1)] transition-all cursor-pointer"
            >
              Join PM-X Batch ➜
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Header Section */}
      <section className="pt-12 pb-10 px-6 border-b-[3px] border-[#111111] bg-[#FFFFFF] relative overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          {/* Top category sticker */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="bg-[#D1FAE5] text-[#111111] border-2 border-[#111111] px-3 py-1 font-black text-xs uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
              🎓 StepSmart PM-X Talent Showcase
            </span>
            <span className="bg-[#E0F2FE] text-[#111111] border-2 border-[#111111] px-3 py-1 font-black text-xs uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
              Verified Portfolios & PRDs
            </span>
          </div>

          {/* Headline with signature rotated yellow block */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight md:leading-[1.15] mb-6">
            Real People. Real PRDs.{' '}
            <span className="inline-block bg-[#FFF3A7] border-[3px] border-[#111111] px-3 py-1 text-[#111111] font-black rotate-[-1.5deg] shadow-[4px_4px_0px_0px_rgba(17,17,17,1)]">
              Real Outcomes.
            </span>
          </h1>

          <p className="text-base md:text-xl font-bold text-slate-700 max-w-3xl leading-relaxed mb-8">
            Explore how StepSmart PM-X graduates merge strong engineering foundations with high-rigor product thinking. Inspect their live applications, product teardowns, RICE roadmaps, and full PRDs.
          </p>

          {/* Student Selection Tabs (Tactile Neobrutalist design) */}
          <div className="mt-8 pt-6 border-t-2 border-[#111111]/20">
            <div className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#188ab2]" />
              Select Student Portfolio:
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
              {/* Tab: Jiya */}
              <button
                type="button"
                onClick={() => handleSelectStudent('jiya')}
                className={`flex items-center gap-4 p-4 border-[3px] border-[#111111] transition-all duration-150 cursor-pointer text-left select-none ${
                  activeStudent === 'jiya'
                    ? 'bg-[#FFF3A7] shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] translate-x-[-2px] translate-y-[-2px]'
                    : 'bg-[#FFFFFF] shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] hover:bg-slate-50 hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(17,17,17,1)]'
                }`}
              >
                <div className="relative">
                  <img
                    src={STUDENTS.jiya.photo}
                    alt="Jiya Maikhuri"
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#111111] shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  {activeStudent === 'jiya' && (
                    <div className="absolute -bottom-1 -right-1 bg-[#188ab2] text-white p-0.5 rounded-full border border-[#111111]">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-lg text-[#111111]">Jiya Maikhuri</span>
                    {activeStudent === 'jiya' && (
                      <span className="bg-[#111111] text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-none">
                        Active
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-bold text-[#188ab2]">
                    Software Engineer → APM / PM
                  </div>
                  <div className="text-[11px] font-bold text-slate-600 mt-0.5">
                    Coforge · MediNest PWA · 3 Case Teardowns
                  </div>
                </div>
              </button>

              {/* Tab: Aaditya */}
              <button
                type="button"
                onClick={() => handleSelectStudent('aaditya')}
                className={`flex items-center gap-4 p-4 border-[3px] border-[#111111] transition-all duration-150 cursor-pointer text-left select-none ${
                  activeStudent === 'aaditya'
                    ? 'bg-[#FFF3A7] shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] translate-x-[-2px] translate-y-[-2px]'
                    : 'bg-[#FFFFFF] shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] hover:bg-slate-50 hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(17,17,17,1)]'
                }`}
              >
                <div className="relative">
                  <img
                    src={STUDENTS.aaditya.photo}
                    alt="Aaditya Partap Singh"
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#111111] shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  {activeStudent === 'aaditya' && (
                    <div className="absolute -bottom-1 -right-1 bg-[#188ab2] text-white p-0.5 rounded-full border border-[#111111]">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-lg text-[#111111]">Aaditya Partap Singh</span>
                    {activeStudent === 'aaditya' && (
                      <span className="bg-[#111111] text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-none">
                        Active
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-bold text-[#188ab2]">
                    Java Full Stack Dev → Associate PM
                  </div>
                  <div className="text-[11px] font-bold text-slate-600 mt-0.5">
                    Santander / Coforge · Handled App · 6 Teardowns
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Student Portfolio Workspace */}
      <main className="container mx-auto max-w-6xl px-6 py-12">
        {/* Profile Card */}
        <section className="bg-[#FFFFFF] border-[3px] border-[#111111] p-6 md:p-10 shadow-[8px_8px_0px_0px_rgba(17,17,17,1)] mb-12 relative">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Student Photo */}
            <div className="relative shrink-0">
              <div className="w-36 h-36 md:w-44 md:h-44 bg-[#FFF3A7] border-[3px] border-[#111111] shadow-[5px_5px_0px_0px_rgba(17,17,17,1)] overflow-hidden">
                <img
                  src={student.photo}
                  alt={student.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-3 bg-[#D1FAE5] border-2 border-[#111111] py-1 px-2 text-[11px] font-black uppercase text-center shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] flex items-center justify-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0f6f8f]" /> PM-X Certified
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h2 className="text-3xl md:text-4xl font-black text-[#111111]">{student.name}</h2>
                <span className="bg-[#188ab2] text-white border-2 border-[#111111] px-2.5 py-0.5 text-xs font-extrabold uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
                  Target: {student.targetRole}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-600 mb-4">
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-[#188ab2]" />
                  {student.role}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#188ab2]" />
                  {student.location}
                </span>
              </div>

              <p className="text-base md:text-lg font-bold text-[#111111] leading-relaxed mb-6 italic bg-[#FFF3A7]/40 p-3 border-l-4 border-[#188ab2]">
                "{student.tagline}"
              </p>

              {/* Contact Links & Resume Bar */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${student.email}`}
                  className="inline-flex items-center gap-1.5 bg-[#FFFFFF] border-2 border-[#111111] px-3 py-1.5 text-xs font-black shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] hover:bg-[#FFF3A7] transition-all"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {student.email}
                </a>

                <a
                  href={`tel:${student.phone}`}
                  className="inline-flex items-center gap-1.5 bg-[#FFFFFF] border-2 border-[#111111] px-3 py-1.5 text-xs font-black shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] hover:bg-[#FFF3A7] transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {student.phone}
                </a>

                <a
                  href={student.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#0077b5] text-white border-2 border-[#111111] px-3 py-1.5 text-xs font-black shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] hover:opacity-95 transition-all"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn <ExternalLink className="w-3 h-3" />
                </a>

                {student.github && (
                  <a
                    href={student.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#24292e] text-white border-2 border-[#111111] px-3 py-1.5 text-xs font-black shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] hover:opacity-95 transition-all"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                <a
                  href={student.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#188ab2] text-white border-2 border-[#111111] px-4 py-1.5 text-xs font-black uppercase shadow-[2.5px_2.5px_0px_0px_rgba(17,17,17,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Resume
                </a>

                <a
                  href={student.originalSiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#FFF3A7] text-[#111111] border-2 border-[#111111] px-3 py-1.5 text-xs font-black shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] hover:bg-[#FACC15] transition-all"
                >
                  <Globe className="w-3.5 h-3.5" />
                  Live Portfolio Site <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {student.stats.map((stat, i) => (
            <div
              key={i}
              className="bg-[#FFFFFF] border-[3px] border-[#111111] p-5 shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] text-center select-none"
            >
              <div className="text-3xl md:text-4xl font-black text-[#188ab2] mb-1">{stat.value}</div>
              <div className="text-xs font-extrabold uppercase text-slate-700 tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </section>

        {/* Bio / Perspective */}
        <section className="bg-[#FFFFFF] border-[3px] border-[#111111] p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-[#FFF3A7] border-2 border-[#111111] px-2.5 py-0.5 text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
              Perspective
            </span>
            <h3 className="text-xl md:text-2xl font-black text-[#111111]">
              Why Product & Engineering Synergy Matters
            </h3>
          </div>
          <div className="space-y-4 text-slate-800 font-bold leading-relaxed text-sm md:text-base">
            {student.bioParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        {/* Featured Project Showcase */}
        <section className="mb-14">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-[#FEE2E2] border-2 border-[#111111] px-2.5 py-0.5 text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
                  FLAGSHIP BUILD
                </span>
                <h3 className="text-2xl md:text-3xl font-black text-[#111111]">
                  Featured Product Case Project
                </h3>
              </div>
              <p className="text-sm font-bold text-slate-600 mt-1">
                A live, functional product built end-to-end to solve a real human friction point.
              </p>
            </div>
          </div>

          <div className="bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[8px_8px_0px_0px_rgba(17,17,17,1)] p-6 md:p-10">
            <div className="grid md:grid-cols-12 gap-8 items-start">
              {/* Project Image & Live Badges */}
              <div className="md:col-span-5 flex flex-col items-center">
                <div className="w-full bg-slate-100 border-[3px] border-[#111111] shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] p-2">
                  <img
                    src={student.featuredProject.image}
                    alt={student.featuredProject.title}
                    className="w-full h-auto object-cover border border-[#111111]/20"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>

                {/* Project Links */}
                <div className="w-full flex flex-col gap-2.5 mt-4">
                  {student.featuredProject.liveUrl && (
                    <a
                      href={student.featuredProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#188ab2] text-white border-2 border-[#111111] py-2.5 px-4 font-black text-sm uppercase shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] transition-all"
                    >
                      Open Live Application <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {student.featuredProject.repoUrl && (
                    <a
                      href={student.featuredProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#FFFFFF] text-[#111111] border-2 border-[#111111] py-2 px-4 font-black text-xs uppercase shadow-[2.5px_2.5px_0px_0px_rgba(17,17,17,1)] hover:bg-[#FFF3A7] transition-all"
                    >
                      <Github className="w-4 h-4" /> View GitHub Repository <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Project Details */}
              <div className="md:col-span-7">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-black uppercase text-[#188ab2] tracking-wider">
                    {student.featuredProject.category}
                  </span>
                  {student.featuredProject.year && (
                    <span className="text-xs font-bold text-slate-500">· {student.featuredProject.year}</span>
                  )}
                </div>

                <h4 className="text-3xl font-black text-[#111111] mb-4">
                  {student.featuredProject.title}
                </h4>

                <div className="space-y-3 mb-6 text-slate-800 font-bold leading-relaxed text-sm md:text-base">
                  {student.featuredProject.summary.map((sum, i) => (
                    <p key={i}>{sum}</p>
                  ))}
                </div>

                <div className="mb-6 bg-[#F8FAFC] border-2 border-[#111111] p-4 shadow-[3px_3px_0px_0px_rgba(17,17,17,1)]">
                  <div className="text-xs font-black uppercase text-[#111111] tracking-wider mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4 text-[#188ab2]" /> Key Product Features & Highlights:
                  </div>
                  <ul className="space-y-2.5 text-xs md:text-sm font-bold text-slate-700">
                    {student.featuredProject.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="bg-[#188ab2] text-white p-0.5 rounded-none shrink-0 mt-0.5 border border-[#111111]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {student.featuredProject.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-[#EDE9FE] border-2 border-[#111111] px-2.5 py-1 text-xs font-black shadow-[1.5px_1.5px_0px_0px_rgba(17,17,17,1)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Teardowns, PRDs & Case Studies Grid */}
        <section className="mb-14">
          <div className="mb-6">
            <div className="flex items-center gap-2">
              <span className="bg-[#FFF3A7] border-2 border-[#111111] px-2.5 py-0.5 text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
                PM DOCUMENTATION
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-[#111111]">
                Product Teardowns, PRDs & Case Studies ({student.caseStudies.length})
              </h3>
            </div>
            <p className="text-sm font-bold text-slate-600 mt-1">
              Rigorous product analysis, market sizing, feature specifications, and experiment roadmaps produced during and after PM-X.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {student.caseStudies.map((cs, i) => (
              <div
                key={i}
                className="bg-[#FFFFFF] border-[3px] border-[#111111] p-6 shadow-[5px_5px_0px_0px_rgba(17,17,17,1)] flex flex-col justify-between hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_rgba(17,17,17,1)] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-[#D1FAE5] border-2 border-[#111111] px-2 py-0.5 text-[11px] font-black uppercase shadow-[1.5px_1.5px_0px_0px_rgba(17,17,17,1)]">
                      {cs.type}
                    </span>
                    {cs.kicker && (
                      <span className="text-[10px] font-extrabold text-[#188ab2] uppercase tracking-wider truncate max-w-[130px]">
                        {cs.kicker}
                      </span>
                    )}
                  </div>

                  <h4 className="text-lg font-black text-[#111111] mb-2 leading-snug">
                    {cs.title}
                  </h4>

                  <p className="text-xs font-bold text-slate-600 leading-relaxed mb-6">
                    {cs.description}
                  </p>
                </div>

                <div className="pt-4 border-t-2 border-[#111111]/10 mt-auto">
                  <a
                    href={cs.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full bg-[#FFFFFF] text-[#111111] border-2 border-[#111111] py-2 px-3 text-xs font-black uppercase shadow-[2.5px_2.5px_0px_0px_rgba(17,17,17,1)] hover:bg-[#188ab2] hover:text-white transition-all"
                  >
                    <FileText className="w-3.5 h-3.5" /> Read Full PDF Document <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="mb-14">
          <div className="mb-6">
            <div className="flex items-center gap-2">
              <span className="bg-[#E0F2FE] border-2 border-[#111111] px-2.5 py-0.5 text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
                TRACK RECORD
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-[#111111]">
                Work & Internship Experience
              </h3>
            </div>
            <p className="text-sm font-bold text-slate-600 mt-1">
              Production engineering roles with tangible business impact and user volume.
            </p>
          </div>

          <div className="space-y-6">
            {student.experience.map((exp, i) => (
              <div
                key={i}
                className="bg-[#FFFFFF] border-[3px] border-[#111111] p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(17,17,17,1)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b-2 border-[#111111]/10">
                  <div className="flex items-center gap-3">
                    {exp.image && (
                      <div className="w-12 h-12 bg-slate-50 border-2 border-[#111111] p-1 shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] flex items-center justify-center shrink-0">
                        <img
                          src={exp.image}
                          alt={exp.company}
                          className="max-w-full max-h-full object-contain"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                    <div>
                      <h4 className="text-xl font-black text-[#111111]">{exp.role}</h4>
                      <div className="text-xs font-extrabold text-[#188ab2] uppercase tracking-wide">
                        {exp.company} · {exp.location}
                      </div>
                    </div>
                  </div>

                  <span className="bg-[#FFF3A7] border-2 border-[#111111] px-3 py-1 text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] self-start sm:self-center">
                    {exp.period}
                  </span>
                </div>

                {exp.summary && (
                  <p className="text-sm md:text-base font-bold text-slate-800 leading-relaxed">
                    {exp.summary}
                  </p>
                )}

                {exp.points && exp.points.length > 0 && (
                  <ul className="space-y-2.5 text-xs md:text-sm font-bold text-slate-700">
                    {exp.points.map((pt, j) => (
                      <li key={j} className="flex items-start gap-2.5">
                        <span className="text-[#188ab2] font-black shrink-0">➜</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Skills & Competencies */}
        {student.skills && (
          <section className="mb-14">
            <div className="mb-6">
              <div className="flex items-center gap-2">
                <span className="bg-[#EDE9FE] border-2 border-[#111111] px-2.5 py-0.5 text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
                  TOOLKIT
                </span>
                <h3 className="text-2xl md:text-3xl font-black text-[#111111]">
                  Skills Matrix & Toolchain
                </h3>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {student.skills.map((grp, i) => (
                <div
                  key={i}
                  className="bg-[#FFFFFF] border-[3px] border-[#111111] p-6 shadow-[5px_5px_0px_0px_rgba(17,17,17,1)]"
                >
                  <h4 className="text-lg font-black text-[#111111] mb-4 pb-2 border-b-2 border-[#111111]/10 flex items-center gap-2">
                    {grp.group === 'Product Management' ? (
                      <Target className="w-5 h-5 text-[#188ab2]" />
                    ) : (
                      <Code className="w-5 h-5 text-[#188ab2]" />
                    )}
                    {grp.group}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {grp.items.map((skill, j) => (
                      <span
                        key={j}
                        className="bg-[#F8FAFC] border-2 border-[#111111] px-3 py-1 text-xs font-black shadow-[1.5px_1.5px_0px_0px_rgba(17,17,17,1)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Downloads & Certificates Section */}
        <section className="mb-16">
          <div className="mb-6">
            <div className="flex items-center gap-2">
              <span className="bg-[#FFF3A7] border-2 border-[#111111] px-2.5 py-0.5 text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
                VERIFIED ASSETS
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-[#111111]">
                Official Certifications & Documents
              </h3>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {student.documents.map((doc, i) => (
              <div
                key={i}
                className="bg-[#FFFFFF] border-[3px] border-[#111111] p-6 shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Award className="w-6 h-6 text-[#188ab2]" />
                    <span className="bg-[#D1FAE5] border-2 border-[#111111] px-2 py-0.5 text-[10px] font-black uppercase">
                      {doc.type}
                    </span>
                  </div>
                  <h4 className="font-black text-base text-[#111111] mb-2">{doc.title}</h4>
                  <p className="text-xs font-bold text-slate-600 mb-6">{doc.description}</p>
                </div>
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-[#FFF3A7] border-2 border-[#111111] py-2 px-3 text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] hover:bg-[#FACC15] transition-all"
                >
                  <Download className="w-3.5 h-3.5" /> Download / View PDF
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Switch to Other Student Banner */}
        <section className="bg-[#FFF3A7] border-[3px] border-[#111111] p-8 shadow-[8px_8px_0px_0px_rgba(17,17,17,1)] text-center mb-16 select-none">
          <h3 className="text-2xl md:text-3xl font-black text-[#111111] mb-2">
            Want to see {activeStudent === 'jiya' ? 'Aaditya’s' : 'Jiya’s'} portfolio?
          </h3>
          <p className="text-sm md:text-base font-bold text-slate-800 max-w-xl mx-auto mb-6">
            Compare product approaches, documentation fidelity, and engineering background between our candidates.
          </p>
          <button
            type="button"
            onClick={() => handleSelectStudent(activeStudent === 'jiya' ? 'aaditya' : 'jiya')}
            className="inline-flex items-center gap-2 bg-[#188ab2] text-white border-2 border-[#111111] px-6 py-3 font-black text-sm uppercase shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] transition-all cursor-pointer"
          >
            Switch to {activeStudent === 'jiya' ? 'Aaditya Partap Singh' : 'Jiya Maikhuri'} ➜
          </button>
        </section>

        {/* StepSmart Cohort CTA */}
        <section className="bg-[#111111] text-white border-[3px] border-[#111111] p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(24,138,178,1)] text-center relative overflow-hidden">
          <span className="bg-[#FFF3A7] text-[#111111] border-2 border-white px-3 py-1 font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] inline-block mb-4 rotate-[-1deg]">
            BECOME A PM
          </span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Ready to Build a High-Caliber PM Portfolio?
          </h2>
          <p className="text-base md:text-lg font-bold text-slate-300 max-w-2xl mx-auto mb-8">
            PM-X provides 1:1 mentorship from Microsoft and Mastercard PMs, hands-on PRD construction, live case walkthroughs, and guaranteed interview referrals.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/students#enroll"
              className="bg-[#FFF3A7] text-[#111111] border-2 border-white px-6 py-3 font-black text-sm uppercase shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:bg-[#FACC15] transition-all"
            >
              For College Students (First Step) ➜
            </Link>
            <Link
              to="/professionals#enroll"
              className="bg-[#188ab2] text-white border-2 border-white px-6 py-3 font-black text-sm uppercase shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
            >
              For Working Professionals (Accelerator) ➜
            </Link>
          </div>
        </section>
      </main>

      {/* Footer matching StepSmart Structure */}
      <footer className="bg-[#FFFFFF] py-12 border-t-[3px] border-[#111111]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16 mb-16 text-left">
            {/* Column 1: About Us */}
            <div className="col-span-1">
              <div className="text-xs font-black uppercase tracking-wider text-[#188ab2] mb-3">About StepSmart</div>
              <Logo toHome={true} />
              <p className="text-[#111111] text-sm leading-relaxed max-w-xs mt-6 font-bold">
                Helping engineers, non-PMs, and college grads break into Product Management without an MBA or IIT tag. Expert mentorship and real-world outcomes.
              </p>
            </div>

            {/* Column 2: Connect / Quick Links */}
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-[#188ab2] mb-3">Connect With Us</div>
              <h4 className="font-extrabold text-[#111111] mb-6">Quick Links</h4>
              <ul className="space-y-4 text-[#111111] text-sm font-bold">
                <li>
                  <Link to="/portfolios" className="hover:underline decoration-2 decoration-[#188ab2] underline-offset-4 flex items-center gap-1.5 font-black text-[#188ab2]">
                    Student Portfolios <span className="bg-[#FFF3A7] text-[#111111] text-[10px] px-1.5 py-0.2 border border-[#111111] shadow-[1px_1px_0px_0px_rgba(17,17,17,1)] font-black">NEW</span>
                  </Link>
                </li>
                <li>
                  <Link to="/professionals" className="hover:underline decoration-2 decoration-[#188ab2] underline-offset-4">
                    For Professionals 💼
                  </Link>
                </li>
                <li>
                  <Link to="/students" className="hover:underline decoration-2 decoration-[#188ab2] underline-offset-4">
                    For Students 🎓
                  </Link>
                </li>
                <li>
                  <Link to="/resources" className="hover:underline decoration-2 decoration-[#188ab2] underline-offset-4">
                    Resources & Case Studies
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:underline decoration-2 decoration-[#188ab2] underline-offset-4">
                    PM Blog
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Join Us / Community */}
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-[#188ab2] mb-3">Join Us</div>
              <h4 className="font-extrabold text-[#111111] mb-6">Join Our Community</h4>
              <p className="text-[#111111] text-sm mb-6 leading-relaxed font-bold">
                Stay updated with free resources, case study deep-dives, and networking opportunities with product managers.
              </p>
              <a
                href="https://chat.whatsapp.com/BCeLjXhQHrxFxOlxkb7DPc"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[#188ab2] font-extrabold hover:underline underline-offset-4 decoration-2 decoration-[#188ab2]"
              >
                Join the WhatsApp Community <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="pt-12 border-t-[3px] border-[#111111] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex gap-6 text-[#111111]">
              <a href="mailto:administrator@stepsmart.net" className="hover:text-[#188ab2] transition-colors" title="Email Us">
                <Mail />
              </a>
            </div>
            <p className="text-[#111111] text-[10px] font-extrabold uppercase tracking-widest">
              © 2026 StepSmart. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default StudentPortfoliosPage;
