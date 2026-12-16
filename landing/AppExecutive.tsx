import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Calendar,
  ArrowRight,
  ChevronDown,
  Check,
  CheckCircle2,
  RotateCcw,
  MessageSquare,
  ExternalLink,
  Mail,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  GraduationCap,
  Target,
  Dumbbell,
  ShieldCheck,
  Clock,
  Users,
  X,
  Download,
  FileText,
  Loader2,
} from 'lucide-react';
import {
  PMX_CONFIG,
  PMX_LAYERS,
  PROFESSIONAL_CONCERNS,
  RAHUL_STORY,
  SAMPLE_WORK_PREVIEWS,
  ADDITIONAL_POSSIBLE_OUTPUTS,
  PMX_FAQS,
  getCohortBadgeLabel,
  isCohortSchedulePending,
  type ConcernId,
  type PmxLayer,
  type SampleWorkPreview,
} from './pmxConfig';
import { trackPmxEvent } from './pmxAnalytics';
import { PmxHeader, PmxFooter, scrollToHashTarget } from './PmxChrome';

export function AppExecutive() {
  const location = useLocation();

  // Optional experienced-professional concern selector (from 5173 Section 02)
  const [selectedConcernId, setSelectedConcernId] = useState<ConcernId | null>(null);

  // Five-layer assessment expanded state
  const [openLayers, setOpenLayers] = useState<Record<PmxLayer['id'], boolean>>({
    direction: true,
    capability: false,
    evidence: false,
    positioning: false,
    conversion: false,
  });

  // Rahul roadmap state
  const [isRoadmapOpen, setIsRoadmapOpen] = useState(false);

  // Sample work dialog state
  const [activeSample, setActiveSample] = useState<SampleWorkPreview | null>(null);
  const sampleDialogRef = useRef<HTMLDialogElement>(null);
  const sampleTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Brochure lead-form dialog state
  const [isBrochureDialogOpen, setIsBrochureDialogOpen] = useState(false);
  const [brochureForm, setBrochureForm] = useState({ fullName: '', email: '', phone: '' });
  const [brochureErrors, setBrochureErrors] = useState<{
    fullName?: string;
    email?: string;
    phone?: string;
  }>({});
  const [brochureStatus, setBrochureStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const brochureDialogRef = useRef<HTMLDialogElement>(null);
  const brochureNameInputRef = useRef<HTMLInputElement>(null);
  const brochureEmailInputRef = useRef<HTMLInputElement>(null);
  const brochurePhoneInputRef = useRef<HTMLInputElement>(null);
  const brochurePressedOutsideRef = useRef(false);

  // Fees option local highlight state (not sent through URLs)
  const [selectedFeeOption, setSelectedFeeOption] = useState<'accelerator' | 'foundations' | undefined>(
    undefined
  );

  // Refs for focus/scroll & intersection tracking
  const feesSectionRef = useRef<HTMLElement>(null);
  const hasTrackedPageViewRef = useRef(false);
  const hasTrackedFeesViewRef = useRef(false);

  const selectedConcern = PROFESSIONAL_CONCERNS.find((c) => c.id === selectedConcernId) || null;

  // Page view analytics (once per page view)
  useEffect(() => {
    if (!hasTrackedPageViewRef.current) {
      hasTrackedPageViewRef.current = true;
      trackPmxEvent('pmx_view', { section: 'overview' });
    }
  }, []);

  // Support deep link / browser Back across #anchors
  useEffect(() => {
    const hash = location.hash?.replace('#', '');
    if (hash) {
      const timer = window.setTimeout(() => {
        scrollToHashTarget(hash, false);
      }, 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [location.hash]);

  // Fees impression tracking (once per page view)
  useEffect(() => {
    const el = feesSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasTrackedFeesViewRef.current) {
            hasTrackedFeesViewRef.current = true;
            trackPmxEvent('fees_view', { section: 'fees' });
            observer.disconnect();
          }
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Sample work native modal dialog sync
  useEffect(() => {
    const dialog = sampleDialogRef.current;
    if (!dialog) return;
    if (activeSample && !dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    } else if (!activeSample && dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [activeSample]);

  // Brochure form native modal dialog sync
  useEffect(() => {
    const dialog = brochureDialogRef.current;
    if (!dialog) return;
    if (isBrochureDialogOpen && !dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    } else if (!isBrochureDialogOpen && dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [isBrochureDialogOpen]);

  // Verified booking callback listener (if Calendly embed/callback posts scheduled event)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        typeof event.data === 'object' &&
        event.data !== null &&
        (event.data as { event?: string }).event === 'calendly.event_scheduled'
      ) {
        trackPmxEvent('consultation_booked', {
          section: 'calendly_callback',
          option: selectedFeeOption,
        });
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [selectedFeeOption]);

  const handleSelectConcern = (id: ConcernId) => {
    const next = selectedConcernId === id ? null : id;
    setSelectedConcernId(next);
    if (next) {
      const matched = PROFESSIONAL_CONCERNS.find((c) => c.id === next);
      if (matched) {
        const firstLayer = matched.relevantLayerIds[0];
        setOpenLayers({
          direction: firstLayer === 'direction',
          capability: firstLayer === 'capability',
          evidence: firstLayer === 'evidence',
          positioning: firstLayer === 'positioning',
          conversion: firstLayer === 'conversion',
        });
      }
      trackPmxEvent('picker_start', { section: 'starting-point', pathId: next });
    }
  };

  const toggleLayer = (layerId: PmxLayer['id']) => {
    setOpenLayers((prev) => ({
      ...prev,
      [layerId]: !prev[layerId],
    }));
  };

  const openSampleDialog = (sample: SampleWorkPreview, triggerEl: HTMLButtonElement) => {
    sampleTriggerRef.current = triggerEl;
    setActiveSample(sample);
    trackPmxEvent('sample_open', { section: 'sample-work', sampleId: sample.id });
  };

  const closeSampleDialog = () => {
    setActiveSample(null);
    window.requestAnimationFrame(() => {
      sampleTriggerRef.current?.focus();
    });
  };

  const activeBrochureUrl = PMX_CONFIG.links.brochurePdfUrl;
  const activeVideoSrc = PMX_CONFIG.media.rahulVideo.src;

  const validateBrochureField = (field: 'fullName' | 'email' | 'phone', value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'fullName') {
      if (trimmed.length < 2) return 'Please enter your full name.';
      return undefined;
    }
    if (field === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return 'Please enter a valid email address.';
      return undefined;
    }
    const digits = trimmed.replace(/\D/g, '');
    if (digits.length < 10) return 'Please enter a valid 10-digit WhatsApp or phone number.';
    return undefined;
  };

  const triggerBrochureDownload = () => {
    if (!activeBrochureUrl) return;
    const link = document.createElement('a');
    link.href = activeBrochureUrl;
    link.download = PMX_CONFIG.links.brochureFilename;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openBrochureDialog = () => {
    setIsBrochureDialogOpen(true);
  };

  const closeBrochureDialog = () => {
    setIsBrochureDialogOpen(false);
    if (brochureDialogRef.current) {
      brochureDialogRef.current.returnValue = '';
    }
  };

  const isPointerOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  const handleBrochureSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (brochureStatus === 'submitting') return;

    const nextErrors = {
      fullName: validateBrochureField('fullName', brochureForm.fullName),
      email: validateBrochureField('email', brochureForm.email),
      phone: validateBrochureField('phone', brochureForm.phone),
    };
    setBrochureErrors(nextErrors);

    if (nextErrors.fullName) {
      brochureNameInputRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      brochureEmailInputRef.current?.focus();
      return;
    }
    if (nextErrors.phone) {
      brochurePhoneInputRef.current?.focus();
      return;
    }

    setBrochureStatus('submitting');
    const payload = {
      fullName: brochureForm.fullName.trim(),
      email: brochureForm.email.trim(),
      phone: brochureForm.phone.trim(),
    };

    try {
      const existing = JSON.parse(window.localStorage.getItem('pmx_demo_leads') || '[]');
      window.localStorage.setItem(
        'pmx_demo_leads',
        JSON.stringify([
          ...existing,
          {
            ...payload,
            intent: 'brochure',
            cohortTrack: 'PM-X Accelerator (Professionals)',
            source: 'rahul-brochure-modal',
            submittedAt: new Date().toISOString(),
          },
        ])
      );
    } catch {
      // Ignore storage restrictions
    }

    try {
      await fetch('https://6osmrsvdtg.execute-api.eu-north-1.amazonaws.com/prod/public/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: payload.fullName,
          email: payload.email,
          phone: payload.phone,
          masterclassId: 'pm-x-accelerator-brochure',
        }),
      });
    } catch {
      // Always deliver the brochure PDF even if the network request fails
    }

    trackPmxEvent('brochure_click', { section: 'rahul' });
    setBrochureStatus('success');
    triggerBrochureDownload();
  };

  return (
    <div className="min-h-screen bg-[#FDFCF7] text-[#141413] font-sans selection:bg-[#FFF3A7] selection:text-[#141413] font-medium">
      <PmxHeader activeOption={selectedFeeOption} />

      <main id="main-content">
        {/* 01 — HERO ON TOP (#overview) */}
        <section
          id="overview"
          className="pt-6 pb-9 sm:pt-12 sm:pb-14 bg-[#FDFCF7] border-b-2 border-[#141413] relative overflow-hidden scroll-mt-24"
        >
          {/* Architectural Blueprint Dot Grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-[0.045]"
            style={{
              backgroundImage: 'radial-gradient(#141413 1.25px, transparent 1.25px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Soft Radial Wash */}
          <div
            aria-hidden="true"
            className="absolute -top-16 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-[radial-gradient(ellipse_at_top,rgba(233,213,255,0.42)_0%,rgba(254,240,138,0.38)_45%,rgba(253,252,247,0)_75%)] pointer-events-none blur-2xl"
          />

          <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center relative z-10">
            {/* Playful geometric shapes clear of copy on tablet/desktop */}
            <div aria-hidden="true" className="hidden md:block absolute top-2 -left-4 pointer-events-none select-none -rotate-12">
              <span className="text-[#F59E0B] text-2xl font-black drop-shadow-[2px_2px_0px_#141413]">✦</span>
            </div>
            <div aria-hidden="true" className="hidden md:block absolute top-28 -right-4 pointer-events-none select-none rotate-6">
              <div className="w-4 h-4 bg-[#A7F3D0] border-2 border-[#141413] rotate-45 shadow-[2px_2px_0px_#141413]" />
            </div>

            {/* Single January 2027 Badge */}
            <div className="inline-block mb-3 sm:mb-5">
              <span className="bg-white rounded-full border-2 border-[#141413] px-4 py-1.5 font-mono font-bold text-xs uppercase shadow-[2px_2px_0px_0px_#141413] inline-flex items-center gap-2 tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" aria-hidden="true" />
                <span>{getCohortBadgeLabel()}</span>
              </span>
            </div>

            {/* Single H1 */}
            <h1 className="text-[28px] sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.16] text-[#141413] max-w-3xl mx-auto mb-3 sm:mb-4 text-balance">
              What’s{' '}
              <span className="inline-block rounded-xl border-2 border-[#141413] bg-[#FDE047] px-3 py-0.5 shadow-[3px_3px_0px_0px_#141413] -rotate-1 font-black text-[#141413] align-baseline">
                holding back
              </span>{' '}
              your move into Product Management?
            </h1>

            {/* Supporting copy */}
            <div className="max-w-2xl mx-auto mb-5 sm:mb-6 space-y-2.5">
              <p className="text-sm sm:text-lg text-[#141413] leading-snug sm:leading-relaxed font-bold">
                Completed a PM course but still not getting interview calls? Getting interviews but struggling to convert them? Or simply unsure what to do next?
              </p>
              <p className="text-sm sm:text-base text-[#141413]/85 leading-snug sm:leading-relaxed font-semibold">
                A personalised six-week transition programme designed by experienced Product Managers to help you identify what’s missing, work on what matters and move forward.
              </p>
            </div>

            {/* Primary & Consultation Actions */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 mb-5">
              <a
                href="#starting-point"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHashTarget('starting-point', true);
                }}
                className="min-h-[46px] px-7 py-3 rounded-full font-black border-2 border-[#141413] bg-[#188ab2] hover:bg-[#0f6f8f] text-white shadow-[4px_4px_0px_0px_#141413] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_#141413] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#141413] transition-all text-sm inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:ring-offset-2"
              >
                <span>Find my starting point</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={PMX_CONFIG.links.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPmxEvent('consultation_click', { section: 'hero', option: selectedFeeOption })}
                className="min-h-[46px] px-6 py-3 rounded-full font-black border-2 border-[#141413] bg-white hover:bg-[#FEF08A] text-[#141413] shadow-[3px_3px_0px_0px_#141413] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px] transition-all text-sm inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2] focus-visible:ring-offset-2"
              >
                <Calendar className="w-4 h-4 text-[#188ab2] shrink-0" aria-hidden="true" />
                <span>Book a 1:1 consultation</span>
              </a>
            </div>

            {/* Key Facts & Refund Line */}
            <div className="space-y-1.5">
              <p className="font-mono font-black text-xs sm:text-sm text-[#141413]">
                {PMX_CONFIG.cohort.duration} · {PMX_CONFIG.cohort.scheduleSummary} · {PMX_CONFIG.cohort.capacityLabel} · From {PMX_CONFIG.fees.startingPriceFormatted}
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#141413]/80">
                <a
                  href="#fees"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHashTarget('fees', true);
                  }}
                  className="text-[#188ab2] underline underline-offset-4 decoration-2 hover:text-[#0f6f8f]"
                >
                  Compare fees
                </a>{' '}
                · {PMX_CONFIG.refund.shortLine}
              </p>
            </div>
          </div>
        </section>

        {/* 01 — WHAT IS MAKING YOUR SWITCH DIFFICULT? (#starting-point) */}
        <section
          id="starting-point"
          className="py-12 sm:py-16 px-4 sm:px-6 border-b-2 border-[#141413] bg-[#FFFBEB]/80 scroll-mt-24"
        >
          <div className="container mx-auto max-w-5xl">
            <div className="text-center max-w-3xl mx-auto mb-7">
              <span className="inline-block text-[11px] font-mono font-black uppercase tracking-wider px-2.5 py-1 rounded-md border-2 border-[#141413] bg-white mb-3">
                01 · Starting Reality
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#141413] mb-2">
                What is making your switch difficult?
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#141413]/80">
                Select an optional concern below to see what a mentor examines in real preparation inputs. No automated diagnosis or assigned template plan.
              </p>
            </div>

            {/* 4 Experienced-Professional Concern Chips */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5" role="group" aria-label="Common experienced-professional transition concerns">
              {PROFESSIONAL_CONCERNS.map((concern) => {
                const isSelected = selectedConcernId === concern.id;
                return (
                  <button
                    key={concern.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectConcern(concern.id)}
                    className={`min-h-[56px] text-left p-4 rounded-2xl border-2 border-[#141413] shadow-[3px_3px_0px_0px_#141413] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2] focus-visible:ring-offset-2 ${
                      isSelected
                        ? 'bg-[#FEF08A] translate-x-[-1px] translate-y-[-1px] shadow-[5px_5px_0px_0px_#141413]'
                        : 'bg-white hover:bg-[#FEF08A]/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-black text-sm leading-snug text-[#141413]">
                        {concern.chipLabel}
                      </span>
                      <span
                        className={`w-5 h-5 rounded-full border-2 border-[#141413] shrink-0 inline-flex items-center justify-center ${
                          isSelected ? 'bg-[#141413] text-[#FEF08A]' : 'bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Revealed Mentor Examination Panel */}
            <div aria-live="polite">
              {selectedConcern ? (
                <div className="rounded-3xl border-2 border-[#141413] bg-white p-5 sm:p-7 shadow-[5px_5px_0px_0px_#141413]">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b-2 border-[#141413]/15">
                    <div>
                      <span className="text-[11px] font-mono font-black uppercase tracking-wider text-[#0f6f8f]">
                        What a mentor examines
                      </span>
                      <h3 className="text-lg sm:text-xl font-black text-[#141413] mt-0.5">
                        {selectedConcern.chipLabel}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedConcernId(null)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 min-h-[36px] rounded-full border-2 border-[#141413] bg-[#FDFCF7] hover:bg-[#FEF08A] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Clear choice</span>
                    </button>
                  </div>

                  <p className="text-sm sm:text-base font-bold text-[#141413] mb-3">
                    {selectedConcern.questionSummary}
                  </p>
                  <p className="text-sm font-semibold text-[#141413]/85 leading-relaxed mb-4">
                    {selectedConcern.whatMentorExamines}
                  </p>

                  <div className="grid md:grid-cols-2 gap-4 mb-5">
                    <div className="p-4 rounded-2xl border-2 border-[#141413] bg-[#BAE6FD]/50">
                      <div className="text-xs font-mono font-black uppercase tracking-wider text-[#141413] mb-2">
                        Inputs checked during pre-enrolment review
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm font-bold text-[#141413]">
                        {selectedConcern.evidenceUsed.map((ev, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0f6f8f] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{ev}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-2xl border-2 border-[#141413] bg-[#FDFCF7] flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-mono font-black uppercase tracking-wider text-[#141413] mb-2">
                          Focus areas involved
                        </div>
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {selectedConcern.relevantLayerIds.map((layerId, i) => (
                            <button
                              key={layerId}
                              type="button"
                              onClick={() => {
                                setOpenLayers((prev) => ({ ...prev, [layerId]: true }));
                                scrollToHashTarget('how-it-works', true);
                              }}
                              className="px-2.5 py-1 rounded-full border-2 border-[#141413] bg-[#FEF08A] hover:bg-[#FDE047] text-xs font-black cursor-pointer"
                            >
                              {selectedConcern.relevantLayerLabels[i]}
                            </button>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs font-semibold text-[#141413]/75">
                        {selectedConcern.honestBoundary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`#${selectedConcern.relevantTargetId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToHashTarget(selectedConcern.relevantTargetId, true);
                      }}
                      className="min-h-[44px] px-5 py-2.5 rounded-full border-2 border-[#141413] bg-[#FEF08A] hover:bg-[#FDE047] font-black text-xs sm:text-sm inline-flex items-center gap-2 shadow-[2px_2px_0px_0px_#141413]"
                    >
                      <span>{selectedConcern.relevantActionLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={PMX_CONFIG.links.calendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackPmxEvent('consultation_click', { section: 'concerns', option: selectedFeeOption })}
                      className="min-h-[44px] px-5 py-2.5 rounded-full border-2 border-[#141413] bg-[#0f6f8f] text-white font-black text-xs sm:text-sm inline-flex items-center gap-2 shadow-[2px_2px_0px_0px_#141413]"
                    >
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      <span>Book a 1:1 consultation</span>
                    </a>
                  </div>
                </div>
              ) : (
                <p className="text-xs font-mono font-bold text-[#141413]/70">
                  Tip: Choose any chip above to inspect what a mentor reviews, or scroll straight to the five review areas and Rahul’s video below.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 03 — FIVE LAYERS (#how-it-works) */}
        <section
          id="how-it-works"
          className="py-14 sm:py-20 bg-[#FDFCF7] border-b-2 border-[#141413] scroll-mt-24"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <span className="bg-[#BAE6FD] rounded-full border-2 border-[#141413] px-4 py-1 font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#141413] inline-block mb-3">
                02 · How it works
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#141413] tracking-tight mb-3">
                Where does your PM transition need attention?
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#141413]/85 leading-relaxed">
                Two people with the same job title can need very different plans. A mentor reviews your experience and preparation across five areas.
              </p>
            </div>

            {/* Numbered expandable strip on desktop / accordions on mobile */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-start">
              {PMX_LAYERS.map((layer) => {
                const isOpen = openLayers[layer.id];
                const isRelevant = selectedConcern?.relevantLayerIds.includes(layer.id) ?? false;
                const panelId = `layer-panel-${layer.id}`;
                return (
                  <div
                    key={layer.id}
                    className={`bg-white rounded-2xl border-2 border-[#141413] shadow-[0px_4px_0px_0px_#141413] overflow-hidden transition-all ${
                      isRelevant ? 'ring-2 ring-[#188ab2]' : ''
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleLayer(layer.id)}
                        className={`w-full min-h-[56px] p-4 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2] ${
                          isOpen ? layer.accentBg : 'bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono font-black text-xs px-2 py-0.5 rounded-md bg-white border border-[#141413]">
                              {layer.number}
                            </span>
                            <span className="font-black text-base text-[#141413]">{layer.name}</span>
                          </div>
                          {isRelevant && (
                            <span className="inline-block mt-1.5 font-mono font-black text-[10px] uppercase bg-[#188ab2] text-white px-2 py-0.5 rounded-full">
                              Matches your selection
                            </span>
                          )}
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 text-[#141413] transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    <div id={panelId} hidden={!isOpen} className="p-4 border-t-2 border-[#141413] space-y-3 text-left bg-white">
                      <div>
                        <div className="font-mono font-black text-[10px] uppercase text-[#188ab2] mb-0.5">
                          Visitor question
                        </div>
                        <p className="text-sm font-black text-[#141413]">{layer.visitorQuestion}</p>
                      </div>
                      <div>
                        <div className="font-mono font-black text-[10px] uppercase text-slate-600 mb-0.5">
                          Mentor review
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-[#141413]/85">
                          {layer.mentorReview}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[#141413]/15">
                        <div className="font-mono font-black text-[10px] uppercase text-slate-600 mb-0.5">
                          Example output
                        </div>
                        <p className="text-xs sm:text-sm font-extrabold text-[#141413]">
                          {layer.exampleOutput}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Process summary strip */}
            <div className="mt-8 bg-[#FEF08A] rounded-2xl border-2 border-[#141413] p-4 sm:p-5 text-center shadow-[0px_4px_0px_0px_#141413]">
              <p className="text-xs sm:text-sm md:text-base font-black text-[#141413]">
                Assess your starting point → Agree a roadmap → Work on priorities → Get feedback → Adjust your plan.
              </p>
            </div>
          </div>
        </section>

        {/* 04 — RAHUL'S VIDEO / STORY (#rahul) */}
        <section
          id="rahul"
          className="py-14 sm:py-20 bg-white border-b-2 border-[#141413] scroll-mt-24"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            <div className="text-center mb-8">
              <span className="bg-[#E9D5FF] rounded-full border-2 border-[#141413] px-4 py-1 font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#141413] inline-block mb-3">
                {RAHUL_STORY.label}
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#141413] tracking-tight">
                {RAHUL_STORY.heading}
              </h2>
            </div>

            {/* Responsive 16:9 Playable Rahul Video */}
            <div className="bg-[#FDFCF7] rounded-3xl border-2 border-[#141413] shadow-[0px_6px_0px_0px_#141413] overflow-hidden mb-6">
              {activeVideoSrc ? (
                <div className="aspect-video w-full bg-[#141413] relative">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    width={1280}
                    height={720}
                    poster={PMX_CONFIG.media.rahulVideo.poster || undefined}
                    onPlay={() => trackPmxEvent('rahul_play', { section: 'rahul' })}
                    onEnded={() => trackPmxEvent('rahul_complete', { section: 'rahul' })}
                    className="w-full h-full object-contain bg-[#141413]"
                  >
                    <source src={`${activeVideoSrc}#t=0.5`} type="video/mp4" />
                    {PMX_CONFIG.media.rahulVideo.captionsVtt && (
                      <track
                        src={PMX_CONFIG.media.rahulVideo.captionsVtt}
                        kind="captions"
                        srcLang="en"
                        label="English"
                        default
                      />
                    )}
                  </video>
                </div>
              ) : (
                <div className="aspect-video w-full bg-[#FFFDF5] p-5 sm:p-8 flex flex-col justify-between border-b-2 border-[#141413]">
                  <p className="text-xl sm:text-3xl font-black text-[#141413] tracking-tight">
                    {RAHUL_STORY.posterCopy}
                  </p>
                </div>
              )}
            </div>

            {/* Expandable 6-Week Roadmap outside the player */}
            <div className="bg-[#FDFCF7] rounded-2xl border-2 border-[#141413] shadow-[0px_4px_0px_0px_#141413] overflow-hidden mb-6">
              <button
                type="button"
                aria-expanded={isRoadmapOpen}
                aria-controls="rahul-roadmap"
                onClick={() => {
                  const next = !isRoadmapOpen;
                  setIsRoadmapOpen(next);
                  if (next) trackPmxEvent('roadmap_open', { section: 'rahul' });
                }}
                className="w-full min-h-[52px] px-5 py-4 bg-[#FEF08A] hover:bg-[#FDE047] flex items-center justify-between gap-3 text-left font-black text-sm sm:text-base text-[#141413] cursor-pointer transition-colors"
              >
                <span>See Rahul’s six-week roadmap</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 transition-transform duration-150 ${isRoadmapOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              <div id="rahul-roadmap" hidden={!isRoadmapOpen} className="p-5 sm:p-6 bg-white border-t-2 border-[#141413]">
                <p className="text-xs font-mono font-black uppercase text-[#188ab2] mb-4">
                  {RAHUL_STORY.roadmapNote}
                </p>

                <div className="space-y-2.5">
                  {RAHUL_STORY.roadmap.map((row) => (
                    <div
                      key={row.week}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 p-3 rounded-xl border-2 border-[#141413] bg-[#FDFCF7] items-start"
                    >
                      <div className="sm:col-span-2 font-mono font-black text-xs uppercase bg-[#FEF08A] border border-[#141413] rounded-md px-2 py-1 inline-block w-fit">
                        Week {row.week}
                      </div>
                      <div className="sm:col-span-6 text-sm font-bold text-[#141413]">{row.focus}</div>
                      <div className="sm:col-span-4 text-xs sm:text-sm font-extrabold text-[#188ab2]">
                        {row.output}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Rahul Section Brochure Callout */}
            {activeBrochureUrl && (
              <div className="bg-[#FDFCF7] rounded-2xl border-2 border-[#141413] p-5 sm:p-6 shadow-[0px_4px_0px_0px_#141413] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                <div className="space-y-1">
                  <p className="text-sm sm:text-base font-black text-[#141413]">
                    Want the full curriculum, weekly studio breakdown and fee structure?
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#141413]/80">
                    Share your details in a quick form to download the complete PM-X Accelerator brochure (PDF).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openBrochureDialog}
                  className="shrink-0 min-h-[48px] px-6 py-3 rounded-full bg-[#188ab2] hover:bg-[#0f6f8f] text-white border-2 border-[#141413] font-black text-sm shadow-[3px_3px_0px_0px_#141413] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#141413] inline-flex items-center justify-center gap-2 cursor-pointer transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:ring-offset-2"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Download Full Curriculum Brochure</span>
                </button>
              </div>
            )}

            {/* Native Modal Dialog for Brochure Lead Form */}
            <dialog
              ref={brochureDialogRef}
              {...({ closedby: 'any' } as Record<string, string>)}
              onClose={() => {
                setIsBrochureDialogOpen(false);
                if (brochureDialogRef.current) {
                  brochureDialogRef.current.returnValue = '';
                }
              }}
              onPointerDown={(e) => {
                if ('closedBy' in HTMLDialogElement.prototype) return;
                if (brochureDialogRef.current) {
                  brochurePressedOutsideRef.current = isPointerOutsideDialog(e, brochureDialogRef.current);
                }
              }}
              onPointerUp={(e) => {
                if ('closedBy' in HTMLDialogElement.prototype) return;
                if (
                  brochurePressedOutsideRef.current &&
                  brochureDialogRef.current &&
                  isPointerOutsideDialog(e, brochureDialogRef.current)
                ) {
                  closeBrochureDialog();
                }
                brochurePressedOutsideRef.current = false;
              }}
              aria-labelledby="brochure-dialog-title"
              className="pmx-brochure-dialog m-auto max-w-md w-[calc(100%-2rem)] rounded-3xl border-2 border-[#141413] bg-[#FDFCF7] p-0 shadow-[0px_8px_0px_0px_#141413] text-left"
            >
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="bg-[#FEF08A] border border-[#141413] rounded-full px-3 py-0.5 font-mono font-black text-[10px] uppercase inline-block mb-2">
                      PM-X Accelerator PDF
                    </span>
                    <h1 id="brochure-dialog-title" className="text-xl sm:text-2xl font-black text-[#141413] leading-tight">
                      Download Full Curriculum &amp; Brochure
                    </h1>
                  </div>
                  <button
                    type="button"
                    onClick={closeBrochureDialog}
                    aria-label="Close brochure download form"
                    className="min-w-[44px] min-h-[44px] rounded-full border-2 border-[#141413] bg-white hover:bg-[#FEF08A] flex items-center justify-center cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2]"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                {brochureStatus === 'success' ? (
                  <div role="status" aria-live="polite" className="space-y-4 text-center py-4">
                    <div className="w-14 h-14 rounded-2xl border-2 border-[#141413] bg-[#D1FAE5] flex items-center justify-center mx-auto shadow-[3px_3px_0px_0px_#141413]">
                      <CheckCircle2 className="w-7 h-7 text-[#141413]" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <h2 className="text-xl font-black text-[#141413]">Your brochure download has started</h2>
                      <p className="text-sm font-semibold text-[#141413]/80">
                        If the PDF did not start downloading automatically, use the button below.
                      </p>
                    </div>
                    <div className="flex flex-col gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={triggerBrochureDownload}
                        className="w-full min-h-[48px] px-5 py-3 rounded-full bg-[#188ab2] hover:bg-[#0f6f8f] text-white border-2 border-[#141413] font-black text-sm shadow-[3px_3px_0px_0px_#141413] inline-flex items-center justify-center gap-2 cursor-pointer transition-all"
                      >
                        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Download Brochure Again (PDF)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setBrochureStatus('idle')}
                        className="w-full min-h-[44px] px-5 py-2.5 rounded-full bg-white hover:bg-[#FEF08A] text-[#141413] border-2 border-[#141413] font-bold text-xs cursor-pointer transition-colors"
                      >
                        Submit with different details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleBrochureSubmit} noValidate className="space-y-4">
                    <p className="text-xs sm:text-sm font-semibold text-[#141413]/80">
                      Fill in your details below and the full 23-page brochure will start downloading immediately.
                    </p>

                    <div className="space-y-1.5">
                      <label htmlFor="brochure-full-name" className="block text-xs font-black uppercase tracking-wide text-[#141413]">
                        Full name <span aria-hidden="true" className="text-[#188ab2]">*</span>
                      </label>
                      <input
                        ref={brochureNameInputRef}
                        id="brochure-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        enterKeyHint="next"
                        required
                        minLength={2}
                        autoFocus
                        value={brochureForm.fullName}
                        aria-invalid={Boolean(brochureErrors.fullName)}
                        aria-describedby={brochureErrors.fullName ? 'brochure-full-name-error' : undefined}
                        onChange={(e) => {
                          const val = e.target.value;
                          setBrochureForm((prev) => ({ ...prev, fullName: val }));
                          if (brochureErrors.fullName && !validateBrochureField('fullName', val)) {
                            setBrochureErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        onBlur={(e) => {
                          if (!e.target.value) return;
                          setBrochureErrors((prev) => ({
                            ...prev,
                            fullName: validateBrochureField('fullName', e.target.value),
                          }));
                        }}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl border-2 border-[#141413] bg-white text-base font-bold text-[#141413] placeholder:text-[#141413]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2]"
                      />
                      {brochureErrors.fullName && (
                        <p id="brochure-full-name-error" className="text-xs font-bold text-red-700">
                          {brochureErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="brochure-email" className="block text-xs font-black uppercase tracking-wide text-[#141413]">
                        Email address <span aria-hidden="true" className="text-[#188ab2]">*</span>
                      </label>
                      <input
                        ref={brochureEmailInputRef}
                        id="brochure-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        required
                        value={brochureForm.email}
                        aria-invalid={Boolean(brochureErrors.email)}
                        aria-describedby={brochureErrors.email ? 'brochure-email-error' : undefined}
                        onChange={(e) => {
                          const val = e.target.value;
                          setBrochureForm((prev) => ({ ...prev, email: val }));
                          if (brochureErrors.email && !validateBrochureField('email', val)) {
                            setBrochureErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        onBlur={(e) => {
                          if (!e.target.value) return;
                          setBrochureErrors((prev) => ({
                            ...prev,
                            email: validateBrochureField('email', e.target.value),
                          }));
                        }}
                        placeholder="you@example.com"
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl border-2 border-[#141413] bg-white text-base font-bold text-[#141413] placeholder:text-[#141413]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2]"
                      />
                      {brochureErrors.email && (
                        <p id="brochure-email-error" className="text-xs font-bold text-red-700">
                          {brochureErrors.email}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="brochure-phone" className="block text-xs font-black uppercase tracking-wide text-[#141413]">
                        WhatsApp / Phone number <span aria-hidden="true" className="text-[#188ab2]">*</span>
                      </label>
                      <input
                        ref={brochurePhoneInputRef}
                        id="brochure-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        enterKeyHint="done"
                        required
                        minLength={10}
                        value={brochureForm.phone}
                        aria-invalid={Boolean(brochureErrors.phone)}
                        aria-describedby={brochureErrors.phone ? 'brochure-phone-error' : undefined}
                        onChange={(e) => {
                          const val = e.target.value;
                          setBrochureForm((prev) => ({ ...prev, phone: val }));
                          if (brochureErrors.phone && !validateBrochureField('phone', val)) {
                            setBrochureErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        onBlur={(e) => {
                          if (!e.target.value) return;
                          setBrochureErrors((prev) => ({
                            ...prev,
                            phone: validateBrochureField('phone', e.target.value),
                          }));
                        }}
                        placeholder="+91 98765 43210"
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl border-2 border-[#141413] bg-white text-base font-bold text-[#141413] placeholder:text-[#141413]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2]"
                      />
                      {brochureErrors.phone && (
                        <p id="brochure-phone-error" className="text-xs font-bold text-red-700">
                          {brochureErrors.phone}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={brochureStatus === 'submitting'}
                      className="w-full min-h-[48px] px-6 py-3.5 rounded-full bg-[#188ab2] hover:bg-[#0f6f8f] disabled:opacity-70 text-white border-2 border-[#141413] font-black text-sm shadow-[3px_3px_0px_0px_#141413] inline-flex items-center justify-center gap-2 cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:ring-offset-2"
                    >
                      {brochureStatus === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                          <span>Preparing Brochure...</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Submit &amp; Download Brochure</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </dialog>
          </div>
        </section>

        {/* 05 — SAMPLE WORK (#sample-work) */}
        <section
          id="sample-work"
          className="py-14 sm:py-20 bg-[#FDFCF7] border-b-2 border-[#141413] scroll-mt-24"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="bg-[#FEF08A] rounded-full border-2 border-[#141413] px-4 py-1 font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#141413] inline-block mb-3">
                03 · Sample work
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#141413] tracking-tight mb-3">
                See what you could work on.
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#141413]/85">
                Outputs depend on your assessment and the work you complete. Inspect three illustrative examples below.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {SAMPLE_WORK_PREVIEWS.map((sample) => (
                <div
                  key={sample.id}
                  className={`${sample.cardBg} rounded-2xl border-2 border-[#141413] p-6 shadow-[0px_5px_0px_0px_#141413] flex flex-col justify-between text-left`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="text-lg font-black text-[#141413]">{sample.title}</h3>
                      <span className="bg-white text-[#141413] border border-[#141413] rounded-full px-2.5 py-0.5 font-mono font-black text-[10px] uppercase">
                        {sample.tag}
                      </span>
                    </div>

                    {sample.before && sample.after ? (
                      <div className="space-y-2 mb-4 text-xs sm:text-sm">
                        <div className="bg-white/90 border border-[#141413] rounded-xl p-2.5">
                          <span className="font-mono font-black text-[10px] uppercase text-slate-600 block">
                            Before
                          </span>
                          <p className="font-semibold text-[#141413]">{sample.before}</p>
                        </div>
                        <div className="bg-white border-2 border-[#141413] rounded-xl p-2.5">
                          <span className="font-mono font-black text-[10px] uppercase text-[#188ab2] block">
                            After
                          </span>
                          <p className="font-extrabold text-[#141413]">{sample.after}</p>
                        </div>
                        {sample.mentorPrompt && (
                          <p className="text-xs font-bold text-[#141413]/85">
                            <span className="font-mono uppercase text-[10px] text-[#141413]">Mentor prompt: </span>
                            “{sample.mentorPrompt}”
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-sm font-bold text-[#141413] bg-white border-2 border-[#141413] rounded-xl p-3.5 mb-4 leading-relaxed">
                        “{sample.summary}”
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => openSampleDialog(sample, e.currentTarget)}
                    className="min-h-[44px] w-full py-2.5 px-4 rounded-full bg-white hover:bg-[#141413] hover:text-white text-[#141413] border-2 border-[#141413] font-black text-xs uppercase shadow-[2px_2px_0px_0px_#141413] cursor-pointer transition-colors"
                  >
                    Inspect {sample.title}
                  </button>
                </div>
              ))}
            </div>

            {/* Additional possible outputs */}
            <div className="bg-white rounded-2xl border-2 border-[#141413] p-5 sm:p-6 shadow-[0px_4px_0px_0px_#141413] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-black text-base text-[#141413] mb-1">
                  Other possible outputs depending on your plan
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#141413]/80">
                  Outputs depend on your assessment and the work completed during the six weeks.
                </p>
              </div>
              <ul className="flex flex-wrap gap-2 list-none m-0 p-0">
                {ADDITIONAL_POSSIBLE_OUTPUTS.map((item) => (
                  <li
                    key={item}
                    className="px-3 py-1.5 rounded-full bg-[#FDFCF7] border-2 border-[#141413] text-xs font-black text-[#141413]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Native Modal Dialog for Sample Inspection (supports Escape & returns focus to trigger) */}
          <dialog
            ref={sampleDialogRef}
            onClose={closeSampleDialog}
            onClick={(e) => {
              if (e.target === sampleDialogRef.current) {
                closeSampleDialog();
              }
            }}
            aria-labelledby="sample-dialog-title"
            className="pmx-sample-dialog m-auto max-w-lg w-[calc(100%-2rem)] rounded-3xl border-2 border-[#141413] bg-white p-0 shadow-[0px_8px_0px_0px_#141413] text-left"
          >
            {activeSample && (
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="bg-[#FEF08A] border border-[#141413] rounded-full px-3 py-0.5 font-mono font-black text-[10px] uppercase inline-block mb-2">
                      {activeSample.tag}
                    </span>
                    <h3 id="sample-dialog-title" className="text-2xl font-black text-[#141413]">
                      {activeSample.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={closeSampleDialog}
                    aria-label="Close sample preview"
                    className="min-w-[44px] min-h-[44px] rounded-full border-2 border-[#141413] bg-white hover:bg-[#FEF08A] flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                {activeSample.before && activeSample.after ? (
                  <div className="space-y-3">
                    <div className="bg-slate-50 border-2 border-[#141413] rounded-xl p-3.5">
                      <span className="font-mono font-black text-[10px] uppercase text-slate-600 block mb-1">
                        Before
                      </span>
                      <p className="text-sm font-semibold text-[#141413]">{activeSample.before}</p>
                    </div>
                    <div className="bg-[#BAE6FD]/40 border-2 border-[#141413] rounded-xl p-3.5">
                      <span className="font-mono font-black text-[10px] uppercase text-[#188ab2] block mb-1">
                        After
                      </span>
                      <p className="text-sm font-extrabold text-[#141413]">{activeSample.after}</p>
                    </div>
                    {activeSample.mentorPrompt && (
                      <div className="bg-[#FEF08A] border-2 border-[#141413] rounded-xl p-3.5">
                        <span className="font-mono font-black text-[10px] uppercase text-[#141413] block mb-1">
                          Mentor prompt
                        </span>
                        <p className="text-sm font-bold text-[#141413]">“{activeSample.mentorPrompt}”</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-[#FEF08A]/50 border-2 border-[#141413] rounded-xl p-4">
                    <p className="text-base font-extrabold text-[#141413]">“{activeSample.summary}”</p>
                  </div>
                )}

                <p className="text-sm font-semibold text-[#141413]/85 leading-relaxed">
                  {activeSample.detailNote}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={PMX_CONFIG.links.calendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackPmxEvent('consultation_click', { section: 'sample-dialog' })}
                    className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#188ab2] text-white border-2 border-[#141413] font-black text-xs uppercase inline-flex items-center gap-2"
                  >
                    <span>Book a 1:1 consultation</span>
                  </a>
                  <button
                    type="button"
                    onClick={closeSampleDialog}
                    className="min-h-[44px] px-5 py-2.5 rounded-full bg-white hover:bg-slate-100 text-[#141413] border-2 border-[#141413] font-black text-xs uppercase cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </dialog>
        </section>

        {/* 06 — LIVE STUDIOS AND INDIVIDUAL SUPPORT (#studios) */}
        <section
          id="studios"
          className="py-14 sm:py-20 bg-white border-b-2 border-[#141413] scroll-mt-24"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="bg-[#BAE6FD] rounded-full border-2 border-[#141413] px-4 py-1 font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#141413] inline-block mb-3">
                04 · Live studios &amp; support
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#141413] tracking-tight mb-3">
                Bring the work you’re already doing.
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#141413]/85">
                Five live group hours are available each weekend for six weeks. Attend the studios relevant to your priorities.{' '}
                {isCohortSchedulePending()
                  ? PMX_CONFIG.cohort.pendingScheduleCopy
                  : PMX_CONFIG.cohort.confirmedSchedule}
              </p>
            </div>

            {/* 3 Existing Pastel Studio Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {PMX_CONFIG.studios.map((studio) => (
                <div
                  key={studio.id}
                  className={`${studio.cardBg} rounded-2xl border-2 border-[#141413] p-6 shadow-[0px_5px_0px_0px_#141413] flex flex-col justify-between text-left`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono font-black text-xs uppercase bg-white border-2 border-[#141413] rounded-full px-3 py-1 shadow-[1.5px_1.5px_0px_0px_#141413]">
                        Weekly group studio
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono font-black text-sm text-[#141413]">
                        <Clock className="w-4 h-4" aria-hidden="true" />
                        <span>{studio.duration}</span>
                      </span>
                    </div>
                    <h3 className="text-2xl font-black text-[#141413] mb-2">{studio.name}</h3>
                  </div>
                  <div className="pt-4 border-t-2 border-[#141413]/15">
                    <span className="font-mono font-black text-[10px] uppercase text-[#141413]/75 block mb-1">
                      What to bring
                    </span>
                    <p className="text-sm font-bold text-[#141413]">{studio.whatToBring}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Group Hours vs Individual Support Separation */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left">
              <div className="bg-[#FDFCF7] rounded-2xl border-2 border-[#141413] p-6 shadow-[0px_4px_0px_0px_#141413]">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-5 h-5 text-[#188ab2]" aria-hidden="true" />
                  <h3 className="text-xl font-black text-[#141413]">
                    Group studios · {PMX_CONFIG.supportLimits.totalGroupHours} hours available
                  </h3>
                </div>
                <ul className="space-y-2.5 text-sm font-semibold text-[#141413]/90">
                  <li>
                    • <strong>{PMX_CONFIG.supportLimits.weeklyGroupHours} live group hours each weekend</strong> across six weeks (30 hours total available).
                  </li>
                  <li>
                    • <strong>{PMX_CONFIG.supportLimits.focusedStudioReviewsCount} scheduled focused studio work review</strong> per participant, subject to timely submission of a concise work sample and a specific question. Other live reviews are selected.
                  </li>
                  <li>
                    • <strong>{PMX_CONFIG.supportLimits.postCohortGroupWeeks} further weeks of group support</strong> after the six weeks.
                  </li>
                  <li>
                    • <strong>{PMX_CONFIG.supportLimits.corePlatformAccessMonths} months of core platform access</strong>.
                  </li>
                </ul>
              </div>

              <div className="bg-[#FDFCF7] rounded-2xl border-2 border-[#141413] p-6 shadow-[0px_4px_0px_0px_#141413]">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare className="w-5 h-5 text-[#188ab2]" aria-hidden="true" />
                  <h3 className="text-xl font-black text-[#141413]">
                    Individual mentor support
                  </h3>
                </div>
                <ul className="space-y-2.5 text-sm font-semibold text-[#141413]/90 mb-4">
                  <li>
                    • <strong>{PMX_CONFIG.supportLimits.individualSessionsCount} individual {PMX_CONFIG.supportLimits.individualSessionMinutes}-minute mentor sessions</strong>, roughly fortnightly.
                  </li>
                  <li>
                    • <strong>{PMX_CONFIG.supportLimits.individualMocksCount} individual live mock interview</strong> with direct feedback.
                  </li>
                </ul>
                <div className="grid grid-cols-3 gap-2 pt-3 border-t-2 border-[#141413]/15 text-center">
                  {['1. Roadmap', '2. Progress correction', '3. Next steps'].map((cp) => (
                    <div
                      key={cp}
                      className="bg-white border-2 border-[#141413] rounded-xl px-2 py-2 text-xs font-black text-[#141413]"
                    >
                      {cp}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 07 — PRODUCT EXPERIENCE (#resources) */}
        <section
          id="resources"
          className="py-14 sm:py-20 bg-[#FDFCF7] border-b-2 border-[#141413] scroll-mt-24"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="bg-[#FEF08A] rounded-full border-2 border-[#141413] px-4 py-1 font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#141413] inline-block mb-3">
                05 · Try something
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#141413] tracking-tight mb-3">
                Try a product challenge.
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#141413]/85">
                Start with a public case preview before deciding on a consultation, or browse our free guides.
              </p>
            </div>

            {/* Compact BlueStone Teaser (full solver stays on /case-simulator?tab=bluestone-rca) */}
            <div className="bg-[#FFFDF5] rounded-2xl border-2 border-[#141413] shadow-[0px_6px_0px_0px_#141413] p-6 sm:p-8 text-left mb-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="bg-[#FEF08A] text-[#141413] font-mono text-[11px] font-black uppercase px-3 py-1 rounded-full border border-[#141413]">
                  Public preview · BlueStone RCA
                </span>
                <span className="text-xs font-mono font-bold text-[#141413]/75">
                  Interactive solver on separate page
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-[#141413] mb-3">
                Revenue is up 5%. Gross profit is down 15%. What would you ask first?
              </h3>

              <div className="grid grid-cols-2 max-w-sm gap-3 mb-5">
                <div className="bg-white border-2 border-[#141413] p-3 rounded-xl shadow-[2px_2px_0px_0px_#141413]">
                  <div className="text-[10px] font-mono uppercase font-black text-slate-600">Revenue</div>
                  <div className="text-base sm:text-lg font-black text-[#059669]">
                    ₹105 Cr <span className="text-xs">(+5%)</span>
                  </div>
                </div>
                <div className="bg-white border-2 border-[#141413] p-3 rounded-xl shadow-[2px_2px_0px_0px_#141413]">
                  <div className="text-[10px] font-mono uppercase font-black text-slate-600">Gross Profit</div>
                  <div className="text-base sm:text-lg font-black text-[#DC2626]">
                    ₹17.1 Cr <span className="text-xs">(-15%)</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/case-simulator?tab=bluestone-rca"
                  className="min-h-[44px] px-6 py-3 rounded-full bg-[#188ab2] hover:bg-[#0f6f8f] text-white border-2 border-[#141413] font-black text-sm shadow-[3px_3px_0px_0px_#141413] inline-flex items-center gap-2 transition-all"
                >
                  <span>Try the case</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/case-simulator"
                  className="min-h-[44px] px-5 py-3 rounded-full bg-white hover:bg-[#FEF08A] text-[#141413] border-2 border-[#141413] font-black text-xs uppercase inline-flex items-center gap-1.5 transition-all"
                >
                  <Target className="w-4 h-4 text-[#188ab2]" aria-hidden="true" />
                  <span>Open Case Simulator</span>
                </Link>
              </div>
            </div>

            {/* Secondary Links: Public Previews vs Included Platform Access */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="bg-white rounded-2xl border-2 border-[#141413] p-5 shadow-[0px_4px_0px_0px_#141413]">
                <span className="font-mono font-black text-[10px] uppercase text-[#059669] bg-[#D1FAE5] border border-[#141413] rounded-full px-2.5 py-0.5 inline-block mb-3">
                  Public previews · No sign-in required
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/resources?tab=guides"
                    className="min-h-[44px] p-3 rounded-xl border-2 border-[#141413] bg-[#FDFCF7] hover:bg-[#FEF08A] font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-[#188ab2] shrink-0" aria-hidden="true" />
                    <span>Interview guides</span>
                  </Link>
                  <Link
                    to="/resources?tab=jobs"
                    className="min-h-[44px] p-3 rounded-xl border-2 border-[#141413] bg-[#FDFCF7] hover:bg-[#FEF08A] font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-colors"
                  >
                    <Briefcase className="w-4 h-4 text-[#188ab2] shrink-0" aria-hidden="true" />
                    <span>PM opportunities</span>
                  </Link>
                  <Link
                    to="/resources?tab=case-studies"
                    className="min-h-[44px] p-3 rounded-xl border-2 border-[#141413] bg-[#FDFCF7] hover:bg-[#FEF08A] font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-colors"
                  >
                    <ClipboardCheck className="w-4 h-4 text-[#188ab2] shrink-0" aria-hidden="true" />
                    <span>Case studies</span>
                  </Link>
                  <Link
                    to="/portfolios"
                    className="min-h-[44px] p-3 rounded-xl border-2 border-[#141413] bg-[#FDFCF7] hover:bg-[#FEF08A] font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-colors"
                  >
                    <GraduationCap className="w-4 h-4 text-[#188ab2] shrink-0" aria-hidden="true" />
                    <span>Portfolios</span>
                  </Link>
                </div>
              </div>

              <div className="bg-white rounded-2xl border-2 border-[#141413] p-5 shadow-[0px_4px_0px_0px_#141413] flex flex-col justify-between">
                <div>
                  <span className="font-mono font-black text-[10px] uppercase text-[#141413] bg-[#E9D5FF] border border-[#141413] rounded-full px-2.5 py-0.5 inline-block mb-3">
                    Included platform access · Sign-in required
                  </span>
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <Dumbbell className="w-5 h-5 text-[#188ab2]" aria-hidden="true" />
                    <h3 className="font-black text-base text-[#141413]">PM Gym &amp; Learner Portal</h3>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#141413]/80 leading-relaxed mb-4">
                    Daily product-thinking prompts, recorded Foundations material (when selected), and cohort workspace. Included for six months with cohort enrolment.
                  </p>
                </div>
                <a
                  href={PMX_CONFIG.links.loginHref}
                  className="min-h-[44px] px-5 py-2.5 rounded-full bg-white hover:bg-[#FEF08A] border-2 border-[#141413] font-black text-xs uppercase inline-flex items-center justify-center gap-2 w-fit transition-colors"
                >
                  <span>Learner Login</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 08 — MENTORS (#mentors) */}
        <section
          id="mentors"
          className="py-14 sm:py-20 bg-white border-b-2 border-[#141413] scroll-mt-24"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="bg-[#FEF08A] rounded-full border-2 border-[#141413] px-4 py-1 font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#141413] inline-block mb-3">
                06 · Mentors
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#141413] tracking-tight mb-3">
                Meet the PMs behind the feedback.
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#141413]/75">
                Independent mentorship from practising Product Managers. Views and feedback are personal, not employer-endorsed.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {PMX_CONFIG.mentors.map((mentor) => (
                <div
                  key={mentor.id}
                  className="bg-[#FDFCF7] rounded-3xl border-2 border-[#141413] p-6 sm:p-8 shadow-[0px_5px_0px_0px_#141413] flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-20 h-20 rounded-full border-2 border-[#141413] overflow-hidden bg-white shadow-[0px_3px_0px_0px_#141413] shrink-0 aspect-square">
                        <img
                          src={mentor.photo}
                          alt={`${mentor.name}, ${mentor.role} at ${mentor.company}`}
                          className="w-full h-full object-cover object-top"
                          width={80}
                          height={80}
                        />
                      </div>
                      <div>
                        <h3 className="text-2xl font-black text-[#141413]">{mentor.name}</h3>
                        <div className="flex items-center gap-2 flex-wrap mt-0.5">
                          <span className="font-mono font-black text-[#188ab2] text-xs uppercase tracking-wider">
                            {mentor.role}, {mentor.company}
                          </span>
                          <a
                            href={mentor.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${mentor.name} on LinkedIn`}
                            className="inline-flex items-center justify-center min-w-[28px] min-h-[28px] text-[#0077B5] hover:opacity-80"
                          >
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base font-bold text-[#141413] leading-relaxed mb-4">
                      {mentor.focus}
                    </p>
                  </div>

                  <div className={`${mentor.badgeBg} rounded-2xl border-2 border-[#141413] p-4 shadow-[2px_2px_0px_0px_#141413]`}>
                    <span className="font-mono font-black text-[10px] uppercase text-[#141413]/80 block mb-1">
                      Example mentor question
                    </span>
                    <p className="text-sm font-extrabold text-[#141413]">
                      “{mentor.exampleQuestion}”
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 09 — EARLIER PARTICIPANTS (#stories) */}
        <section
          id="stories"
          className="py-14 sm:py-20 bg-[#FDFCF7] border-b-2 border-[#141413] scroll-mt-24"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="bg-[#FEF08A] rounded-full border-2 border-[#141413] px-4 py-1 font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#141413] inline-block mb-3">
                07 · Earlier participants
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#141413] tracking-tight mb-4">
                What previous participants improved.
              </h2>
              <div className="bg-white border-2 border-[#141413] rounded-xl px-4 py-2.5 inline-block shadow-[2px_2px_0px_0px_#141413]">
                <p className="text-xs sm:text-sm font-extrabold text-[#141413]">
                  {PMX_CONFIG.storiesDisclaimer}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-8">
              {PMX_CONFIG.stories.map((story) => (
                <div
                  key={story.id}
                  className="bg-white rounded-2xl border-2 border-[#141413] p-6 shadow-[0px_4px_0px_0px_#141413] flex flex-col justify-between"
                >
                  <div>
                    <span className="bg-[#FEF08A] text-[#141413] border border-[#141413] rounded-full px-3 py-0.5 font-mono font-black text-[10px] uppercase inline-block mb-4">
                      {story.theme}
                    </span>
                    <blockquote className="text-sm sm:text-base font-bold text-[#141413] leading-relaxed mb-5">
                      {story.excerpt}
                    </blockquote>
                  </div>
                  <div className="pt-3 border-t-2 border-[#141413]/10 font-black text-sm text-[#141413]">
                    {story.participant}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link
                to="/portfolios"
                className="min-h-[44px] px-6 py-2.5 rounded-full bg-white hover:bg-[#FEF08A] border-2 border-[#141413] font-black text-xs uppercase shadow-[2px_2px_0px_0px_#141413] inline-flex items-center gap-2 transition-colors"
              >
                <span>Inspect sample participant portfolios</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 10 — FEES (#fees) */}
        <section
          ref={feesSectionRef}
          id="fees"
          className="py-14 sm:py-20 bg-white border-b-2 border-[#141413] scroll-mt-24"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="bg-[#FEF08A] rounded-full border-2 border-[#141413] px-4 py-1 font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#141413] inline-block mb-3">
                08 · Fees
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#141413] tracking-tight mb-3">
                Choose based on what you’ve already practised.
              </h2>
            </div>

            {/* Two Equally Legible Fee Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-left">
              {[PMX_CONFIG.fees.accelerator, PMX_CONFIG.fees.foundations].map((plan) => {
                const isHighlighted = selectedFeeOption === plan.id;
                return (
                  <div
                    key={plan.id}
                    className={`rounded-3xl border-2 border-[#141413] p-6 sm:p-8 shadow-[0px_6px_0px_0px_#141413] flex flex-col justify-between transition-all ${
                      isHighlighted ? 'bg-[#FEF08A]/45 ring-2 ring-[#188ab2]' : 'bg-[#FDFCF7]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <h3 className="text-2xl font-black text-[#141413]">{plan.name}</h3>
                        {isHighlighted && (
                          <span className="bg-[#188ab2] text-white border border-[#141413] rounded-full px-2.5 py-0.5 font-mono font-black text-[10px] uppercase">
                            Selected
                          </span>
                        )}
                      </div>
                      <div className="font-mono font-black text-3xl sm:text-4xl text-[#188ab2] mb-4">
                        {plan.totalFormatted}
                      </div>
                      <p className="text-sm sm:text-base font-semibold text-[#141413]/90 leading-relaxed mb-6">
                        {plan.description}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <a
                        href={PMX_CONFIG.links.calendarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          setSelectedFeeOption(plan.id);
                          trackPmxEvent('consultation_click', { section: 'fees', option: plan.id });
                        }}
                        className="w-full min-h-[46px] px-6 py-3 rounded-full bg-[#188ab2] hover:bg-[#0f6f8f] text-white border-2 border-[#141413] font-black text-sm shadow-[3px_3px_0px_0px_#141413] inline-flex items-center justify-center gap-2 transition-all"
                      >
                        <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{plan.ctaLabel}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Shared Support Listed Once */}
            <div className="bg-[#BAE6FD]/45 rounded-2xl border-2 border-[#141413] p-5 sm:p-6 shadow-[0px_4px_0px_0px_#141413] text-left mb-6">
              <h3 className="font-mono font-black text-xs uppercase text-[#141413] mb-2">
                Included in both options (shared support)
              </h3>
              <p className="text-sm sm:text-base font-bold text-[#141413] leading-relaxed mb-4">
                {PMX_CONFIG.fees.sharedSupportSummary}
              </p>
              <div className="pt-4 border-t-2 border-[#141413]/15">
                <h4 className="font-mono font-black text-xs uppercase text-[#188ab2] mb-1">
                  What the extra {PMX_CONFIG.fees.extraFoundationsAmount} covers
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-[#141413]/90 leading-relaxed">
                  {PMX_CONFIG.fees.extraFoundationsSummary}
                </p>
              </div>
            </div>

            {/* Student Instalments & Refund Block Beside Each Other */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-6">
              <div className="bg-[#FDFCF7] rounded-2xl border-2 border-[#141413] p-5 sm:p-6 shadow-[0px_4px_0px_0px_#141413] flex flex-col justify-between">
                <div>
                  <h3 className="font-mono font-black text-xs uppercase text-[#188ab2] mb-2">
                    Student instalments (₹15,000 Accelerator only)
                  </h3>
                  <p className="text-sm font-bold text-[#141413] leading-relaxed mb-4">
                    {PMX_CONFIG.fees.studentInstalments}
                  </p>
                </div>
                <a
                  href={PMX_CONFIG.links.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackPmxEvent('whatsapp_click', { section: 'student-instalments' })}
                  className="min-h-[44px] px-5 py-2.5 rounded-full bg-white hover:bg-[#FEF08A] text-[#141413] border-2 border-[#141413] font-black text-xs uppercase inline-flex items-center justify-center gap-2 w-fit transition-colors"
                >
                  <span>Check eligibility on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="bg-[#D1FAE5] rounded-2xl border-2 border-[#141413] p-5 sm:p-6 shadow-[0px_4px_0px_0px_#141413] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-5 h-5 text-[#065F46]" aria-hidden="true" />
                    <h3 className="font-mono font-black text-xs uppercase text-[#065F46]">
                      Two-week full refund
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base font-extrabold text-[#141413] leading-relaxed mb-3">
                    {PMX_CONFIG.refund.statement}
                  </p>
                </div>
                <div className="text-xs font-bold text-[#141413] space-y-1">
                  <div>
                    Questions:{' '}
                    <a href={PMX_CONFIG.links.emailHref} className="underline font-black">
                      {PMX_CONFIG.links.email}
                    </a>{' '}
                    ·{' '}
                    <a
                      href={PMX_CONFIG.links.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackPmxEvent('whatsapp_click', { section: 'refund-box' })}
                      className="underline font-black"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Outcomes Note */}
            <div className="bg-slate-50 rounded-xl border-2 border-[#141413] p-4 text-center">
              <p className="text-xs sm:text-sm font-extrabold text-[#141413]">
                {PMX_CONFIG.outcomesDisclaimer}
              </p>
            </div>
          </div>
        </section>

        {/* 10B — HOW TO JOIN (#how-to-join) */}
        <section
          id="how-to-join"
          className="py-14 sm:py-20 bg-white border-b-2 border-[#141413] scroll-mt-24"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#141413] tracking-tight mb-3">
                How to{' '}
                <span className="inline-block rounded-xl border-2 border-[#141413] bg-[#FDE047] px-3.5 py-0.5 shadow-[3px_3px_0px_0px_#141413] -rotate-1 font-black text-[#141413] align-baseline">
                  join?
                </span>
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#141413]/80 max-w-2xl mx-auto">
                No automated gateways, no automated rejections. We screen for alignment at every step.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 text-left mb-10">
              {/* Step 01 */}
              <div className="relative bg-white rounded-2xl border-2 border-[#141413] p-5 pt-7 shadow-[0px_5px_0px_0px_#141413] flex flex-col justify-between">
                <span className="absolute -top-3.5 -left-2.5 px-2.5 py-1 rounded-lg border-2 border-[#141413] bg-[#0f6f8f] text-white font-mono font-black text-xs shadow-[2px_2px_0px_0px_#141413]">
                  01
                </span>
                <div>
                  <h3 className="text-base font-black text-[#141413] mb-2">Apply Online</h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#141413]/80 leading-relaxed mb-4">
                    Choose a cohort track and complete your application form.
                  </p>
                </div>
                <a
                  href={PMX_CONFIG.links.earlyAccessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-full border-2 border-[#141413] bg-[#FEF08A] hover:bg-[#FDE047] text-[#141413] font-mono font-black text-[11px] uppercase shadow-[2px_2px_0px_0px_#141413] w-fit"
                >
                  <span>Early Access →</span>
                </a>
              </div>

              {/* Step 02 */}
              <div className="relative bg-white rounded-2xl border-2 border-[#141413] p-5 pt-7 shadow-[0px_5px_0px_0px_#141413] flex flex-col justify-between">
                <span className="absolute -top-3.5 -left-2.5 px-2.5 py-1 rounded-lg border-2 border-[#141413] bg-[#0f6f8f] text-white font-mono font-black text-xs shadow-[2px_2px_0px_0px_#141413]">
                  02
                </span>
                <div>
                  <h3 className="text-base font-black text-[#141413] mb-2">Message Us on WhatsApp</h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#141413]/80 leading-relaxed mb-4">
                    Drop us a message with your background and goals.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <a
                    href={PMX_CONFIG.links.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackPmxEvent('whatsapp_click', { section: 'how-to-join' })}
                    className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full border-2 border-[#141413] bg-[#0f6f8f] hover:bg-[#188ab2] text-white font-mono font-black text-[11px] uppercase shadow-[2px_2px_0px_0px_#141413] w-fit"
                  >
                    CHAT WITH US →
                  </a>
                  <div className="inline-block bg-[#FEF08A] border-2 border-[#141413] rounded-xl px-2.5 py-1.5 font-mono font-black text-[9px] leading-tight uppercase -rotate-1 shadow-[1.5px_1.5px_0px_0px_#141413]">
                    REPLIES WITHIN A FEW HOURS / NO COMMITMENT
                  </div>
                </div>
              </div>

              {/* Step 03 */}
              <div className="relative bg-white rounded-2xl border-2 border-[#141413] p-5 pt-7 shadow-[0px_5px_0px_0px_#141413]">
                <span className="absolute -top-3.5 -left-2.5 px-2.5 py-1 rounded-lg border-2 border-[#141413] bg-[#0f6f8f] text-white font-mono font-black text-xs shadow-[2px_2px_0px_0px_#141413]">
                  03
                </span>
                <h3 className="text-base font-black text-[#141413] mb-2">Get Decision</h3>
                <p className="text-xs sm:text-sm font-semibold text-[#141413]/80 leading-relaxed">
                  We confirm fit over WhatsApp and follow up with your application status and next steps.
                </p>
              </div>

              {/* Step 04 */}
              <div className="relative bg-white rounded-2xl border-2 border-[#141413] p-5 pt-7 shadow-[0px_5px_0px_0px_#141413]">
                <span className="absolute -top-3.5 -left-2.5 px-2.5 py-1 rounded-lg border-2 border-[#141413] bg-[#0f6f8f] text-white font-mono font-black text-xs shadow-[2px_2px_0px_0px_#141413]">
                  04
                </span>
                <h3 className="text-base font-black text-[#141413] mb-2">Batch Starts</h3>
                <p className="text-xs sm:text-sm font-semibold text-[#141413]/80 leading-relaxed">
                  Secure your slot. Onboarding details are shared over WhatsApp before the cohort begins.
                </p>
              </div>

              {/* Step 05 */}
              <div className="relative bg-white rounded-2xl border-2 border-[#141413] p-5 pt-7 shadow-[0px_5px_0px_0px_#141413]">
                <span className="absolute -top-3.5 -left-2.5 px-2.5 py-1 rounded-lg border-2 border-[#141413] bg-[#0f6f8f] text-white font-mono font-black text-xs shadow-[2px_2px_0px_0px_#141413]">
                  05
                </span>
                <h3 className="text-base font-black text-[#141413] mb-2">Lifetime Access</h3>
                <p className="text-xs sm:text-sm font-semibold text-[#141413]/80 leading-relaxed">
                  Join our active alumni network
                </p>
              </div>
            </div>

            <div className="text-center">
              <a
                href={PMX_CONFIG.links.earlyAccessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-7 py-3 rounded-full bg-[#FEF08A] hover:bg-[#FDE047] text-[#141413] border-2 border-[#141413] font-black text-sm sm:text-base shadow-[4px_4px_0px_0px_#141413] inline-flex items-center justify-center gap-2 transition-all"
              >
                <span>Apply for Early Access</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 11 — FAQ (#faq) */}
        <section
          id="faq"
          className="py-14 sm:py-20 bg-[#FDFCF7] border-b-2 border-[#141413] scroll-mt-24"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            <div className="text-center mb-8">
              <span className="bg-[#FEF08A] rounded-full border-2 border-[#141413] px-4 py-1 font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#141413] inline-block mb-3">
                09 · FAQ
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#141413] tracking-tight mb-3">
                What might stop you from joining?
              </h2>
              <p className="text-xs sm:text-sm font-bold text-[#141413]/85">
                PM-X Accelerator ₹15,000 total · Accelerator + Foundations ₹20,000 total · {PMX_CONFIG.refund.shortLine}.
              </p>
            </div>

            <div className="space-y-3 text-left">
              {PMX_FAQS.map((faq) => (
                <details
                  key={faq.id}
                  className="case-quiz-details bg-white rounded-2xl border-2 border-[#141413] shadow-[0px_3px_0px_0px_#141413] overflow-hidden"
                >
                  <summary className="case-quiz-summary min-h-[52px] px-5 py-4 font-black text-sm sm:text-base text-[#141413] cursor-pointer hover:bg-[#FEF08A]/40 transition-colors">
                    <span>{faq.question}</span>
                  </summary>
                  <div className="px-5 pb-4 pt-2 border-t border-[#141413]/15 text-sm sm:text-base font-semibold text-[#141413]/90 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 12 — CONSULTATION (#consultation) */}
        <section
          id="consultation"
          className="py-14 sm:py-20 bg-white scroll-mt-24"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center">
            <div className="bg-[#FEF08A] rounded-3xl border-2 border-[#141413] p-8 sm:p-12 shadow-[0px_8px_0px_0px_#141413]">
              <h2 className="text-3xl sm:text-5xl font-black text-[#141413] mb-3 tracking-tight">
                Let’s discuss your transition.
              </h2>
              <p className="text-sm sm:text-lg font-bold text-[#141413]/90 max-w-2xl mx-auto mb-8 leading-relaxed">
                Bring your current role, what you’ve tried and where you’re stuck. We’ll discuss which preparation pathway fits your needs.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 mb-6">
                <a
                  href={PMX_CONFIG.links.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackPmxEvent('consultation_click', {
                      section: 'consultation',
                      option: selectedFeeOption,
                    })
                  }
                  className="min-h-[48px] px-8 py-3.5 rounded-full bg-[#188ab2] hover:bg-[#0f6f8f] text-white border-2 border-[#141413] font-black text-sm sm:text-base shadow-[4px_4px_0px_0px_#141413] inline-flex items-center justify-center gap-2 transition-all"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Book a 1:1 consultation</span>
                </a>
                <a
                  href={PMX_CONFIG.links.earlyAccessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-7 py-3.5 rounded-full bg-white hover:bg-[#FDE047] text-[#141413] border-2 border-[#141413] font-black text-sm sm:text-base shadow-[4px_4px_0px_0px_#141413] inline-flex items-center justify-center gap-2 transition-all"
                >
                  <span>Get Early Access</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={PMX_CONFIG.links.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackPmxEvent('whatsapp_click', { section: 'consultation' })}
                  className="min-h-[48px] px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#141413] border-2 border-[#141413] font-black text-sm sm:text-base shadow-[4px_4px_0px_0px_#141413] inline-flex items-center justify-center gap-2 transition-all"
                >
                  <span>Ask on WhatsApp</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-bold text-[#141413]">
                <a
                  href={PMX_CONFIG.links.emailHref}
                  className="inline-flex items-center gap-1.5 underline hover:text-[#188ab2] min-h-[44px] px-2"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{PMX_CONFIG.links.email}</span>
                </a>

                {activeBrochureUrl && (
                  <a
                    href={activeBrochureUrl}
                    download={PMX_CONFIG.links.brochureFilename}
                    onClick={() => trackPmxEvent('brochure_click', { section: 'consultation' })}
                    className="inline-flex items-center gap-1.5 underline hover:text-[#188ab2] min-h-[44px] px-2"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download programme brochure (PDF)</span>
                  </a>
                )}

                <a
                  href={PMX_CONFIG.links.whatsappCommunityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline hover:text-[#188ab2] min-h-[44px] px-2"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Join WhatsApp community</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PmxFooter />
    </div>
  );
}

export default AppExecutive;
