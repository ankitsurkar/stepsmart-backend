// Centralized SEO helper for the StepSmart landing SPA.
// Because the site is a client-rendered Vite SPA where every route is served the
// same static index.html, we must update the document head per route on the client
// so each page has a unique <title>, meta description and self-referencing canonical.

import { ALL_GUIDES_SEO } from './guideSeoData';

export const SITE_ORIGIN = 'https://www.stepsmart.net';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/hero_image.webp`;

export const GA_MEASUREMENT_ID = 'G-K86RQ49D2M';

// Send a GA4 page_view for the current SPA route. Called on every route change.
// Guarded so it only fires in the browser on the production domain (not local dev).
export function trackPageView(path: string, title: string) {
  if (typeof window === 'undefined') return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== 'function') return;
  if (window.location.hostname !== 'www.stepsmart.net' && window.location.hostname !== 'stepsmart.net') {
    return;
  }
  gtag('event', 'page_view', {
    page_path: path.split(/[?#]/)[0],
    page_title: title,
    page_location: window.location.origin + window.location.pathname,
    page_referrer: document.referrer ? document.referrer.split(/[?#]/)[0] : '',
  });
}

export interface SeoData {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
}

const DEFAULT_DESCRIPTION =
  "Plan your move into Product Management with a personal assessment, live weekend studios, individual mentorship and interview practice. Explore PM-X fees and fit.";

// SEO metadata for the hardcoded APM/PM interview guides on /resources.
// Keyed by the guide id used in the ?id= query param (and /resources/:id path).
export const GUIDE_SEO: Record<string, { title: string; description: string }> = {
  'flipkart-apm-guide': {
    title: 'Flipkart APM Interview Guide 2026 — Rounds, PYQs & Prep | StepSmart',
    description:
      'Complete Flipkart APM interview guide: shortlisting criteria, product design & GTM rounds, previous year questions (PYQs) and prep tips. Typical CTC ₹20–28 LPA.',
  },
  'zomato-blinkit-apm-guide': {
    title: 'Zomato & Blinkit APM / Product Analyst Interview Guide 2026 | StepSmart',
    description:
      'Zomato and Blinkit APM & Product Analyst interview guide: RCA questions, marketplace dynamics, interview rounds and PYQs. Typical CTC ₹18–26 LPA.',
  },
  'uber-apm-guide': {
    title: 'Uber APM Interview Guide 2026 — System Design, PYQs & Prep | StepSmart',
    description:
      'Uber APM interview guide covering three-sided marketplace strategy, technical & system design rounds, previous year questions and preparation tips.',
  },
  'sprinklr-apm-guide': {
    title: 'Sprinklr APM / PA Interview Guide 2026 — Rounds & PYQs | StepSmart',
    description:
      'Sprinklr APM & Product Analyst interview guide: B2B SaaS product strategy, enterprise logic, interview rounds and previous year questions. Typical CTC ₹15–20 LPA.',
  },
  'groww-apm-guide': {
    title: 'Groww APM Interview Guide 2026 — Guesstimates, PYQs & Prep | StepSmart',
    description:
      'Groww APM interview guide: fintech product sense, guesstimates & analytics rounds, previous year questions and prep tips. Typical CTC ₹18–24 LPA.',
  },
  'meesho-apm-guide': {
    title: 'Meesho APM Interview Guide 2026 — Product Design, PYQs & Prep | StepSmart',
    description:
      'Meesho APM interview guide: tier-2/3 market dynamics, social commerce, product design & GTM rounds and previous year questions. Typical CTC ₹18–25 LPA.',
  },
  'razorpay-pm-guide': {
    title: 'Razorpay PM Interview Guide 2026 — API & System Design, PYQs | StepSmart',
    description:
      'Razorpay PM interview guide: B2B product thinking, API integrations, technical & system design rounds and previous year questions for fintech PM roles.',
  },
};

// Static per-route SEO for known top-level pages.
const STATIC_SEO: Record<string, Omit<SeoData, 'canonical'>> = {
  '/portfolios': {
    title: 'Student Portfolios — Jiya & Aaditya PM Case Studies & PRDs | StepSmart',
    description:
      'Explore live product management portfolios, teardowns, PRDs, and real-world case studies built by StepSmart PM-X graduates Jiya Maikhuri and Aaditya Partap Singh.',
    ogType: 'website',
  },
  '/student-portfolios': {
    title: 'Student Portfolios — Jiya & Aaditya PM Case Studies & PRDs | StepSmart',
    description:
      'Explore live product management portfolios, teardowns, PRDs, and real-world case studies built by StepSmart PM-X graduates Jiya Maikhuri and Aaditya Partap Singh.',
    ogType: 'website',
  },
  '/': {
    title: 'PM-X Accelerator | Personalised Product Management Mentorship | StepSmart',
    description: DEFAULT_DESCRIPTION,
    ogType: 'website',
  },
  '/professionals': {
    title: 'PM-X Accelerator | Personalised Product Management Mentorship | StepSmart',
    description: DEFAULT_DESCRIPTION,
    ogType: 'website',
  },
  '/students': {
    title: 'PM-X First Step — Product Management Pathway for Students | StepSmart',
    description:
      'Explore PM-X First Step for students and compare the optional Foundations learning pathway in PM-X Accelerator. Book a 1:1 consultation to check fit.',
    ogType: 'website',
  },
  '/events': {
    title: 'Live PM Masterclasses & Workshops for Aspiring Product Managers | StepSmart',
    description:
      'Join free live Product Management masterclasses and workshops led by industry PMs. Learn interview strategies, product sense and how to break into PM roles.',
    ogType: 'website',
  },
  '/about': {
    title: 'About Us & Philosophy — Learn Through Play & Real-World Practice | StepSmart',
    description:
      'StepSmart is an experience designed to help you grow in what you love — combining the engagement of play, real-world challenges, and human guidance.',
    ogType: 'website',
  },
  '/blog': {
    title: 'Product Management Blog — Guides & Frameworks for Aspiring PMs | StepSmart',
    description:
      'Actionable Product Management guides, case study deep-dives and interview frameworks to build your PM career without an MBA. Learn from working PMs.',
    ogType: 'website',
  },
  '/resources': {
    title: 'Product Manager Company Guides — 280+ PM Interview Teardowns | StepSmart',
    description:
      'Comprehensive Product Manager (PM) interview guides for 280+ tech companies: interview loops, product cases, team structures, salary benchmarks, and preparation strategies.',
    ogType: 'website',
  },
  '/jobs': {
    title: 'PM Job Listings — Weekly Curated Product Manager & AI PM Roles | StepSmart',
    description:
      'Weekly curated Product Management, APM, Senior PM & AI PM job openings across top companies, updated every week.',
    ogType: 'website',
  },
  '/case-studies': {
    title: 'Solved PM Case Studies — Product RCA & Strategy Walkthroughs | StepSmart',
    description:
      'End-to-end solved Product Management case studies with interviewer-candidate dialogues, metric trees, experiments, and reusable frameworks.',
    ogType: 'website',
  },
  '/solved-case-studies': {
    title: 'Solved PM Case Studies — Product RCA & Strategy Walkthroughs | StepSmart',
    description:
      'End-to-end solved Product Management case studies with interviewer-candidate dialogues, metric trees, experiments, and reusable frameworks.',
    ogType: 'website',
  },
  '/gym': {
    title: 'PM Gym — Daily Product Management Interview Practice & Challenge | StepSmart',
    description:
      'Practice real-world Product Management questions daily. Build your streak, master product frameworks, and sharpen your product sense with StepSmart PM Gym.',
    ogType: 'website',
  },
  '/pm-gym': {
    title: 'PM Gym — Daily Product Management Interview Practice & Challenge | StepSmart',
    description:
      'Practice real-world Product Management questions daily. Build your streak, master product frameworks, and sharpen your product sense with StepSmart PM Gym.',
    ogType: 'website',
  },
};

function toTitleCase(slug: string): string {
  return slug
    .split('-')
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ');
}

// Resolve SEO data for the current location (pathname + search).
export function getSeoForLocation(pathname: string, search: string): SeoData {
  const params = new URLSearchParams(search);

  if (pathname === '/case-simulator' && (params.get('tab') || params.get('case')) === 'stones-and-ladders') {
    return {
      title: 'Stones & Ladders | StepSmart Case Simulator',
      description: 'Explore 20 questions across five layers of your PM transition. Map potential obstacles and practical next steps with Stones & Ladders.',
      canonical: `${SITE_ORIGIN}/case-simulator?tab=stones-and-ladders`,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'website',
    };
  }

  // Resource guide detail — supports both /resources?id=<id> and /resources/<id>.
  if (pathname === '/resources' || pathname.startsWith('/resources/')) {
    const idFromPath = pathname.startsWith('/resources/')
      ? decodeURIComponent(pathname.replace('/resources/', '').replace(/\/$/, ''))
      : '';
    const guideId = params.get('id') || idFromPath;
    const guideMeta = (guideId && ALL_GUIDES_SEO[guideId]) || (guideId && GUIDE_SEO[guideId]);

    if (guideId && guideMeta) {
      return {
        title: guideMeta.title,
        description: guideMeta.description,
        canonical: `${SITE_ORIGIN}/resources/${guideId}`,
        ogImage: DEFAULT_OG_IMAGE,
        ogType: 'article',
      };
    }

    // Question Bank tab SEO
    if (params.get('tab') === 'questions') {
      return {
        title: 'Product Manager Question Bank — 2,200+ Real PM Interview Questions | StepSmart',
        description:
          'Browse and practice 2,200+ real Product Management interview questions asked at Flipkart, Zomato, Google, Uber, Notion & leading tech companies. Filter by metrics, strategy, design & RCA.',
        canonical: `${SITE_ORIGIN}/resources?tab=questions`,
        ogImage: DEFAULT_OG_IMAGE,
        ogType: 'website',
      };
    }

    // Solved Case Studies tab & detail SEO
    if (params.get('tab') === 'case-studies' || guideId === 'bluestone-product-rca') {
      const caseId = params.get('case') || (guideId === 'bluestone-product-rca' ? guideId : '');
      if (caseId === 'bluestone-product-rca') {
        return {
          title: 'BlueStone: Product RCA — Solved PM Case Study | StepSmart',
          description:
            'BlueStone revenue grew 5% while gross profit fell 15%. Walk through all 11 PM interview stages: metric tree, funnel analysis, product mix, experiments, and 5-minute leadership pitch.',
          canonical: `${SITE_ORIGIN}/resources?tab=case-studies&case=bluestone-product-rca`,
          ogImage: DEFAULT_OG_IMAGE,
          ogType: 'article',
        };
      }
      return {
        title: 'Solved PM Case Studies — Product RCA & Strategy Walkthroughs | StepSmart',
        description:
          'End-to-end solved Product Management case studies with interviewer-candidate dialogues, metric trees, experiments, and reusable frameworks.',
        canonical: `${SITE_ORIGIN}/resources?tab=case-studies`,
        ogImage: DEFAULT_OG_IMAGE,
        ogType: 'website',
      };
    }

    // Weekly PM Job Listings tab SEO
    if (params.get('tab') === 'jobs') {
      return {
        title: 'PM Job Listings — Weekly Curated Product Manager & AI PM Roles | StepSmart',
        description:
          'Weekly curated Product Management, APM, Senior PM & AI PM job openings across top companies, updated every week.',
        canonical: `${SITE_ORIGIN}/resources?tab=jobs`,
        ogImage: DEFAULT_OG_IMAGE,
        ogType: 'website',
      };
    }

    // Resources guides index
    const base = STATIC_SEO['/resources'];
    return { ...base, canonical: `${SITE_ORIGIN}/resources`, ogImage: DEFAULT_OG_IMAGE };
  }

  // Blog detail — title/description are refined by BlogPage once the post loads.
  if (pathname.startsWith('/blog/')) {
    const slug = decodeURIComponent(pathname.replace('/blog/', '').replace(/\/$/, ''));
    return {
      title: `${toTitleCase(slug)} | StepSmart PM Blog`,
      description: DEFAULT_DESCRIPTION,
      canonical: `${SITE_ORIGIN}/blog/${slug}`,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'article',
    };
  }

  const normalized = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const staticSeo = STATIC_SEO[normalized];
  if (staticSeo) {
    return {
      ...staticSeo,
      canonical: `${SITE_ORIGIN}${normalized === '/' ? '/' : normalized}`,
      ogImage: DEFAULT_OG_IMAGE,
    };
  }

  // App / gated routes (auth, dashboard, admin) and unknown paths: keep out of the index.
  return {
    title: 'StepSmart — Product Management Career Accelerator',
    description: DEFAULT_DESCRIPTION,
    canonical: `${SITE_ORIGIN}/`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: /^\/(auth|dashboard|admin)/.test(normalized),
  };
}

function setMetaByName(name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setMetaByProperty(property: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

// Apply SEO data to the document head. Safe to call repeatedly (last write wins).
export function applySeo(data: SeoData) {
  if (typeof document === 'undefined') return;

  document.title = data.title;
  setMetaByName('description', data.description);
  setMetaByName('robots', data.noindex ? 'noindex, nofollow' : 'index, follow');

  // Canonical
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', data.canonical);

  // Open Graph
  setMetaByProperty('og:title', data.title);
  setMetaByProperty('og:description', data.description);
  setMetaByProperty('og:url', data.canonical);
  setMetaByProperty('og:type', data.ogType || 'website');
  if (data.ogImage) setMetaByProperty('og:image', data.ogImage);

  // Twitter
  setMetaByName('twitter:title', data.title);
  setMetaByName('twitter:description', data.description);
  setMetaByName('twitter:url', data.canonical);
  if (data.ogImage) setMetaByName('twitter:image', data.ogImage);
}
