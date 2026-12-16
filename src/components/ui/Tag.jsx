import React from 'react';

const TONES = {
  neutral: 'bg-quiet text-ink-2',
  accent: 'border border-accent text-accent-text',
};

/** Figma: Tag — Tone=Neutral|Accent. Mono chip for tech, platform and category metadata. */
export default function Tag({ tone = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center rounded-sm px-sm py-xs font-mono text-mono-label font-medium ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Wrapping row of tags. With `mobileLimit`, a phone shows only that many — the
 * lists are ordered by importance — and a "+N" chip for the rest, so a row's
 * tags don't wrap to five lines before its cover. From `md` up, all show.
 */
export function TagRow({ items = [], tone = 'neutral', mobileLimit, className = '' }) {
  if (!items.length) return null;
  const hiddenOnMobile = mobileLimit ? Math.max(items.length - mobileLimit, 0) : 0;

  return (
    <div className={`flex flex-wrap gap-xs ${className}`}>
      {items.map((item, index) => (
        <Tag
          key={item}
          tone={tone}
          // `max-md:` rather than `md:not-sr-only`, which would also zero the
          // chip's padding from `md` up.
          className={hiddenOnMobile && index >= mobileLimit ? 'max-md:sr-only' : ''}
        >
          {item}
        </Tag>
      ))}
      {hiddenOnMobile ? (
        // Visual only: the tags past the limit are `sr-only` on a phone, not
        // removed, so a screen reader still hears every one.
        <span
          aria-hidden="true"
          className="inline-flex items-center px-xs py-xs font-mono text-mono-label font-medium text-ink-3 md:hidden"
        >
          +{hiddenOnMobile}
        </span>
      ) : null}
    </div>
  );
}
