'use client';

import Link from 'next/link';
import { useAuditPopup } from './AuditPopup';
import { trackEvent } from '@/lib/track';

// Mid-article call to action for blog posts. AI-search posts offer the AI
// visibility audit; everything else offers the free SEO checker.
export function InlineCTA({ variant }: { variant: 'ai' | 'seo' }) {
  const { open } = useAuditPopup();
  const ai = variant === 'ai';
  return (
    <aside
      className="my-12 rounded-[6px] border border-forest bg-forest px-7 py-8 md:px-9"
      aria-label={ai ? 'Free AI visibility audit' : 'Free SEO check'}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass">
        {ai ? 'Free AI visibility audit' : 'Free SEO check'}
      </p>
      <p className="mt-3 font-display font-semibold text-2xl leading-snug text-on-dark">
        {ai
          ? 'Does ChatGPT recommend your brand, or a competitor?'
          : 'How does your site score? Find out in about a minute.'}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">
        {ai
          ? 'We check the prompts your buyers ask, show which competitors AI names instead, and what to fix first.'
          : 'Run our free checker for an instant on-page and technical score with a prioritized fix list.'}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {ai ? (
          <button
            type="button"
            onClick={() => {
              trackEvent('inline_cta_click');
              open();
            }}
            className="rounded-[3px] bg-brass px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-brass-hover"
          >
            Get my free AI visibility audit
          </button>
        ) : (
          <Link
            href="/seo-checker"
            onClick={() => trackEvent('inline_cta_click')}
            className="rounded-[3px] bg-brass px-6 py-3 text-center text-sm font-medium text-ink transition-colors hover:bg-brass-hover"
          >
            Run the free SEO check
          </Link>
        )}
        {!ai && (
          <button
            type="button"
            onClick={() => {
              trackEvent('inline_cta_click');
              open();
            }}
            className="rounded-[3px] border border-line-dark px-6 py-3 text-sm font-medium text-on-dark transition-colors hover:border-brass hover:text-brass"
          >
            Book a free audit call
          </button>
        )}
      </div>
    </aside>
  );
}
