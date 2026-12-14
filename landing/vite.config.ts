import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { PMX_CONFIG, PMX_FAQS, getCohortBadgeLabel } from './pmxConfig';

// Keep crawlable metadata and the no-JavaScript offer aligned with the UI.
function programmeHtml(html: string) {
  const config = PMX_CONFIG;
  const facts = `${config.cohort.duration} · ${config.cohort.scheduleSummary} · ${config.cohort.capacityLabel} · From ${config.fees.startingPriceFormatted}`;
  const fees = `${config.fees.accelerator.name} ${config.fees.accelerator.totalFormatted} · ${config.fees.foundations.name} ${config.fees.foundations.totalFormatted}`;
  const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'Course',
      name: config.cohort.programmeName,
      description: `Personalised Product Management mentorship. ${facts}. ${config.fees.sharedSupportSummary}`,
      provider: { '@type': 'Organization', name: 'StepSmart', url: 'https://www.stepsmart.net' },
      url: 'https://www.stepsmart.net/', inLanguage: 'en-IN',
      offers: [config.fees.accelerator, config.fees.foundations].map(plan => ({
        '@type': 'Offer', name: plan.name, price: plan.total, priceCurrency: 'INR',
      })),
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: PMX_FAQS.map(faq => ({
        '@type': 'Question', name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];
  return html.replace('<!-- PMX_SCHEMA -->', `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`)
    .replaceAll('__PMX_BADGE__', escape(getCohortBadgeLabel()))
    .replaceAll('__PMX_FACTS__', escape(facts))
    .replaceAll('__PMX_FEES__', escape(fees))
    .replaceAll('__PMX_REFUND__', escape(config.refund.statement))
    .replaceAll('__PMX_CALENDAR__', escape(config.links.calendarUrl));
}

export default defineConfig({
  plugins: [react(), { name: 'pmx-programme-html', transformIndexHtml: programmeHtml }],
  build: {
    rollupOptions: {
      input: {
        main: new URL('./index.html', import.meta.url).pathname,
        liveHost: new URL('./live/host.html', import.meta.url).pathname,
        livePhone: new URL('./live/phone.html', import.meta.url).pathname,
        liveReplay: new URL('./live/replay.html', import.meta.url).pathname,
        livePreview: new URL('./live/preview.html', import.meta.url).pathname,
      },
    },
  },
  server: {
    proxy: {
      '/learn': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        secure: false,
      }
    }
  }
});
