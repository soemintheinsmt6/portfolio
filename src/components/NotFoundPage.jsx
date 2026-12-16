import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from './ui/Container';
import Reveal from './ui/Reveal';
import Button from './ui/Button';
import ThemeSwitcher from './ThemeSwitcher';

/**
 * Any path the app doesn't know — a typo, or an old link from the previous
 * site. Vercel serves the app for every path with a 200, so this page also
 * tells crawlers not to index it, and restores the title and robots tag when
 * the visitor moves on.
 */
export default function NotFoundPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Page not found — Soe Min Thein';

    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);

    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  const goHome = (event) => {
    event.preventDefault();
    navigate('/');
  };

  return (
    <div className="min-h-screen">
      <header className="border-b border-hairline">
        <Container className="flex h-[72px] items-center justify-between gap-lg">
          <a
            href="/"
            onClick={goHome}
            className="group font-mono text-mono-label font-medium uppercase text-ink-2 transition-colors duration-200 hover:text-ink"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover:-translate-x-1"
            >
              ←
            </span>{' '}
            Home
          </a>
          <ThemeSwitcher />
        </Container>
      </header>

      <main>
        <Container className="pb-4xl pt-4xl md:pb-5xl md:pt-6xl">
          <Reveal className="flex flex-col gap-lg">
            <hr className="m-0 h-px border-0 bg-ink" />
            <span className="font-mono text-mono-label font-medium uppercase text-accent-text">
              404 — Not found
            </span>
            <h1 className="max-w-[15ch] font-display text-display-m md:text-[64px] md:leading-[64px] lg:text-display-xl">
              This page <span className="italic text-accent-text">doesn’t exist.</span>
            </h1>
            <p className="max-w-lead text-body-m text-ink-2 md:text-body-l">
              The link may be mistyped, or it points to a page from an older version of this
              site. The work is all on the homepage.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-2xl">
            <Button href="/" onClick={goHome}>
              Back to the homepage
            </Button>
          </Reveal>
        </Container>
      </main>
    </div>
  );
}
