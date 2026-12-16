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

/**
 * The screens, shown in the row rather than behind a button. Each one opens the
 * lightbox at itself. Phone screens and desktop screens share a height, so a
 * landscape set simply runs wider — the strip scrolls sideways when it has to,
 * and on mobile it bleeds to the screen edge so the overflow reads as intended.
 */
function ScreenStrip({ screens, title, featured, onOpen }) {
  const height = featured ? 'h-[280px] md:h-[380px]' : 'h-[200px] md:h-[240px]';

  return (
    <div className="-mx-margin overflow-x-auto px-margin [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
      <div className="flex w-max snap-x snap-mandatory gap-sm pb-2xs pt-xs md:gap-md">
        {screens.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => onOpen(i)}
            aria-haspopup="dialog"
            aria-label={`Open ${title} screen ${i + 1} of ${screens.length}`}
            className="group/shot relative shrink-0 snap-start overflow-hidden rounded-md border border-hairline bg-raised transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-strong motion-reduce:hover:translate-y-0"
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              className={`${height} w-auto max-w-none object-cover transition-transform duration-500 group-hover/shot:scale-[1.02] motion-reduce:group-hover/shot:scale-100`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Figma: Project Row — numbered editorial list item.
 * A list beats a card grid here: it lets the flagship read as the flagship and
 * gives each description room to say something. The flagship rows are set as
 * spreads — serif title, taller screens — and every row carries its screens.
 */
function ProjectRow({ project, index }) {
  const [screenIndex, setScreenIndex] = useState(null);
  const screens = project.screens || [];
  const stores = STORES.filter((store) => project[store.key]);
  const featured = index < FEATURED_COUNT;

  // Rendered in two places — inline under the title on mobile, in the right-hand
  // column on desktop. Exactly one is ever visible.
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
          featured ? 'py-2xl md:py-4xl' : 'py-xl md:py-2xl'
        }`}
      >
        {/* A serif numeral, set large — the row's chapter mark. It steps aside
            and takes the accent as the pointer arrives. */}
        <span
          aria-hidden="true"
          className={`font-display leading-none text-ink-3 transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-accent-text motion-reduce:group-hover:translate-x-0 ${
            featured ? 'text-[40px] md:text-[80px]' : 'text-[32px] md:text-[56px]'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        <div className="flex flex-col gap-md">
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
            {/* On mobile the meta belongs with the title; the third grid column
                that carries it on desktop sits below everything else here. */}
            <div className="flex flex-row items-baseline gap-sm md:hidden">{meta}</div>
          </div>

          <p
            className={`max-w-measure text-ink-2 ${featured ? 'text-body-m md:text-body-l' : 'text-body-m'}`}
          >
            {project.description}
          </p>

          <TagRow items={project.tech} />

          {stores.length > 0 ? (
            <div className="flex flex-wrap items-center gap-x-lg gap-y-sm pt-2xs">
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

        <div className="col-start-3 hidden flex-col items-end gap-xs text-right md:flex">{meta}</div>

        {screens.length > 0 ? (
          <div className="col-span-full md:col-span-2 md:col-start-2">
            <ScreenStrip
              screens={screens}
              title={project.title}
              featured={featured}
              onOpen={setScreenIndex}
            />
          </div>
        ) : null}
      </article>

      {/* Present so the viewer can fade back out to the row it came from,
          rather than being cut on close. */}
      <AnimatePresence>
        {screenIndex !== null ? (
          <Lightbox
            images={screens}
            title={project.title}
            index={screenIndex}
            onIndexChange={setScreenIndex}
            onClose={() => setScreenIndex(null)}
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
