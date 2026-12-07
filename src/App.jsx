
import React, { useState } from 'react';
import content from './content.json';

function scrollToSection(event, sectionId, closeMenu) {
  event.preventDefault();

  const section = document.getElementById(sectionId);

  if (section) {
    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  if (closeMenu) closeMenu();
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header" id="home">
      <div className="header-inner container">

        <a
          className="brand"
          href="#home"
          onClick={(e) => scrollToSection(e, 'home', closeMenu)}
          aria-label={`${content.brand} home`}
        >
          <img src="/assets/logo.svg" alt="" className="brand-logo" />
          <span>{content.brand}</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, 'home', closeMenu)}
          >
            Home
          </a>

          <a
            href="#features"
            onClick={(e) => scrollToSection(e, 'features', closeMenu)}
          >
            Features
          </a>

          <a
            href="#about"
            onClick={(e) => scrollToSection(e, 'about', closeMenu)}
          >
            About
          </a>
        </nav>

      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-heading">

      <div className="hero-copy">
        <p className="eyebrow">{content.eyebrow}</p>

        <h1 id="hero-heading">{content.headline}</h1>

        <p className="hero-description">
          {content.description}
        </p>

        <div className="hero-actions">
          <a
            className="button button-primary"
            href="#features"
            onClick={(e) => scrollToSection(e, 'features')}
          >
            {content.cta}
          </a>

          <a
            className="text-link"
            href="#about"
            onClick={(e) => scrollToSection(e, 'about')}
          >
            {content.secondary}
          </a>
        </div>
      </div>

      <div className="hero-art">
        <img
          src="/assets/workspace.svg"
          alt="Illustration of a team workspace dashboard"
          width="560"
          height="360"
        />
      </div>

    </section>
  );
}

function Features() {
  return (
    <section
      className="features container"
      id="features"
      aria-labelledby="features-heading"
    >
      <h2 id="features-heading">{content.featureHeading}</h2>

      <div className="feature-grid">
        {content.features.map((feature) => (
          <article className="feature-card" key={feature.number}>
            <p className="feature-number">{feature.number}</p>
            <h3>{feature.title}</h3>
            <p className="feature-description">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div className="container footer-inner">
        <p>{content.footer}</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Features />
      </main>

      <Footer />
    </>
  );
}
