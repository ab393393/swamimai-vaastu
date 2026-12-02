import React from 'react';
import { Arrow, Button, Picture, Faq, Icon } from './components';
import { generalFaq } from './information';
import { profile } from './profile';
import { articles } from './journal';
export function HomeHero() {
  return (
    <section className="practice-hero" aria-labelledby="consultation-title">
      <div className="wrap practice-hero-layout">
        <div className="practice-hero-copy">
          <a className="practice-location" href="/contact">
            <Icon kind="pin" /> Thane West, Maharashtra
          </a>
          <h1 id="consultation-title">
            Numerology &amp; Vastu <em>consultations.</em>
          </h1>
          <p>
            Bring a question about your name, birth date, home or a decision you’re working through.
            We’ll help you find a consultation that fits.
          </p>
          <div className="actions" data-primary-enquiry="">
            <Button href="/appointment">Request a consultation</Button>
            <Button href="#offerings" secondary>
              Find my consultation
            </Button>
          </div>
        </div>
        <figure className="practice-hero-figure">
          <Picture
            name="practice"
            priority
            sizes="(max-width: 760px) 90vw, (min-width: 1460px) 705px, 50vw"
          />
          <figcaption>Editorial illustration</figcaption>
        </figure>
      </div>
    </section>
  );
}
const startingPoints = [
  {
    title: 'A name or a birth date',
    description:
      'Explore the numbers associated with a name or birth date, or compare spellings you’re considering.',
    links: [
      ['Full numerology', '/services/numerology'],
      ['Name numerology', '/services/name-numerology'],
    ],
  },
  {
    title: 'My home or workspace',
    description:
      'Bring a floor plan, a question about room layout, or the number of a flat you’re considering.',
    links: [
      ['Vastu consultation', '/services/vastu'],
      ['Numero Vastu', '/services/numero-vastu'],
    ],
  },
  {
    title: 'A decision I’m working through',
    description:
      'Bring an open question to a tarot reading, or explore the other traditional readings available.',
    links: [
      ['Tarot card reading', '/services/tarot-reading'],
      ['Other readings', '/services#practices'],
    ],
  },
] as const;

export function Home() {
  return (
    <>
      <HomeHero />
      <section id="offerings" className="section wrap first-section">
        <div className="section-head">
          <h2>What would you like to explore?</h2>
          <Button secondary href="/services">
            All consultations
          </Button>
        </div>
        <div className="practice-chooser">
          <div>
            {startingPoints.map(({ title, description, links }) => (
              <details className="practice-choice" key={title}>
                <summary>
                  {title}
                  <span className="plus" aria-hidden="true" />
                </summary>
                <p>{description}</p>
                <div className="actions">
                  {links.map(([label, href]) => (
                    <Button key={href} href={href} secondary>
                      {label}
                    </Button>
                  ))}
                </div>
              </details>
            ))}
          </div>
          <figure>
            <Picture name="numbers" sizes="(max-width: 760px) 90vw, 40vw" />
            <figcaption>Editorial illustration of a numerology journal</figcaption>
          </figure>
        </div>
      </section>
      <section className="practice-process">
        <div className="wrap">
          <h2>How a consultation works</h2>
          <ol>
            <li>
              <h3>Choose a topic</h3>
              <p>Start with the question you want to discuss.</p>
            </li>
            <li>
              <h3>Send a request</h3>
              <p>Tell us how to reach you and, if you prefer, when you can meet.</p>
            </li>
            <li>
              <h3>Confirm the details</h3>
              <p>We’ll reply with availability, the format and the fee for your consultation.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="objects-band">
        <div className="wrap band-content">
          <figure data-reveal="">
            <Picture name="beads" sizes="(max-width: 700px) 92vw, 43vw" />
            <figcaption>Rudraksha and quartz · Illustrated still life</figcaption>
          </figure>
          <div>
            <h2>
              Crystals <span className="product-phrase">&amp; Rudraksha</span>
            </h2>
            <p>
              Ask about a piece for your desk, a bead for your practice, or a gift. We’ll confirm the
              actual item, its size and its price with you.
            </p>
            <Button href="/products">Explore the collection</Button>
          </div>
        </div>
      </section>
      <section className="section wrap journal-home">
        <div className="section-head">
          <h2>Consultation guides</h2>
          <Button secondary href="/blog">
            All guides
          </Button>
        </div>
        <div className="journal-list">
          {articles.slice(0, 3).map((a) => (
            <a key={a.slug} href={'/blog/' + a.slug}>
              <span>{a.category}</span>
              <h3>{a.name}</h3>
              <Arrow diagonal />
            </a>
          ))}
        </div>
      </section>
      <section className="section wrap home-faq">
        <div>
          <h2>Before you enquire</h2>
          <p>Questions about choosing a service, requesting a date or asking about a piece.</p>
          <Button secondary href="/faq">
            More questions
          </Button>
        </div>
        <Faq entries={generalFaq.slice(0, 3)} />
      </section>
      <section className="visit">
        <div className="wrap visit-inner">
          <div>
            <h2>Visit the practice</h2>
            <p>
              {profile.locality}, {profile.region}
              <br />
              {profile.hours}. Confirm your appointment before visiting.
            </p>
          </div>
          <Button href="/contact">Contact Swamimai Vaastu</Button>
        </div>
      </section>
    </>
  );
}
