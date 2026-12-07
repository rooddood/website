import React from 'react';
import { Link } from 'react-router-dom';
import './Production.css';

const CAPABILITIES = [
  {
    id: 'writing-directing',
    title: 'Writing & Directing',
    summary:
      'Original comedic shorts and trailers from script to screen, including APOCASNIFF on @sniffyscloset.',
    tags: [
      'Screenwriting',
      'Creative Direction',
      'Storyboarding',
      'Film Photography',
      'Sound Design',
    ],
    reelLink: {
      to: '/reel?tab=Shorts',
      label: 'Watch Shorts on Reel',
    },
  },
  {
    id: 'editing-post',
    title: 'Editing & Post-Production',
    summary:
      'Reels, promos, and full sets for comedians including @woowoo_thecomedian and @domgrayer.',
    tags: [
      'Premiere Pro',
      'Mixed Media',
      'Home Video / Vintage Feel',
      'Custom Captions',
      'Color Grading',
      'Dialogue & Laugh Mix',
    ],
    reelLink: {
      to: '/reel?tab=Stand%20Up%20Sets',
      label: 'Watch Standup Clips',
    },
  },
  {
    id: 'filming-capture',
    title: 'Directing & Shooting Live Comedy',
    summary:
      "Directing, shooting, producing, and editing live shows and promos for Don't Tell Comedy DC.",
    tags: [
      '4K Handheld',
      'Camcorders',
      'Multiple Camera Formats',
      'Multi-Angle Capture',
      'Soundboard Taps',
      'Crowd Mics',
    ],
    reelLink: {
      to: "/reel?tab=Don't%20Tell%20Comedy",
      label: 'Watch Live Shows',
    },
  },
  {
    id: 'live-production',
    title: 'Live Production & Sound Board',
    summary:
      "Running shows, sound, and lighting for touring and local comedians at The DC Improv and Don't Tell Comedy.",
    tags: [
      'Sound Boards',
      'Lighting Boards',
      'Wireless Mics',
      'Sound Checks',
      'Show Running',
      'FOH Operations',
    ],
  },
];

const EMAIL_ADDRESS = 'kylerood16@gmail.com';
const VENMO_URL = 'https://venmo.com/Kyle-Rood-2';

const Production = () => {
  return (
    <main className="prod-page">
      <div className="prod-inner">
        {/* Header */}
        <header className="prod-header">
          <h1>Production Services</h1>
          <p className="prod-roles">
            Writer &middot; Director &middot; Editor &middot; Photographer &middot; Live Producer
          </p>
          <div className="prod-header-links">
            <Link to="/reel" className="prod-pill prod-pill--primary">
              Watch Video Reel
            </Link>
            <a
              href="https://www.youtube.com/@sniffyscloset"
              target="_blank"
              rel="noopener noreferrer"
              className="prod-pill"
            >
              YouTube @sniffyscloset
            </a>
            <a
              href="https://www.instagram.com/sniffyscloset"
              target="_blank"
              rel="noopener noreferrer"
              className="prod-pill"
            >
              Instagram @sniffyscloset
            </a>
          </div>
        </header>

        {/* 2x2 Capabilities Grid */}
        <section className="prod-grid-section" aria-label="Production capabilities">
          <div className="prod-grid">
            {CAPABILITIES.map((item) => (
              <article key={item.id} className="prod-card">
                <h2 className="prod-card-title">{item.title}</h2>
                <p className="prod-card-summary">{item.summary}</p>
                <ul className="prod-card-tags" aria-label={`${item.title} skills`}>
                  {item.tags.map((tag) => (
                    <li key={tag} className="prod-skill-tag">
                      {tag}
                    </li>
                  ))}
                </ul>
                {item.reelLink && (
                  <footer className="prod-card-footer">
                    <Link to={item.reelLink.to} className="prod-card-link">
                      {item.reelLink.label} &rarr;
                    </Link>
                  </footer>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Reach Out CTA Bar */}
        <section className="prod-contact-box" aria-labelledby="prod-contact-heading">
          <div className="prod-contact-copy">
            <h2 id="prod-contact-heading" className="prod-contact-title">
              Reach out about a project
            </h2>
            <p className="prod-contact-desc">
              Live shows, standup sets, social clips, promos, or original shorts. Send an email with what you're working on.
            </p>
          </div>

          <div className="prod-contact-actions">
            <a
              href={`mailto:${EMAIL_ADDRESS}?subject=Production%20Inquiry%20-%20Kyle%20Rood`}
              className="prod-cta-btn prod-cta-btn--email"
            >
              <svg
                className="prod-cta-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>{EMAIL_ADDRESS}</span>
            </a>

            <a
              href={VENMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="prod-cta-btn prod-cta-btn--venmo"
            >
              <img
                src={`${process.env.PUBLIC_URL}/images/venmo-logo.png`}
                alt=""
                aria-hidden="true"
                className="prod-venmo-icon"
              />
              <span>Venmo @Kyle-Rood-2</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Production;
