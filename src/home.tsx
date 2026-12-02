import React from 'react';
import { Arrow, Button, Picture, Faq, Icon } from './components';
import { generalFaq } from './information';
import { profile } from './profile';
import { articles } from './journal';
const startingPoints = [
  ['My name or birth date', '/services/numerology'],
  ['My home or workspace', '/services/vastu'],
  ['A question I’m reflecting on', '/services/tarot-reading'],
] as const;

export function HomeHero() {
  return (
    <section className="consultation-hero" aria-labelledby="consultation-title">
      <div className="wrap">
        <div className="consultation-intro">
          <h1 id="consultation-title">Numerology &amp; Vastu consultations</h1>
          <p>Explore your name, birth date or space through numerology, Vastu Shastra and tarot.</p>
        </div>
        <div className="consultation-panel">
          <div className="consultation-choices">
            <h2>What brings you here?</h2>
            <ul>
              {startingPoints.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>
                    {label} <Arrow diagonal />
                  </a>
                </li>
              ))}
            </ul>
            <div className="actions" data-primary-enquiry="">
              <Button href="/appointment">Request a consultation</Button>
            </div>
            <a className="consultation-location" href="/contact">
              <Icon kind="pin" /> Thane West, Maharashtra
            </a>
          </div>
          <figure className="consultation-figure">
            <div className="consultation-medallion">
              <div className="consultation-image">
                <Picture
                  name="still-life"
                  priority
                  sizes="(max-width: 720px) 65vw, (max-width: 1150px) 28vw, 314px"
                />
              </div>
            </div>
            <figcaption>Illustrated study of quartz and Rudraksha</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
const groups = [
  {
    name: 'Numerology',
    image: 'numbers',
    href: '/services/numerology',
    copy: 'Start with a full reading, or compare your name, birth date and mobile number across focused sessions.',
  },
  {
    name: 'Vastu for homes & workspaces',
    image: 'space',
    href: '/services/vastu',
    copy: 'Bring a floor plan or ask how Vastu Shastra looks at a flat, room or workspace.',
  },
  {
    name: 'Tarot & personal readings',
    image: 'cards',
    href: '/services#practices',
    copy: 'Explore tarot card readings, Reiki, face reading, Lal Kitab and other traditional practices.',
  },
] as const;
export function Home() {
  return (
    <>
      <HomeHero />
      <section id="offerings" className="section wrap first-section">
        <div className="section-head">
          <h2>Find a consultation</h2>
          <Button secondary href="/services">
            All consultations
          </Button>
        </div>
        <div className="service-tiles">
          {groups.map((g) => (
            <a className="service-tile feature-tile" data-reveal="" key={g.name} href={g.href}>
              <div className="tile-img">
                <Picture name={g.image} sizes="(max-width: 650px) 94vw, 30vw" />
              </div>
              <div className="tile-caption">
                <h3>{g.name}</h3>
                <Arrow diagonal />
              </div>
              <p>{g.copy}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="decision-band">
        <div className="wrap decision-content">
          <div data-reveal="">
            <h2>Which consultation fits my question?</h2>
            <p>Use your starting point to choose a reading or prepare for a session.</p>
          </div>
          <div className="decision-links">
            <a data-reveal="" href="/services/vastu">
              <span>
                I’m planning the layout of a flat <strong>Vastu consultation</strong>
              </span>
              <Arrow diagonal />
            </a>
            <a data-reveal="" href="/services/name-numerology">
              <span>
                I’m comparing two name spellings <strong>Name numerology</strong>
              </span>
              <Arrow diagonal />
            </a>
            <a data-reveal="" href="/services/numero-vastu">
              <span>
                I have a layout and a house-number question <strong>Numero Vastu</strong>
              </span>
              <Arrow diagonal />
            </a>
            <a data-reveal="" href="/services/tarot-reading">
              <span>
                I want to reflect on a decision <strong>Tarot card reading</strong>
              </span>
              <Arrow diagonal />
            </a>
          </div>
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
