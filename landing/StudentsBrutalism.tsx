import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  Calendar,
  Users,
  FileText,
  MessageSquare,
  BookOpen,
  GraduationCap,
  Trophy,
  Compass,
  Lightbulb,
  Laptop,
  Target,
  Cpu,
  Flag,
  UserCheck,
  Clock,
  Dumbbell,
} from 'lucide-react';
import {
  Button,
  scrollToSection,
  db,
  appId,
  startBrochureDownload,
} from './AppBrutalism';
import { PmxHeader, PmxFooter } from './PmxChrome';
import { PMX_CONFIG } from './pmxConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const roadmapSteps = [
  {
    step: "01",
    phase: "shortlisted",
    title: "Optimizing your Student background as PM",
    bullets: [
      "Craft your resume for getting shortlisted",
      "Create a compelling Portfolio"
    ],
    Icon: FileText
  },
  {
    step: "02",
    phase: "shortlisted",
    title: "Understanding PM",
    bullets: [
      "Learn fundamentals",
      "Build your PM skills through live classes"
    ],
    Icon: BookOpen
  },
  {
    step: "03",
    phase: "shortlisted",
    title: "Build Tech Understanding",
    bullets: [
      "Tech Basics",
      "AI fluency"
    ],
    Icon: Cpu
  },
  {
    step: "04",
    phase: "shortlisted",
    title: "Create compelling Stories",
    bullets: [
      "Case Practice with Deck Creation",
      "Behavioural Interview Story crafting"
    ],
    Icon: MessageSquare
  },
  {
    step: "05",
    phase: "interview",
    title: "Ace your interviews",
    bullets: [
      "Developing Product Sense",
      "Product Interview Preparation"
    ],
    Icon: Target
  },
  {
    step: "06",
    phase: "interview",
    title: "Practice. Practice. Practice",
    bullets: [
      "Doubt Solving Sessions",
      "Continuous Feedback",
      "Mock interview with Peers"
    ],
    Icon: Users
  }
];

export function StudentsLandingPage() {
  useEffect(() => {
    const trackVisit = async () => {
      try {
        if (db) {
          const analyticsRef = collection(db, 'artifacts', appId, 'public', 'data', 'analytics');
          await addDoc(analyticsRef, {
            page: 'students_landing_page',
            timestamp: serverTimestamp(),
            userAgent: navigator.userAgent
          });
        }
      } catch (e) {
        console.error("Analytics failed", e);
      }
    };
    trackVisit();
  }, []);

  const handleActionClick = (intent: string) => {
    if (intent === 'brochure') {
      startBrochureDownload(true);
      return;
    }
    scrollToSection('enroll-student');
  };

  return (
    <div className="min-h-screen bg-[#FDFCF7] font-sans text-[#141413] selection:bg-[#188ab2]/30">
      <PmxHeader />

      {/* Hero Section */}
      <main id="main-content">
      <section className="pt-10 sm:pt-14 pb-8 bg-[#FFFFFF] border-b-[3px] border-[#111111]">
        <div className="container mx-auto px-6 text-center max-w-[1600px]">
          {/* Badge for Student Edition */}
          <div className="mb-6 inline-block">
            <span className="bg-[#FFF3A7] text-[#111111] border-[3px] border-[#111111] px-4 py-1.5 font-extrabold text-xs md:text-sm uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] rotate-[-1deg] inline-flex items-center gap-2 select-none">
              <GraduationCap className="h-4 w-4" /> PM-X First Step - The placement edition
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.2] text-[#111111]">
            Go From "will I even get shortlisted" to{' '}
            <span className="inline-block bg-[#FFF3A7] border-[3px] border-[#111111] px-4 py-1 rotate-[1.5deg] shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] select-none">
              PM placement-ready
            </span>
          </h1>

          <p className="text-base md:text-lg font-bold text-slate-700 max-w-3xl mx-auto leading-relaxed mb-12">
            Exploring Product Management while at college? First Step is our distinct student offering. Its next dates, fees and admissions are not yet confirmed. Book a consultation to discuss your preparation and placement timeline, or explore Foundations, the optional learning pathway within PM-X Accelerator.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 w-full max-w-[1500px] mx-auto select-none mb-12">
            {[
              { src: "/student-comic-1.webp", alt: "Placement season anxiety" },
              { src: "/student-comic-2.webp", alt: "Conflicting advice from peers" },
              { src: "/student-comic-3.webp", alt: "Unstructured prep confusion" },
              { src: "/student-comic-4.webp", alt: "Discovering structured PM-X path" },
              { src: "/student-comic-5.webp", alt: "Placement ready success" }
            ].map((img, idx) => (
              <div 
                key={idx} 
                className="bg-white border-[3px] border-[#111111] shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] transition-all duration-100 overflow-hidden"
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover" 
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
            <a
              href={PMX_CONFIG.links.calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-base sm:text-lg font-extrabold border-[3px] border-[#111111] bg-[#0f6f8f] hover:bg-[#188ab2] text-white shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] transition-all"
            >
              Book a 1:1 consultation for fit ➜
            </a>
            <Link
              to="/#fees"
              className="text-[#111111] text-sm font-extrabold underline underline-offset-4 decoration-[#188ab2] decoration-[3px] hover:text-[#188ab2] transition-colors"
            >
              Explore Foundations (optional PM-X learning pathway)
            </Link>
          </div>
        </div>
      </section>

      <details className="border-b-[3px] border-[#111111] bg-[#FDFCF7]">
        <summary className="max-w-6xl mx-auto px-6 py-6 font-extrabold cursor-pointer">
          Explore the previous First Step format (reference only)
        </summary>
        <p className="max-w-6xl mx-auto px-6 pb-4 font-semibold">
          The curriculum, schedule and brochure below describe an earlier format. They are not a current admission offer. Confirm fit and updated terms in a consultation.
        </p>
      {/* Why SpeedUp / Who is it for */}
      <section id="why-speedup" className="py-16 bg-[#FFFFFF] border-b-[3px] border-[#111111] scroll-mt-[77px]">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-[#111111] mb-4">Who is PM-X First Step for?</h2>
            <p className="text-lg font-bold text-[#111111]">Tailored exclusively for ambitious college students seeking non-engineering roles.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                label: "Final-Year Students", 
                desc: "Secure high-paying APM offers before graduation.", 
                icon: <GraduationCap className="h-8 w-8 text-[#111111]" />,
                iconTilt: "rotate-[3deg]",
                tag: "Placement Prep",
                tagTilt: "rotate-[-1.5deg]"
              },
              { 
                label: "Pre-Final Year Students", 
                desc: "Crack elite summer product management internships.", 
                icon: <Calendar className="h-8 w-8 text-[#111111]" />,
                iconTilt: "rotate-[-2deg]",
                tag: "Internship Prep",
                tagTilt: "rotate-[2deg]"
              },
              { 
                label: "Recent Graduates", 
                desc: "Bypass the 'need experience to get experience' loop.", 
                icon: <Trophy className="h-8 w-8 text-[#111111]" />,
                iconTilt: "rotate-[-3deg]",
                tag: "Zero Experience",
                tagTilt: "rotate-[1.5deg]"
              }
            ].map((box, i) => (
              <div 
                key={i} 
                className="bg-[#FFFFFF] p-8 border-[3px] border-[#111111] shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] flex flex-col justify-between transition-all duration-100 select-none group cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-14 h-14 bg-[#188ab2] border-[3px] border-[#111111] flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] transition-transform duration-100 ${box.iconTilt}`}>
                      {box.icon}
                    </div>
                    
                    <span className={`inline-block bg-[#FFF3A7] text-[#111111] border-[2px] border-[#111111] px-2.5 py-1 font-extrabold text-[10px] uppercase shadow-[1.5px_1.5px_0px_0px_rgba(17,17,17,1)] select-none ${box.tagTilt}`}>
                      {box.tag}
                    </span>
                  </div>
                  
                  <h3 className="font-extrabold text-xl text-[#111111] mb-2">{box.label}</h3>

                  <p className="text-[#111111] text-xs leading-relaxed font-bold">{box.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Founder's Message Card */}
          <div className="mt-12 bg-[#FFF3A7] border-[3px] border-[#111111] shadow-[8px_8px_0px_0px_rgba(17,17,17,1)] p-6 md:p-8 text-left">
            {/* Rotated tags */}
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="bg-[#FFFFFF] text-[#111111] border-2 border-[#111111] px-2.5 py-0.5 font-extrabold text-[10px] uppercase rotate-[-1deg] inline-block shadow-[1.5px_1.5px_0px_0px_rgba(17,17,17,1)] select-none">
                A Note From Our Founders
              </span>
              <span className="bg-[#188ab2] text-white border-2 border-[#111111] px-2.5 py-0.5 font-extrabold text-[10px] uppercase rotate-[1.5deg] inline-block shadow-[1.5px_1.5px_0px_0px_rgba(17,17,17,1)] select-none">
                Why We Built PM-X First Step
              </span>
            </div>

            <p className="text-[#111111] text-sm md:text-base font-bold leading-relaxed">
              "We've each been through the exact confusion students face when trying to break into PM — no structured starting point, unclear resources, and no easy way to validate if they're even on the right track. As alumni who've made that transition ourselves, we wanted to bring back what we wish we'd had — a clear, structured session before placement season hits, rather than students piecing it together last-minute from scattered YouTube videos and casebooks."
            </p>

            <div className="mt-4 pt-3 border-t-2 border-[#111111]/20 flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#111111] uppercase tracking-wider">
                — StepSmart Founders & PM Mentors
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Cohort Perks / Student Benefits */}
      <section id="student-benefits" className="py-16 bg-[#FFFFFF] border-b-[3px] border-[#111111] scroll-mt-[77px]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-[#111111] uppercase">
              Our{' '}
              <span className="inline-block bg-[#FFF3A7] border-[3px] border-[#111111] px-4 py-0.5 rotate-[1.5deg] shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] select-none">
                Offerings
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 select-none">
            {[
              {
                title: "Product Sense",
                desc: "Build core PM thinking for RCA, design, and guesstimates. Master logic and problem-solving without memorizing frameworks.",
                icon: <Lightbulb className="h-6 w-6 text-[#127193]" />
              },
              {
                title: "Your Structured Roadmap",
                desc: "Get a week-by-week plan mapped to your placement timeline. Know exactly what to focus on from August to final shortlists.",
                icon: <Compass className="h-6 w-6 text-[#127193]" />
              },
              {
                title: "Resume Crafting",
                desc: "Translate your technical or analytical background into a resume that PM recruiters and screeners actually want to shortlist.",
                icon: <FileText className="h-6 w-6 text-[#127193]" />
              },
              {
                title: "Portfolio Building",
                desc: "Build a credible portfolio of product artifacts, case studies, and PRDs to prove your hands-on PM skills to recruiters.",
                icon: <BookOpen className="h-6 w-6 text-[#127193]" />
              },
              {
                title: "Interview Preparation",
                desc: "Develop a natural problem-solving approach. Practice interactive case-solving until reasoning is second nature.",
                icon: <Target className="h-6 w-6 text-[#127193]" />
              },
              {
                title: "Mock & Mentor Interviews",
                desc: "Conduct realistic mock interviews with seasoned PMs from Microsoft and Mastercard to get direct, actionable feedback.",
                icon: <Trophy className="h-6 w-6 text-[#127193]" />
              },
              {
                title: "Peer Community",
                desc: "Get matched with motivated peers across top IITs and IIMs to practice case interviews and stay accountable.",
                icon: <Users className="h-6 w-6 text-[#127193]" />
              },
              {
                title: "Ongoing Support Through the Season",
                desc: "Enjoy direct, active support from mentors for surprise interview rounds and last-minute placement application checks.",
                icon: <Calendar className="h-6 w-6 text-[#127193]" />
              }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="flex gap-5 items-start text-left"
              >
                <div className="shrink-0 w-12 h-12 rounded-full border-2 border-[#111111] bg-[#FFF3A7] flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#111111] mb-2">{item.title}</h3>
                  <p className="text-sm font-bold text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Roadmap */}
      <section id="roadmap" className="py-10 md:py-12 bg-[#FFFFFF] border-b-[3px] border-[#111111] scroll-mt-[77px]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-8 max-w-3xl mx-auto relative">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#111111] mb-2">
              Your Step-by-Step{' '}
              <span className="inline-block bg-[#FFF3A7] border-[3px] border-[#111111] px-3 py-0.5 rotate-[-1.5deg] shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] select-none">
                PM Placement Roadmap
              </span>
            </h2>
            <p className="text-sm md:text-base font-bold text-[#111111]">From optimizing your student background to cracking final product interviews.</p>
          </div>

          {/* Desktop Staircase Roadmap View */}
          <div className="hidden lg:block pt-20 pb-2">
            <div className="relative">
              
              {/* Individual Step Cards Grid with Increasing Column Heights */}
              <div className="grid grid-cols-6 gap-3 lg:gap-4 items-end relative">
                {roadmapSteps.map((step, idx) => {
                  // Ascending heights for rising staircase columns with comfortable bullet spacing
                  const stepHeights = ['h-[260px]', 'h-[290px]', 'h-[320px]', 'h-[350px]', 'h-[380px]', 'h-[410px]'];
                  const cardHeightClass = stepHeights[idx] || 'h-[300px]';

                  return (
                    <div key={idx} className="flex flex-col justify-end relative group select-none">
                      {/* Top Start Student Mascot Image & Badge */}
                      {idx === 0 && (
                        <div className="absolute -top-32 left-0 right-0 flex flex-col items-center justify-center z-20 pointer-events-none">
                          <img 
                            src="/student-mascot.webp" 
                            alt="Student mascot" 
                            className="h-28 w-auto object-contain"
                            loading="lazy"
                          />
                          <span className="bg-[#FFF3A7] text-[#111111] border-[2px] border-[#111111] px-2.5 py-0.5 font-black text-[10px] uppercase shadow-[1.5px_1.5px_0px_0px_rgba(17,17,17,1)] flex items-center gap-1 select-none mt-1">
                            <GraduationCap className="h-3.5 w-3.5 text-[#111111]" />
                            <span>Start Here</span>
                          </span>
                        </div>
                      )}

                      {/* Single Top PM Offer Flag for Step 06 */}
                      {idx === 5 && (
                        <div className="absolute -top-9 left-0 right-0 flex justify-center z-20">
                          <span className="bg-[#188ab2] text-white border-[2px] border-[#111111] px-2.5 py-0.5 font-black text-[11px] uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] flex items-center gap-1.5 select-none">
                            <Flag className="h-3.5 w-3.5 fill-white" />
                            <span>PM OFFER 🚩</span>
                          </span>
                        </div>
                      )}

                      {/* Individual Step Card */}
                      <div className={`w-full ${cardHeightClass} bg-white border-[3px] border-[#111111] shadow-[5px_5px_0px_0px_rgba(17,17,17,1)] hover:translate-x-[2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_rgba(17,17,17,1)] transition-all duration-150 flex flex-col overflow-hidden`}>
                        {/* Step Cap Header */}
                        <div className="bg-[#188ab2] text-white border-b-[3px] border-[#111111] py-1.5 px-2 text-center shrink-0 flex items-center justify-center">
                          <span className="font-black text-lg tracking-wider">{step.step}</span>
                        </div>

                        {/* Step Card Body */}
                        <div className="p-3 flex-1 flex flex-col justify-between bg-white overflow-hidden">
                          <div>
                            {/* Step Icon */}
                            <div className="w-9 h-9 mx-auto bg-[#FFF3A7] border-[2px] border-[#111111] flex items-center justify-center rounded-lg mb-2 shadow-[1.5px_1.5px_0px_0px_rgba(17,17,17,1)] transition-transform group-hover:rotate-[-4deg]">
                              <step.Icon className="h-4.5 w-4.5 text-[#111111]" />
                            </div>

                            {/* Title */}
                            <h3 className="font-extrabold text-[11px] md:text-[12px] text-[#188ab2] text-center mb-2.5 leading-snug min-h-[30px] flex items-center justify-center border-b-2 border-[#111111]/10 pb-1.5">
                              {step.title}
                            </h3>

                            {/* Bullets with Comfortable Vertical Spacing */}
                            <ul className="space-y-2.5 text-[#111111]">
                              {step.bullets.map((bullet, bIdx) => (
                                <li key={bIdx} className="flex items-start gap-1.5 text-[10.5px] md:text-[11px] font-bold leading-tight">
                                  <span className="text-[#188ab2] font-black select-none">•</span>
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          {/* Mobile & Tablet View */}
          <div className="lg:hidden flex flex-col gap-6 max-w-lg mx-auto pt-4">
            {roadmapSteps.map((step, idx) => (
              <div key={idx} className="bg-white border-[3px] border-[#111111] p-5 shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] relative">
                {idx === 5 && (
                  <div className="absolute -top-4 right-4 bg-[#188ab2] text-white border-[2px] border-[#111111] px-2.5 py-0.5 font-black text-[10px] uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] flex items-center gap-1 select-none">
                    <Flag className="h-3 w-3 fill-white" />
                    <span>PM OFFER</span>
                  </div>
                )}
                <div className="flex items-center justify-between border-b-2 border-[#111111]/10 pb-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="bg-[#188ab2] text-white font-black text-sm px-2.5 py-0.5 border-[2px] border-[#111111]">
                      {step.step}
                    </span>
                    <h3 className="font-extrabold text-base text-[#188ab2]">{step.title}</h3>
                  </div>
                  <step.Icon className="h-5 w-5 text-[#188ab2] shrink-0" />
                </div>
                <ul className="space-y-2">
                  {step.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2 text-xs font-bold text-[#111111]">
                      <span className="text-[#188ab2] font-black">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Student Curriculum Section */}
      <section id="curriculum" className="py-16 bg-[#FFFFFF] border-b-[3px] border-[#111111] scroll-mt-[77px]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#111111] mb-4">
              Student{' '}
              <span className="inline-block bg-[#FFF3A7] border-[3px] border-[#111111] px-4 py-0.5 rotate-[1deg] shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] select-none">
                Curriculum
              </span>
            </h2>
            <p className="text-lg font-bold text-[#111111] mt-4">
              Core curriculum focused on product thinking and problem space.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch select-none text-left">
            {[
              {
                week: "WEEK 1",
                title: "Product Thinking",
                tag: "Foundations",
                modules: [
                  {
                    heading: "Product Lifecycle",
                    bullets: ["Systems Thinking", "Problem Space vs Solution Space"]
                  },
                  {
                    heading: "Business Models",
                    bullets: ["KPI Tree", "Segmentation", "Impact Mapping"]
                  }
                ]
              },
              {
                week: "WEEK 2",
                title: "Problem Space",
                tag: "User Research",
                modules: [
                  {
                    heading: "Building User Empathy",
                    bullets: ["User Personas", "Customer Journey Maps", "Hypothesis Building"]
                  },
                  {
                    heading: "User Research",
                    bullets: ["Surveys", "Interviews", "Framing your problem"]
                  }
                ]
              }
            ].map((topic, i) => (
              <div 
                key={i} 
                className="bg-white border-[3px] border-[#111111] p-6 shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] hover:translate-x-[2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_rgba(17,17,17,1)] transition-all duration-150 flex flex-col justify-between"
              >
                <div>
                  {/* Top Week Pill & Header */}
                  <div className="flex items-center justify-between gap-2 mb-4 pb-4 border-b-[3px] border-[#111111]">
                    <span className="bg-[#188ab2] text-white border-2 border-[#111111] px-3 py-1 font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
                      {topic.week}
                    </span>
                    <span className="bg-[#FFF3A7] text-[#111111] border-2 border-[#111111] px-2.5 py-0.5 font-extrabold text-[10px] uppercase shadow-[1.5px_1.5px_0px_0px_rgba(17,17,17,1)]">
                      {topic.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-[#111111] mb-6">
                    {topic.title}
                  </h3>

                  {/* Modules Content */}
                  <div className="space-y-6">
                    {topic.modules.map((mod, mIdx) => (
                      <div key={mIdx} className="bg-[#FFF3A7]/20 border-2 border-[#111111] p-4 shadow-[3px_3px_0px_0px_rgba(17,17,17,1)]">
                        <h4 className="font-extrabold text-sm text-[#111111] mb-3 pb-1.5 border-b-2 border-[#111111]/15">
                          {mod.heading}
                        </h4>
                        <ul className="space-y-2 text-xs font-extrabold text-[#111111]">
                          {mod.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2 leading-snug">
                              <span className="text-[#188ab2] font-black select-none">•</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* 3rd Card: Download Full Curriculum Brochure */}
            <div className="bg-[#FFF3A7] border-[3px] border-[#111111] p-6 shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] hover:translate-x-[2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_rgba(17,17,17,1)] transition-all duration-150 flex flex-col justify-between">
              <div>
                {/* Top Badge */}
                <div className="flex items-center justify-between gap-2 mb-4 pb-4 border-b-[3px] border-[#111111]">
                  <span className="bg-[#111111] text-[#FFF3A7] border-2 border-[#111111] px-3 py-1 font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
                    FULL ROADMAP
                  </span>
                  <span className="bg-white text-[#111111] border-2 border-[#111111] px-2.5 py-0.5 font-extrabold text-[10px] uppercase shadow-[1.5px_1.5px_0px_0px_rgba(17,17,17,1)]">
                    6+ WEEKS
                  </span>
                </div>

                <h3 className="text-2xl font-black text-[#111111] mb-4">
                  Full Curriculum
                </h3>

                <p className="text-xs md:text-sm font-extrabold text-[#111111] leading-relaxed mb-6">
                  Get the complete student roadmap with advanced case studies, portfolio projects, live PRD specifications, and mock interviews.
                </p>
              </div>

              <Button 
                variant="primary" 
                className="w-full text-sm font-extrabold py-3.5 shadow-[4px_4px_0px_0px_rgba(17,17,17,1)]"
                onClick={() => handleActionClick('brochure')}
              >
                Download Full Curriculum ➜
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Schedule Section */}
      <section id="weekly-schedule" className="py-16 bg-[#FFFFFF] border-b-[3px] border-[#111111] scroll-mt-[77px]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-[#111111] uppercase">
              Weekly{' '}
              <span className="inline-block bg-[#FFF3A7] border-[3px] border-[#111111] px-4 py-0.5 rotate-[-1.5deg] shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] select-none">
                Schedule
              </span>
            </h2>
            <p className="text-lg font-bold text-slate-500 mt-4 max-w-2xl mx-auto">A structured path to building consistent PM skills.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 select-none">
            {[
              {
                day: "WED",
                type: "Live Class",
                time: "1.5 Hours",
                sub: "Instructor led",
                icon: <Laptop className="h-6 w-6 text-[#127193]" />
              },
              {
                day: "SAT",
                type: "Activity Class",
                time: "1.5 Hours",
                sub: "Instructor led",
                icon: <Users className="h-6 w-6 text-[#127193]" />
              },
              {
                day: "SUN",
                type: "Live Class",
                time: "1.5 Hours",
                sub: "Instructor led",
                icon: <Laptop className="h-6 w-6 text-[#127193]" />
              },
              {
                day: "TUE",
                type: "Doubt Hours",
                time: "1 Hour",
                sub: "Mentor led",
                icon: <UserCheck className="h-6 w-6 text-[#127193]" />
              },
              {
                day: "DAILY",
                type: "PM Gym",
                time: "5 min",
                sub: "Self paced",
                icon: <Dumbbell className="h-6 w-6 text-[#127193]" />
              }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="bg-[#FFFFFF] border-[3px] border-[#111111] shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] p-6 flex flex-col justify-between items-start text-left relative overflow-hidden"
              >
                <div className="w-full">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-sm font-black uppercase text-[#127193] border-b-[3px] border-[#FFF3A7] pb-0.5">
                      {item.day}
                    </span>
                    <div className="w-10 h-10 rounded-full border-[2.5px] border-[#111111] bg-[#FFF3A7] flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-black text-[#111111] mb-1">{item.type}</h3>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">{item.sub}</p>
                </div>
                <div className="bg-[#e0f2fe] border-2 border-[#111111] px-2.5 py-1 flex items-center gap-1.5 w-full justify-center">
                  <Clock className="h-3.5 w-3.5 text-[#111111]" />
                  <span className="text-xs font-extrabold text-[#111111] uppercase tracking-wide">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      </details>

      {/* Consultation for Fit & Foundations Pathway */}
      <section id="enroll-student" className="py-16 bg-[#FFFFFF] relative border-b-[3px] border-[#111111] scroll-mt-[77px]">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="bg-[#FFF3A7] border-[3px] border-[#111111] p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(17,17,17,1)] text-left space-y-6">
            <div>
              <span className="inline-block bg-white border-2 border-[#111111] px-3 py-1 font-mono font-black text-xs uppercase mb-3">
                Student fit &amp; pathways
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#111111] mb-3">
                Check which pathway fits your stage
              </h2>
              <p className="text-sm md:text-base font-bold text-[#111111] leading-relaxed">
                PM-X First Step dates and terms are not yet confirmed. Book a 1:1 consultation to discuss your placement timeline and whether PM-X suits your current preparation.
              </p>
            </div>

            <div className="bg-white border-[3px] border-[#111111] p-5 md:p-6 shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] space-y-2">
              <h3 className="text-lg font-black text-[#111111]">
                Foundations — the optional PM-X learning pathway
              </h3>
              <p className="text-sm font-bold text-slate-700 leading-relaxed">
                If you are starting from scratch, <strong>Accelerator + Foundations (₹20,000 total)</strong> adds a structured recorded Product Management curriculum, recommended learning sequence, weekly briefs, exercises, examples, review criteria and a guided practical project alongside the live studios and individual mentor time. Eligible students on the ₹15,000 PM-X Accelerator can also check WhatsApp for three ₹5,000 instalments.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <a
                href={PMX_CONFIG.links.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 font-extrabold border-[3px] border-[#111111] bg-[#0f6f8f] hover:bg-[#188ab2] text-white shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] text-sm"
              >
                Book a 1:1 consultation ➜
              </a>
              <a
                href={PMX_CONFIG.links.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 font-extrabold border-[3px] border-[#111111] bg-white hover:bg-slate-50 text-[#111111] shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] text-sm"
              >
                Ask on WhatsApp
              </a>
              <Link
                to="/#fees"
                className="inline-flex items-center justify-center px-6 py-3.5 font-extrabold border-[3px] border-[#111111] bg-[#BAE6FD] hover:bg-[#7dd3fc] text-[#111111] shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] text-sm"
              >
                Compare PM-X fees
              </Link>
              <button
                type="button"
                onClick={() => startBrochureDownload(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-black underline text-[#111111] hover:text-[#188ab2] cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Previous First Step brochure (reference)</span>
              </button>
            </div>
          </div>
        </div>
      </section>
      </main>

      <PmxFooter />
    </div>
  );
}
