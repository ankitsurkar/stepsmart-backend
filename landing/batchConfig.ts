import { PMX_CONFIG, getCohortBadgeLabel } from './pmxConfig';

export interface BatchConfig {
  enabled: boolean;
  batchNumber: string;
  batchName: string;
  programTrack: string;
  startDate: string;
  duration: string;
  originalPrice?: string;
  discountedPrice?: string;
  seatsTotal: number;
  seatsFilled: number;
  urgencyTag: string;
  badgeText: string;
  earlyBirdNote: string;
  ctaText: string;
  ctaTarget: string;
  bannerMode: 'auto' | 'batch_first' | 'event_first';
}

export const LOCAL_STORAGE_BATCH_KEY = 'pmx_custom_batch_config';

export const DEFAULT_BATCH_CONFIG: BatchConfig = {
  enabled: false,
  batchNumber: PMX_CONFIG.cohort.cohortMonth.toUpperCase(),
  batchName: PMX_CONFIG.cohort.programmeName.toUpperCase(),
  programTrack: 'Working Professionals & Career Switchers',
  startDate: PMX_CONFIG.cohort.confirmedSchedule || PMX_CONFIG.cohort.cohortMonth,
  duration: PMX_CONFIG.cohort.duration,
  originalPrice: PMX_CONFIG.fees.startingPriceFormatted,
  discountedPrice: PMX_CONFIG.fees.startingPriceFormatted,
  seatsTotal: PMX_CONFIG.cohort.capacity,
  seatsFilled: 0,
  urgencyTag: `${PMX_CONFIG.cohort.capacityLabel} · ${PMX_CONFIG.cohort.scheduleSummary}`,
  badgeText: getCohortBadgeLabel(),
  earlyBirdNote: PMX_CONFIG.refund.shortLine,
  ctaText: 'Book a 1:1 consultation ➜',
  ctaTarget: PMX_CONFIG.links.calendarUrl,
  bannerMode: 'auto',
};

export const getStoredBatchConfig = (): BatchConfig => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_BATCH_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_BATCH_CONFIG, ...parsed, enabled: false };
    }
  } catch (e) {
    console.error('Failed to read stored batch config', e);
  }
  return DEFAULT_BATCH_CONFIG;
};

export const saveStoredBatchConfig = (config: BatchConfig): void => {
  try {
    localStorage.setItem(LOCAL_STORAGE_BATCH_KEY, JSON.stringify(config));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('pmx_batch_updated'));
    }
  } catch (e) {
    console.error('Failed to save stored batch config', e);
  }
};
