/**
 * Privacy-safe analytics helper for PM-X Accelerator.
 *
 * - Reuses window.gtag (GA4) when on production hostname.
 * - Never sends names, emails, phone numbers, raw answers, CVs, or arbitrary query strings.
 * - Exposes testable hooks (`window.__PMX_ANALYTICS_EVENTS__` and `pmx_analytics_event` CustomEvent)
 *   for local verification and remaining provider integration.
 */

export type PmxAnalyticsEventName =
  | 'pmx_view'
  | 'picker_start'
  | 'picker_result'
  | 'picker_followup'
  | 'rahul_play'
  | 'rahul_complete'
  | 'roadmap_open'
  | 'sample_open'
  | 'fees_view'
  | 'consultation_click'
  | 'whatsapp_click'
  | 'brochure_click'
  | 'consultation_booked'
  | 'masterclass_banner_click';

export interface PmxAnalyticsPayload {
  section?: string;
  option?: 'accelerator' | 'foundations' | string;
  pathId?: string;
  followUpId?: string;
  sampleId?: string;
  campaign?: string;
}

export interface PmxRecordedEvent {
  event: PmxAnalyticsEventName;
  params: PmxAnalyticsPayload;
  timestamp: string;
}

const APPROVED_CAMPAIGN_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'] as const;
const MAX_CAMPAIGN_LEN = 64;

function sanitizeCampaignLabel(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    const params = new URLSearchParams(window.location.search);
    const parts: string[] = [];
    for (const key of APPROVED_CAMPAIGN_KEYS) {
      const val = params.get(key);
      if (val && /^[a-zA-Z0-9_.-]{1,64}$/.test(val)) {
        parts.push(`${key}=${val.slice(0, MAX_CAMPAIGN_LEN)}`);
      }
    }
    return parts.length > 0 ? parts.join('&') : undefined;
  } catch {
    return undefined;
  }
}

export function trackPmxEvent(event: PmxAnalyticsEventName, payload: PmxAnalyticsPayload = {}): void {
  if (typeof window === 'undefined') return;

  const campaign = payload.campaign ?? sanitizeCampaignLabel();
  const safeParams: PmxAnalyticsPayload = {};
  if (payload.section) safeParams.section = payload.section;
  if (payload.option) safeParams.option = payload.option;
  if (payload.pathId) safeParams.pathId = payload.pathId;
  if (payload.followUpId) safeParams.followUpId = payload.followUpId;
  if (payload.sampleId) safeParams.sampleId = payload.sampleId;
  if (campaign) safeParams.campaign = campaign;

  const record: PmxRecordedEvent = {
    event,
    params: safeParams,
    timestamp: new Date().toISOString(),
  };

  const win = window as unknown as {
    __PMX_ANALYTICS_EVENTS__?: PmxRecordedEvent[];
    gtag?: (...args: unknown[]) => void;
  };

  if (!Array.isArray(win.__PMX_ANALYTICS_EVENTS__)) {
    win.__PMX_ANALYTICS_EVENTS__ = [];
  }
  win.__PMX_ANALYTICS_EVENTS__.push(record);

  window.dispatchEvent(new CustomEvent('pmx_analytics_event', { detail: record }));

  if (
    typeof win.gtag === 'function' &&
    (window.location.hostname === 'www.stepsmart.net' || window.location.hostname === 'stepsmart.net')
  ) {
    win.gtag('event', event, safeParams);
  }
}
