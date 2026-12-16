import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Section from './ui/Section';
import SectionHeader from './ui/SectionHeader';
import Reveal from './ui/Reveal';
import Lightbox from './ui/Lightbox';
import { TagRow } from './ui/Tag';
import { rowDelay } from '../core/motion';
import { projects } from '../data';

const STORES = [
  { key: 'appStore', label: 'App Store' },
  { key: 'playStore', label: 'Google Play' },
  { key: 'apkPure', label: 'APKPure' },
  { key: 'testFlight', label: 'TestFlight' },
];

/** The first few rows are the flagship work and are set as spreads. */
const FEATURED_COUNT = 3;

// Actions read as mono labels, in the same voice as the platform and year.
const ACTION =
  'font-mono text-mono-label font-medium uppercase text-ink-2 transition-colors duration-200 hover:text-accent-text';

const FRAME =
  'group/cover relative block w-full overflow-hidden rounded-md border border-hairline bg-raised text-left';

/**
 * Stands in for a cover that hasn't been designed yet: the same 2:1 frame a
 * cover fills, set as a typographic plate — title in the display face, platform
 * and year in mono, the row's numeral ghosted behind — so a row without art
 * still reads as finished rather than broken.
 */
function CoverPlaceholder({ project, index, featured }) {
  return (
    <div className="relative flex aspect-[2/1] w-full flex-col justify-end overflow-hidden p-lg md:p-xl">
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-[0.18em] right-md font-display leading-none text-hairline md:right-lg ${
          featured ? 'text-[200px] md:text-[320px]' : 'text-[160px] md:text-[200px]'
        }`}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="relative flex items-center gap-sm font-mono text-mono-label font-medium uppercase text-ink-3">
        <span className="h-px w-lg bg-accent" aria-hidden="true" />
        {project.platform} · {project.year}
      </span>
      <span
        className={`relative mt-sm font-display text-ink-2 ${
          featured ? 'text-display-m md:text-display-l' : 'text-heading-xl'
        }`}
      >
        {project.title}
      </span>
    </div>
  );
}

/**
 * The cover, or its placeholder. A real cover keeps its own proportions so its
 * artwork is never cropped. Either one opens the lightbox when there is
 * something to show.
 */
function Cover({ project, index, featured, onOpen }) {
  const { cover, screens = [] } = project;

  const art = cover ? (
    <img
      src={cover.src}
      // The browser picks the 1200px copy wherever it's enough — phones, and
      // the 440px compact column — and the full file only for wide spreads.
      srcSet={cover.small ? `${cover.small} 1200w, ${cover.src} ${cover.width}w` : undefined}
      sizes={
        featured
          ? '(min-width: 768px) min(1100px, 85vw), 100vw'
          : '(min-width: 1280px) 440px, (min-width: 768px) 85vw, 100vw'
      }
      alt=""
      width={cover.width}
      height={cover.height}
      loading="lazy"
      decoding="async"
      className="h-auto w-full transition-transform duration-700 group-hover/cover:scale-[1.015] motion-reduce:group-hover/cover:scale-100"
    />
  ) : (
    <CoverPlaceholder project={project} index={index} featured={featured} />
  );

  if (!cover && screens.length === 0) {
    return <div className={FRAME}>{art}</div>;
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(0)}
      aria-haspopup="dialog"
      aria-label={cover ? `Open ${project.title} cover` : `Open ${project.title} screens`}
      className={`${FRAME} transition-colors duration-300 hover:border-strong`}
    >
      {art}
    </button>
  );
}

/**
 * Figma: Project Row — numbered editorial list item.
 *
 * Every row leads with a cover. The flagship rows are spreads: serif title,
 * the cover full width beneath the copy. The rest are compact: on a wide
 * screen the cover sits beside the copy, so the list keeps a rhythm instead of
 * stacking eight banners; narrower, it drops beneath like a spread's.
 */
function ProjectRow({ project, index }) {
  const [viewIndex, setViewIndex] = useState(null);
  const screens = project.screens || [];
  const { cover } = project;
  // The cover leads the lightbox set; its screens page on after it.
  const gallery = cover ? [cover.src, ...screens] : screens;
  const firstScreen = cover ? 1 : 0;
  const stores = STORES.filter((store) => project[store.key]);
  const featured = index < FEATURED_COUNT;

  // Rendered in two places — under the title, and in the right-hand column on
  // tablet widths. Exactly one is ever visible.
  const meta = (
    <>
      <span className="font-mono text-mono-label font-medium">{project.platform}</span>
      <span className="font-mono text-mono-meta text-ink-3">{project.year}</span>
    </>
  );

  return (
    <Reveal delay={rowDelay(index)}>
      <article
        className={`group grid grid-cols-[44px_1fr] items-start gap-x-md gap-y-lg border-t border-hairline md:grid-cols-[96px_1fr_220px] md:gap-x-2xl md:gap-y-xl ${
          featured
            ? 'py-2xl md:py-4xl'
            : 'py-xl md:py-2xl xl:grid-cols-[96px_1fr_440px]'
        }`}
      >
        {/* A serif numeral, set large — the row's chapter mark. It steps aside
            and takes the accent as the pointer arrives.
            On a phone a spread's title (48px) outgrows its numeral (40px), so
            top-aligned the title sat 8px low; there the two share a baseline
            instead. From `md` the numeral is the larger and top alignment reads
            right, as it does for the compact rows. */}
        <span
          aria-hidden="true"
          className={`font-display leading-none text-ink-3 transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-accent-text motion-reduce:group-hover:translate-x-0 ${
            featured ? 'text-[40px] max-md:self-baseline md:text-[80px]' : 'text-[32px] md:text-[56px]'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        <div className={`flex flex-col gap-md ${featured ? 'max-md:self-baseline' : ''}`}>
          <div className="flex flex-col gap-xs">
            <h3
              className={
                featured
                  ? 'font-display text-heading-xl md:text-display-l'
                  : 'text-heading-m font-semibold md:text-heading-l'
              }
            >
              {project.title}
            </h3>
            {/* Under the title on mobile; on a wide screen a compact row gives
                its right-hand column to the cover, so the meta comes back here. */}
            <div
              className={`flex flex-row items-baseline gap-sm md:hidden ${featured ? '' : 'xl:flex'}`}
            >
              {meta}
            </div>
          </div>

          <p
            className={`max-w-measure text-ink-2 ${featured ? 'text-body-m md:text-body-l' : 'text-body-m'}`}
          >
            {project.description}
          </p>

          <TagRow items={project.tech} mobileLimit={3} />

          {screens.length > 0 || stores.length > 0 ? (
            <div className="flex flex-wrap items-center gap-x-lg gap-y-sm pt-2xs">
              {screens.length > 0 ? (
                <button
                  type="button"
                  // Straight to the first screen — past the cover, when there is one.
                  onClick={() => setViewIndex(firstScreen)}
                  aria-haspopup="dialog"
                  className={`group/screens flex items-center gap-xs ${ACTION} hover:text-ink`}
                >
                  {/* The rule draws itself out towards the label on hover. */}
                  <span
                    className="h-px w-lg bg-accent transition-[width] duration-300 group-hover/screens:w-xl"
                    aria-hidden="true"
                  />
                  View {screens.length} screen{screens.length === 1 ? '' : 's'}
                </button>
              ) : null}

              {stores.map((store) => (
                <a
                  key={store.key}
                  href={project[store.key]}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={`group/store ${ACTION}`}
                >
                  {store.label}{' '}
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover/store:-translate-y-px group-hover/store:translate-x-px"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <div
          className={`col-start-3 hidden flex-col items-end gap-xs text-right md:flex ${
            featured ? '' : 'xl:hidden'
          }`}
        >
          {meta}
        </div>

        {featured ? (
          // A spread's cover sits a screen below the top of its row, so the
          // row's own reveal has long finished by the time it's reached. It
          // carries its own, and rises as it comes into view.
          <Reveal className="col-span-full md:col-span-2 md:col-start-2">
            <Cover project={project} index={index} featured onOpen={setViewIndex} />
          </Reveal>
        ) : (
          <div className="col-span-full md:col-span-2 md:col-start-2 xl:col-span-1 xl:col-start-3 xl:row-start-1">
            <Cover project={project} index={index} featured={false} onOpen={setViewIndex} />
          </div>
        )}
      </article>

      {/* Present so the viewer can fade back out to the row it came from,
          rather than being cut on close. */}
      <AnimatePresence>
        {viewIndex !== null ? (
          <Lightbox
            images={gallery}
            title={project.title}
            index={viewIndex}
            onIndexChange={setViewIndex}
            onClose={() => setViewIndex(null)}
          />
        ) : null}
      </AnimatePresence>
    </Reveal>
  );
}

export default function Projects() {
  // Count only what's publicly released; anything still in testing is called out.
  const shipped = projects.filter((p) => p.released !== false).length;
  const building = projects.length - shipped;

  return (
    <Section id="work">
      <SectionHeader
        index="01"
        eyebrow="Work"
        title="What I've shipped"
        meta={building ? `${shipped} shipped · ${building} in testing` : `${shipped} shipped`}
      />
      <div className="border-b border-hairline">
        {projects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
}
