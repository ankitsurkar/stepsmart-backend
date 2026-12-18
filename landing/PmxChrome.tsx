import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  BookOpen,
  HelpCircle,
  ClipboardCheck,
  Briefcase,
  Newspaper,
  GraduationCap,
  Target,
  Mail,
  ExternalLink,
  Calendar,
  MessageCircle,
  Timer,
  ArrowRight,
} from 'lucide-react';
import { PMX_CONFIG } from './pmxConfig';
import { trackPmxEvent } from './pmxAnalytics';

export function scrollToHashTarget(hashId: string, updateHistory = true) {
  if (typeof window === 'undefined') return;
  const target = document.getElementById(hashId);
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (updateHistory && window.location.hash !== `#${hashId}`) {
    window.history.pushState(null, '', `#${hashId}`);
  }
}

const BANNER_DISMISSED_KEY = 'pmx_announcement_banner_dismissed';
const BANNER_DISMISSED_EVENT = 'pmx_announcement_banner_dismissed_event';

export function GlobalAnnouncementBanner() {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(BANNER_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const handleSync = () => setDismissed(true);
    window.addEventListener(BANNER_DISMISSED_EVENT, handleSync);
    return () => window.removeEventListener(BANNER_DISMISSED_EVENT, handleSync);
  }, []);

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(BANNER_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new Event(BANNER_DISMISSED_EVENT));
  };

  return (
    <div
      role="region"
      aria-label="Cohort announcement"
      className="w-full bg-[#FEF08A] text-[#141413] border-b-2 border-[#141413] relative z-50"
      style={{
        paddingLeft: 'env(safe-area-inset-left, 0px)',
        paddingRight: 'env(safe-area-inset-right, 0px)',
      }}
    >
      <div className="container mx-auto max-w-7xl px-3 sm:px-6 py-2 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex-1 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-center">
          <p className="text-xs sm:text-sm font-extrabold leading-snug text-[#141413]">
            Prepared for PM roles, but still not getting interview calls? Check the PM-X Accelerator, specifically designed for your transition, starting from Jan 1st week.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href={PMX_CONFIG.links.calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPmxEvent('consultation_click', { section: 'announcement_banner' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-1 min-h-[30px] rounded-full border-2 border-[#141413] bg-[#188ab2] hover:bg-[#0f6f8f] text-white font-black text-xs shadow-[2px_2px_0px_0px_#141413] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Book a free 1:1 to know more</span>
            </a>
            <a
              href={PMX_CONFIG.links.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPmxEvent('whatsapp_click', { section: 'announcement_banner' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-1 min-h-[30px] rounded-full border-2 border-[#141413] bg-white hover:bg-[#FDFCF7] text-[#141413] font-black text-xs shadow-[2px_2px_0px_0px_#141413] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#188ab2] shrink-0" aria-hidden="true" />
              <span>Chat 1:1 · WhatsApp us</span>
            </a>
          </div>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close announcement banner"
          className="shrink-0 min-w-[32px] min-h-[32px] p-1.5 rounded-lg border border-transparent hover:border-[#141413] hover:bg-white/70 text-[#141413] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function PmxHeader({ activeOption }: { activeOption?: 'accelerator' | 'foundations' }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isMobileResourcesOpen, setIsMobileResourcesOpen] = useState(false);
  const resourcesContainerRef = useRef<HTMLDivElement>(null);
  const resourcesTriggerRef = useRef<HTMLButtonElement>(null);
  const resourcesMenuRef = useRef<HTMLUListElement>(null);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement>(null);
  const isHoverPreviewRef = useRef(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomeSurface =
    location.pathname === '/' ||
    location.pathname === '/professionals' ||
    location.pathname === '/accelerator';

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        mobileMenuTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    const menu = resourcesMenuRef.current;
    if (!menu) return;

    const handleToggle = (e: Event) => {
      const toggleEvent = e as ToggleEvent;
      const open = toggleEvent.newState === 'open';
      setIsResourcesOpen(open);
      if (!open) {
        isHoverPreviewRef.current = false;
      } else if (
        typeof CSS !== 'undefined' &&
        !CSS.supports('position-area', 'block-end') &&
        resourcesTriggerRef.current
      ) {
        const triggerRect = resourcesTriggerRef.current.getBoundingClientRect();
        const menuRect = menu.getBoundingClientRect();
        let top = triggerRect.bottom + 8;
        if (top + menuRect.height > window.innerHeight - 8) {
          top = Math.max(8, triggerRect.top - menuRect.height - 8);
        }
        const left = Math.min(
          Math.max(8, triggerRect.left),
          Math.max(8, window.innerWidth - menuRect.width - 8)
        );
        menu.style.top = `${top}px`;
        menu.style.left = `${left}px`;
      }
    };

    menu.addEventListener('toggle', handleToggle);
    return () => menu.removeEventListener('toggle', handleToggle);
  }, []);

  const openResourcesPreview = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !window.matchMedia('(hover: hover)').matches) return;
    const menu = resourcesMenuRef.current as
      | (HTMLUListElement & { showPopover?: (opts?: { source?: HTMLElement }) => void })
      | null;
    if (!menu || !('showPopover' in menu)) return;
    try {
      if (!menu.matches(':popover-open')) {
        isHoverPreviewRef.current = true;
        try {
          menu.showPopover?.({ source: resourcesTriggerRef.current ?? undefined });
        } catch {
          menu.showPopover?.();
        }
      }
    } catch {
      // Ignore if popover state cannot be queried
    }
  };

  const closeResourcesPreview = () => {
    if (!isHoverPreviewRef.current) return;
    const menu = resourcesMenuRef.current as (HTMLUListElement & { hidePopover?: () => void }) | null;
    menu?.hidePopover?.();
  };

  const closeResourcesMenu = () => {
    isHoverPreviewRef.current = false;
    const menu = resourcesMenuRef.current as (HTMLUListElement & { hidePopover?: () => void }) | null;
    try {
      menu?.hidePopover?.();
    } catch {
      setIsResourcesOpen(false);
    }
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, hashId: string) => {
    setIsMenuOpen(false);
    if (isHomeSurface) {
      e.preventDefault();
      scrollToHashTarget(hashId, true);
    } else {
      e.preventDefault();
      navigate(`/#${hashId}`);
    }
  };

  const handleBookClick = (section: string) => {
    trackPmxEvent('consultation_click', { section, option: activeOption });
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#FEF08A] focus:text-[#141413] focus:border-2 focus:border-[#141413] focus:font-black focus:text-xs focus:shadow-[2px_2px_0px_0px_#141413]"
      >
        Skip to main content
      </a>

      <GlobalAnnouncementBanner />

      <header
        className="sticky top-0 z-40 w-full bg-[#FDFCF7] border-b-2 border-[#141413]"
        style={{
          paddingTop: 'env(safe-area-inset-top, 0px)',
          paddingLeft: 'env(safe-area-inset-left, 0px)',
          paddingRight: 'env(safe-area-inset-right, 0px)',
        }}
      >
        <div className="container mx-auto px-3 sm:px-6 h-[72px] sm:h-20 max-w-7xl flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo linking home */}
          <Link
            to="/"
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-2 select-none shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2] focus-visible:ring-offset-2 rounded-lg px-1"
          >
            <img
              src="/stepsmart-logo.webp"
              alt="StepSmart"
              className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
              loading="eager"
              width="32"
              height="32"
            />
            <span className="font-black text-lg sm:text-2xl tracking-tight text-[#141413]">
              StepSmart
            </span>
          </Link>

          {/* Desktop Navigation: Logo · How it works · Mentors · Fees · Resources dropdown · Login · Early access */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-extrabold text-[#141413] shrink-0">
            <a
              href="/#how-it-works"
              onClick={(e) => handleAnchorClick(e, 'how-it-works')}
              className="hover:text-[#188ab2] transition-colors whitespace-nowrap py-2 min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2] rounded-md px-1"
            >
              How it works
            </a>
            <a
              href="/#mentors"
              onClick={(e) => handleAnchorClick(e, 'mentors')}
              className="hover:text-[#188ab2] transition-colors whitespace-nowrap py-2 min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2] rounded-md px-1"
            >
              Mentors
            </a>
            <a
              href="/#fees"
              onClick={(e) => handleAnchorClick(e, 'fees')}
              className="hover:text-[#188ab2] transition-colors whitespace-nowrap py-2 min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2] rounded-md px-1"
            >
              Fees
            </a>

            {/* Resources Dropdown */}
            <div
              ref={resourcesContainerRef}
              onPointerEnter={openResourcesPreview}
              onPointerLeave={closeResourcesPreview}
              onBlur={(e) => {
                if (e.relatedTarget && !resourcesContainerRef.current?.contains(e.relatedTarget as Node)) {
                  closeResourcesMenu();
                }
              }}
              className="relative shrink-0"
            >
              <button
                ref={resourcesTriggerRef}
                type="button"
                aria-expanded={isResourcesOpen}
                aria-controls="resources-menu"
                popoverTarget="resources-menu"
                onClick={(e) => {
                  if (isHoverPreviewRef.current) {
                    e.preventDefault();
                    isHoverPreviewRef.current = false;
                  }
                }}
                className="inline-flex items-center gap-1 hover:text-[#188ab2] transition-colors cursor-pointer font-extrabold whitespace-nowrap py-2 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2] rounded-md px-1"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${isResourcesOpen ? 'rotate-180 text-[#188ab2]' : ''}`}
                  aria-hidden="true"
                />
              </button>

              <ul
                id="resources-menu"
                ref={resourcesMenuRef}
                popover="auto"
                className="resources-dropdown w-72 bg-[#FDFCF7] border-2 border-[#141413] rounded-2xl shadow-[4px_4px_0px_0px_#141413] p-2 z-50 list-none"
              >
                <li className="mb-1.5 pb-1.5 border-b border-[#141413]/15">
                  <Link
                    to="/case-simulator"
                    onClick={closeResourcesMenu}
                    className="flex items-start gap-3 p-2.5 rounded-xl border-2 border-[#141413] bg-[#FEF08A] hover:bg-[#FDE047] shadow-[2px_2px_0px_0px_#141413] transition-all text-[#141413]"
                  >
                    <Target className="w-4 h-4 mt-0.5 shrink-0 text-[#141413]" aria-hidden="true" />
                    <div>
                      <div className="font-black text-xs uppercase tracking-wide flex items-center gap-1.5">
                        <span>Case Simulator</span>
                        <span className="bg-[#141413] text-[#FEF08A] text-[9px] font-black px-1.5 py-0.5 rounded-full">
                          Interactive
                        </span>
                      </div>
                      <div className="text-[11px] font-bold text-[#141413]/80">
                        BlueStone RCA, guesstimates &amp; product drills
                      </div>
                    </div>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/resources?tab=guides"
                    onClick={closeResourcesMenu}
                    className="flex items-start gap-3 p-2.5 rounded-xl border border-transparent hover:bg-[#FEF08A] hover:border-[#141413] transition-all text-[#141413]"
                  >
                    <BookOpen className="w-4 h-4 mt-0.5 shrink-0 text-[#188ab2]" aria-hidden="true" />
                    <div>
                      <div className="font-black text-xs uppercase tracking-wide">Interview Guides</div>
                      <div className="text-[11px] font-semibold text-[#141413]/70">Company interview loops &amp; prep</div>
                    </div>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/resources?tab=questions"
                    onClick={closeResourcesMenu}
                    className="flex items-start gap-3 p-2.5 rounded-xl border border-transparent hover:bg-[#FEF08A] hover:border-[#141413] transition-all text-[#141413]"
                  >
                    <HelpCircle className="w-4 h-4 mt-0.5 shrink-0 text-[#188ab2]" aria-hidden="true" />
                    <div>
                      <div className="font-black text-xs uppercase tracking-wide">Question Bank</div>
                      <div className="text-[11px] font-semibold text-[#141413]/70">Real PM interview questions</div>
                    </div>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/resources?tab=case-studies"
                    onClick={closeResourcesMenu}
                    className="flex items-start gap-3 p-2.5 rounded-xl border border-transparent hover:bg-[#FEF08A] hover:border-[#141413] transition-all text-[#141413]"
                  >
                    <ClipboardCheck className="w-4 h-4 mt-0.5 shrink-0 text-[#188ab2]" aria-hidden="true" />
                    <div>
                      <div className="font-black text-xs uppercase tracking-wide">Case Studies</div>
                      <div className="text-[11px] font-semibold text-[#141413]/70">Solved RCA &amp; product walkthroughs</div>
                    </div>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/resources?tab=jobs"
                    onClick={closeResourcesMenu}
                    className="flex items-start gap-3 p-2.5 rounded-xl border border-transparent hover:bg-[#FEF08A] hover:border-[#141413] transition-all text-[#141413]"
                  >
                    <Briefcase className="w-4 h-4 mt-0.5 shrink-0 text-[#188ab2]" aria-hidden="true" />
                    <div>
                      <div className="font-black text-xs uppercase tracking-wide">PM Opportunities</div>
                      <div className="text-[11px] font-semibold text-[#141413]/70">Curated PM &amp; APM openings</div>
                    </div>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/portfolios"
                    onClick={closeResourcesMenu}
                    className="flex items-start gap-3 p-2.5 rounded-xl border border-transparent hover:bg-[#FEF08A] hover:border-[#141413] transition-all text-[#141413]"
                  >
                    <GraduationCap className="w-4 h-4 mt-0.5 shrink-0 text-[#188ab2]" aria-hidden="true" />
                    <div>
                      <div className="font-black text-xs uppercase tracking-wide">Portfolios</div>
                      <div className="text-[11px] font-semibold text-[#141413]/70">Sample participant portfolios &amp; PRDs</div>
                    </div>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog"
                    onClick={closeResourcesMenu}
                    className="flex items-start gap-3 p-2.5 rounded-xl border border-transparent hover:bg-[#FEF08A] hover:border-[#141413] transition-all text-[#141413]"
                  >
                    <Newspaper className="w-4 h-4 mt-0.5 shrink-0 text-[#188ab2]" aria-hidden="true" />
                    <div>
                      <div className="font-black text-xs uppercase tracking-wide">Blog</div>
                      <div className="text-[11px] font-semibold text-[#141413]/70">PM transition guides &amp; insights</div>
                    </div>
                  </Link>
                </li>
              </ul>
            </div>
          </nav>

          {/* Desktop Right Actions: Login · Early access */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={PMX_CONFIG.links.loginHref}
              className="px-5 py-2 min-h-[44px] inline-flex items-center rounded-full border-2 border-[#141413] bg-white text-[#141413] hover:bg-[#FEF08A] shadow-[2px_2px_0px_0px_#141413] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all font-extrabold text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2]"
            >
              Login
            </a>
            <a
              href={PMX_CONFIG.links.earlyAccessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 min-h-[44px] rounded-full font-black border-2 border-[#141413] bg-[#188ab2] hover:bg-[#0f6f8f] text-white shadow-[2.5px_2.5px_0px_0px_#141413] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_#141413] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all text-sm cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
            >
              <span>Early access</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Header Actions: Direct Early access + Accessible Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href={PMX_CONFIG.links.earlyAccessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 min-h-[44px] rounded-full font-black border-2 border-[#141413] bg-white hover:bg-[#FEF08A] text-[#141413] shadow-[2px_2px_0px_0px_#141413] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all text-xs inline-flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2]"
            >
              <span>Early access</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#188ab2] shrink-0" aria-hidden="true" />
            </a>

            <button
              ref={mobileMenuTriggerRef}
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-site-menu"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="min-w-[44px] min-h-[44px] p-2 rounded-xl border-2 border-[#141413] bg-white shadow-[2px_2px_0px_0px_#141413] inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#188ab2]"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-[#141413]" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6 text-[#141413]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Navigation Menu */}
        {isMenuOpen && (
          <nav
            id="mobile-site-menu"
            aria-label="Mobile navigation"
            className="lg:hidden w-full bg-[#FDFCF7] border-t-2 border-b-2 border-[#141413] px-4 py-5 flex flex-col gap-2 shadow-[0px_4px_0px_0px_#141413] max-h-[calc(100dvh-76px)] overflow-y-auto"
          >
            <Link
              to="/case-simulator"
              onClick={() => setIsMenuOpen(false)}
              className="min-h-[44px] font-black text-base py-2.5 px-3.5 rounded-xl border-2 border-[#141413] bg-[#FEF08A] shadow-[2px_2px_0px_0px_#141413] flex items-center justify-between text-[#141413]"
            >
              <span className="flex items-center gap-2">
                <Target className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Case Simulator</span>
              </span>
              <span className="text-[10px] font-mono font-black uppercase bg-[#141413] text-[#FEF08A] px-2 py-0.5 rounded-full">
                Try live
              </span>
            </Link>

            <a
              href="/#how-it-works"
              onClick={(e) => handleAnchorClick(e, 'how-it-works')}
              className="min-h-[44px] flex items-center font-black text-base py-2 px-2 border-b border-[#141413]/15 text-[#141413]"
            >
              How it works
            </a>
            <a
              href="/#mentors"
              onClick={(e) => handleAnchorClick(e, 'mentors')}
              className="min-h-[44px] flex items-center font-black text-base py-2 px-2 border-b border-[#141413]/15 text-[#141413]"
            >
              Mentors
            </a>
            <a
              href="/#fees"
              onClick={(e) => handleAnchorClick(e, 'fees')}
              className="min-h-[44px] flex items-center font-black text-base py-2 px-2 border-b border-[#141413]/15 text-[#141413]"
            >
              Fees
            </a>

            <div className="border-b border-[#141413]/15 pb-1">
              <button
                type="button"
                aria-expanded={isMobileResourcesOpen}
                aria-controls="mobile-resources-submenu"
                onClick={() => setIsMobileResourcesOpen((prev) => !prev)}
                className="w-full min-h-[44px] flex items-center justify-between text-left font-black text-base py-2 px-2 hover:text-[#188ab2] cursor-pointer"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-150 ${isMobileResourcesOpen ? 'rotate-180 text-[#188ab2]' : ''}`}
                  aria-hidden="true"
                />
              </button>
              <ul id="mobile-resources-submenu" hidden={!isMobileResourcesOpen} className="mt-1 pl-4 pb-2 space-y-1 list-none">
                <li>
                  <Link
                    to="/resources?tab=guides"
                    onClick={() => setIsMenuOpen(false)}
                    className="min-h-[44px] flex items-center gap-2 py-1.5 text-sm font-extrabold text-[#141413] hover:text-[#188ab2]"
                  >
                    <BookOpen className="w-4 h-4 text-[#188ab2]" aria-hidden="true" />
                    <span>Interview Guides</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/resources?tab=questions"
                    onClick={() => setIsMenuOpen(false)}
                    className="min-h-[44px] flex items-center gap-2 py-1.5 text-sm font-extrabold text-[#141413] hover:text-[#188ab2]"
                  >
                    <HelpCircle className="w-4 h-4 text-[#188ab2]" aria-hidden="true" />
                    <span>Question Bank</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/resources?tab=case-studies"
                    onClick={() => setIsMenuOpen(false)}
                    className="min-h-[44px] flex items-center gap-2 py-1.5 text-sm font-extrabold text-[#141413] hover:text-[#188ab2]"
                  >
                    <ClipboardCheck className="w-4 h-4 text-[#188ab2]" aria-hidden="true" />
                    <span>Case Studies</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/resources?tab=jobs"
                    onClick={() => setIsMenuOpen(false)}
                    className="min-h-[44px] flex items-center gap-2 py-1.5 text-sm font-extrabold text-[#141413] hover:text-[#188ab2]"
                  >
                    <Briefcase className="w-4 h-4 text-[#188ab2]" aria-hidden="true" />
                    <span>PM Opportunities</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/portfolios"
                    onClick={() => setIsMenuOpen(false)}
                    className="min-h-[44px] flex items-center gap-2 py-1.5 text-sm font-extrabold text-[#141413] hover:text-[#188ab2]"
                  >
                    <GraduationCap className="w-4 h-4 text-[#188ab2]" aria-hidden="true" />
                    <span>Portfolios</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog"
                    onClick={() => setIsMenuOpen(false)}
                    className="min-h-[44px] flex items-center gap-2 py-1.5 text-sm font-extrabold text-[#141413] hover:text-[#188ab2]"
                  >
                    <Newspaper className="w-4 h-4 text-[#188ab2]" aria-hidden="true" />
                    <span>Blog</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 pt-3">
              <a
                href={PMX_CONFIG.links.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  handleBookClick('mobile_menu');
                  setIsMenuOpen(false);
                }}
                className="w-full min-h-[44px] py-3 px-4 rounded-full border-2 border-[#141413] bg-[#188ab2] text-white text-center font-black text-sm shadow-[3px_3px_0px_0px_#141413] inline-flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book a 1:1 consultation</span>
              </a>
              <a
                href={PMX_CONFIG.links.loginHref}
                onClick={() => setIsMenuOpen(false)}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-full border-2 border-[#141413] bg-white text-[#141413] text-center font-black text-sm shadow-[2px_2px_0px_0px_#141413] inline-flex items-center justify-center"
              >
                Login
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

const LAB_BANNER_DISMISSED_KEY = 'pmx_lab_corner_banner_dismissed';
const LAB_BANNER_DISMISSED_EVENT = 'pmx_lab_corner_banner_dismissed_event';

interface PmxLabCountdown {
  isLive: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isoDateTime: string;
}

type TemporalLike = {
  Now: {
    zonedDateTimeISO: (timeZone: string) => {
      until: (
        other: unknown,
        options: { largestUnit: string; smallestUnit: string }
      ) => {
        sign: number;
        days: number;
        hours: number;
        minutes: number;
        seconds: number;
      };
    };
  };
  PlainDate: {
    from: (dateStr: string) => {
      toPlainDateTime: (timeStr: string) => {
        toZonedDateTime: (timeZone: string) => unknown;
      };
    };
  };
};

function computePmxLabCountdown(): PmxLabCountdown {
  const { targetDate, targetTime, timeZone, utcOffset } = PMX_CONFIG.pmxLab;
  const isoDateTime = `${targetDate}T${targetTime}${utcOffset}`;

  const temporalApi = (globalThis as unknown as { Temporal?: TemporalLike }).Temporal;
  if (temporalApi?.Now?.zonedDateTimeISO && temporalApi?.PlainDate?.from) {
    try {
      const now = temporalApi.Now.zonedDateTimeISO(timeZone);
      const target = temporalApi.PlainDate.from(targetDate)
        .toPlainDateTime(targetTime)
        .toZonedDateTime(timeZone);
      const diff = now.until(target, { largestUnit: 'day', smallestUnit: 'second' });
      if (diff.sign <= 0) {
        return { isLive: true, days: 0, hours: 0, minutes: 0, seconds: 0, isoDateTime };
      }
      return {
        isLive: false,
        days: Math.max(0, diff.days),
        hours: Math.max(0, diff.hours),
        minutes: Math.max(0, diff.minutes),
        seconds: Math.max(0, diff.seconds),
        isoDateTime,
      };
    } catch {
      // Fall through to epoch offset calculation
    }
  }

  const targetMs = new Date(isoDateTime).getTime();
  const remainingSec = Math.floor((targetMs - Date.now()) / 1000);
  if (!Number.isFinite(remainingSec) || remainingSec <= 0) {
    return { isLive: true, days: 0, hours: 0, minutes: 0, seconds: 0, isoDateTime };
  }

  const days = Math.floor(remainingSec / 86400);
  const hours = Math.floor((remainingSec % 86400) / 3600);
  const minutes = Math.floor((remainingSec % 3600) / 60);
  const seconds = remainingSec % 60;

  return { isLive: false, days, hours, minutes, seconds, isoDateTime };
}

function padUnit(value: number): string {
  return String(value).padStart(2, '0');
}

export function PmxLabCornerBanner() {
  const location = useLocation();
  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(LAB_BANNER_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [countdown, setCountdown] = useState<PmxLabCountdown>(() => computePmxLabCountdown());

  useEffect(() => {
    const handleSync = () => setDismissed(true);
    window.addEventListener(LAB_BANNER_DISMISSED_EVENT, handleSync);
    return () => window.removeEventListener(LAB_BANNER_DISMISSED_EVENT, handleSync);
  }, []);

  useEffect(() => {
    if (dismissed || !PMX_CONFIG.pmxLab.enabled) return;
    setCountdown(computePmxLabCountdown());
    const timerId = window.setInterval(() => {
      setCountdown(computePmxLabCountdown());
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [dismissed]);

  if (!PMX_CONFIG.pmxLab.enabled || dismissed) return null;

  const hiddenPrefixes = ['/admin', '/dashboard', '/ai-lms', '/ai-deck', '/ai-slides-tab', '/ai-beginners', '/ai-seekho'];
  const isHiddenPath =
    location.pathname === '/ai' ||
    hiddenPrefixes.some((prefix) => location.pathname.startsWith(prefix));
  const currentTab = new URLSearchParams(location.search).get('tab');
  const isTargetSimulatorTab =
    location.pathname === '/case-simulator' && currentTab === 'stones-and-ladders';

  if (isHiddenPath || isTargetSimulatorTab) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(LAB_BANNER_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new Event(LAB_BANNER_DISMISSED_EVENT));
  };

  const timerText = countdown.isLive
    ? PMX_CONFIG.pmxLab.liveLabel
    : countdown.days > 0
      ? `${padUnit(countdown.days)}d ${padUnit(countdown.hours)}h ${padUnit(countdown.minutes)}m ${padUnit(countdown.seconds)}s`
      : `${padUnit(countdown.hours)}h ${padUnit(countdown.minutes)}m ${padUnit(countdown.seconds)}s`;

  return (
    <aside
      aria-label="PM-X Lab registration banner"
      className="fixed z-50 max-w-[calc(100vw-1.5rem)]"
      style={{
        bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))',
        right: 'calc(1rem + env(safe-area-inset-right, 0px))',
      }}
    >
      <div className="relative inline-flex items-center">
        <Link
          to={PMX_CONFIG.pmxLab.href}
          onClick={() => trackPmxEvent('pmx_lab_banner_click', { section: 'corner_banner' })}
          className="pmx-corner-pill group inline-flex items-center gap-2 sm:gap-2.5 rounded-full border-2 border-[#141413] bg-[#FDE047] hover:bg-[#FEF08A] px-3.5 py-2 sm:px-4 sm:py-2.5 text-[#141413] shadow-[4px_4px_0px_0px_#141413] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#141413] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#141413] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:ring-offset-2"
        >
          <Timer className="w-4 h-4 text-[#141413] shrink-0" aria-hidden="true" />
          <span className="font-mono font-extrabold text-[11px] sm:text-xs md:text-sm tracking-tight whitespace-nowrap">
            {PMX_CONFIG.pmxLab.label}
          </span>
          <time
            dateTime={countdown.isoDateTime}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] text-[#FDE047] px-2 sm:px-2.5 py-0.5 font-mono font-bold text-[10px] sm:text-xs tabular-nums whitespace-nowrap"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${countdown.isLive ? 'bg-emerald-400 animate-pulse' : 'bg-[#FDE047]'}`}
              aria-hidden="true"
            />
            <span>{timerText}</span>
          </time>
          <span className="inline-flex items-center gap-1 font-mono font-black text-[11px] sm:text-xs md:text-sm whitespace-nowrap">
            <span>{PMX_CONFIG.pmxLab.ctaLabel}</span>
            <ArrowRight
              className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </Link>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss PM-X Lab banner"
          className="absolute -top-2 -right-1.5 w-6 h-6 min-w-[24px] min-h-[24px] rounded-full bg-white hover:bg-[#FEF08A] text-[#141413] border-2 border-[#141413] shadow-[1.5px_1.5px_0px_0px_#141413] inline-flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}

export function PmxFooter() {
  const location = useLocation();
  const navigate = useNavigate();

  const isHomeSurface =
    location.pathname === '/' ||
    location.pathname === '/professionals' ||
    location.pathname === '/accelerator';

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, hashId: string) => {
    if (isHomeSurface) {
      e.preventDefault();
      scrollToHashTarget(hashId, true);
    } else {
      e.preventDefault();
      navigate(`/#${hashId}`);
    }
  };

  return (
    <footer className="bg-white py-14 border-t-2 border-[#141413] text-left">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: About */}
          <div>
            <span className="text-[11px] font-mono font-black uppercase tracking-wider text-[#188ab2] block mb-2">
              StepSmart
            </span>
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <img
                src="/stepsmart-logo.webp"
                alt="StepSmart"
                className="w-8 h-8 object-contain"
                width="32"
                height="32"
                loading="lazy"
              />
              <span className="font-black text-2xl tracking-tight text-[#141413]">
                StepSmart
              </span>
            </Link>
            <p className="text-slate-700 text-sm leading-relaxed font-semibold max-w-xs mb-4">
              Personalised Product Management mentorship focused on role targeting, work evidence, and interview practice.
            </p>
            <p className="text-xs font-bold text-slate-600">
              {PMX_CONFIG.cohort.programmeName} · {PMX_CONFIG.cohort.cohortMonth}
            </p>
          </div>

          {/* Column 2: Learning resources */}
          <div>
            <h3 className="font-mono font-black text-xs uppercase tracking-wider text-[#188ab2] mb-4">
              Learning resources
            </h3>
            <ul className="space-y-2.5 text-sm font-bold text-[#141413]">
              <li>
                <Link to="/case-simulator" className="hover:text-[#188ab2] transition-colors">
                  Case Simulator
                </Link>
              </li>
              <li>
                <Link to="/resources?tab=guides" className="hover:text-[#188ab2] transition-colors">
                  Interview Guides
                </Link>
              </li>
              <li>
                <Link to="/resources?tab=questions" className="hover:text-[#188ab2] transition-colors">
                  Question Bank
                </Link>
              </li>
              <li>
                <Link to="/resources?tab=case-studies" className="hover:text-[#188ab2] transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/resources?tab=jobs" className="hover:text-[#188ab2] transition-colors">
                  PM Opportunities
                </Link>
              </li>
              <li>
                <Link to="/portfolios" className="hover:text-[#188ab2] transition-colors">
                  Student Portfolios
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#188ab2] transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Programme & Company */}
          <div>
            <h3 className="font-mono font-black text-xs uppercase tracking-wider text-[#188ab2] mb-4">
              Programme
            </h3>
            <ul className="space-y-2.5 text-sm font-bold text-[#141413]">
              <li>
                <a
                  href="/#starting-point"
                  onClick={(e) => handleAnchorClick(e, 'starting-point')}
                  className="hover:text-[#188ab2] transition-colors"
                >
                  Find my starting point
                </a>
              </li>
              <li>
                <a
                  href="/#how-it-works"
                  onClick={(e) => handleAnchorClick(e, 'how-it-works')}
                  className="hover:text-[#188ab2] transition-colors"
                >
                  Five-layer assessment
                </a>
              </li>
              <li>
                <a
                  href="/#studios"
                  onClick={(e) => handleAnchorClick(e, 'studios')}
                  className="hover:text-[#188ab2] transition-colors"
                >
                  Live studios &amp; support
                </a>
              </li>
              <li>
                <a
                  href="/#fees"
                  onClick={(e) => handleAnchorClick(e, 'fees')}
                  className="hover:text-[#188ab2] transition-colors"
                >
                  Fees &amp; refund policy
                </a>
              </li>
              <li>
                <Link to="/students" className="hover:text-[#188ab2] transition-colors">
                  PM-X First Step (Students)
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#188ab2] transition-colors">
                  About StepSmart
                </Link>
              </li>
              <li>
                <a href={PMX_CONFIG.links.loginHref} className="hover:text-[#188ab2] transition-colors">
                  Learner Login
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Community */}
          <div>
            <h3 className="font-mono font-black text-xs uppercase tracking-wider text-[#188ab2] mb-4">
              Contact &amp; Community
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={PMX_CONFIG.links.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPmxEvent('consultation_click', { section: 'footer' })}
                className="inline-flex items-center justify-center gap-2 bg-[#188ab2] hover:bg-[#0f6f8f] text-white border-2 border-[#141413] px-4 py-2.5 min-h-[44px] rounded-full font-black text-xs shadow-[2px_2px_0px_0px_#141413] transition-all"
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Book a 1:1 consultation</span>
              </a>
              <a
                href={PMX_CONFIG.links.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPmxEvent('whatsapp_click', { section: 'footer' })}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FEF08A] text-[#141413] border-2 border-[#141413] px-4 py-2.5 min-h-[44px] rounded-full font-black text-xs shadow-[2px_2px_0px_0px_#141413] transition-all"
              >
                <span>Ask on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={PMX_CONFIG.links.whatsappCommunityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-extrabold text-[#188ab2] hover:underline pt-1"
              >
                <span>Join StepSmart WhatsApp Community</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={PMX_CONFIG.links.emailHref}
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-[#188ab2] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#188ab2]" aria-hidden="true" />
                <span>{PMX_CONFIG.links.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t-2 border-[#141413]/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-bold text-slate-600">
          <div>© 2026 StepSmart. All rights reserved.</div>
          <div>{PMX_CONFIG.outcomesDisclaimer}</div>
        </div>
      </div>
    </footer>
  );
}
