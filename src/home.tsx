import React from 'react';
import { Arrow, Button, Picture, Faq, Icon } from './components';
import { generalFaq } from './information';
import { profile } from './profile';
import { articles } from './journal';
export function HomeHero() {
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <h1>
          Numerology, Vastu &amp; <span className="hero-phrase">personal readings.</span>
        </h1>
        <p>
          A consultation for your questions, guidance for your space, and meaningful objects for everyday
          practice.
        </p>
        <div className="actions">
          <Button href="/appointment">Enquire about a consultation</Button>
          <Button href="/products" secondary>
            Explore crystals &amp; Rudraksha
          </Button>
        </div>
        <div className="hero-location">
          <Icon kind="pin" />
          <a href="/contact">Thane West, Maharashtra</a>
        </div>
      </div>
      <figure className="hero-art">
        <div className="hero-frame">
          <div className="hero-photo">
            <Picture
              name="still-life"
              priority
              sizes="(max-width: 760px) 90vw, (min-width: 1440px) 600px, 45vw"
            />
          </div>
        </div>
        <figcaption>
          Quartz &amp; Rudraksha <span>Illustrated still life</span>
        </figcaption>
      </figure>
    </section>
  );
}
const groups = [
  {
    name: 'Numerology',
    image: 'numbers',
    href: '/services#numerology',
    copy: 'Full, name, mobile and Vedic numerology readings.',
  },
  {
    name: 'Vastu for your space',
    image: 'space',
    href: '/services#vastu',
    copy: 'Consultations for your layout, orientation and house number.',
  },
  {
    name: 'Readings & practices',
    image: 'cards',
    href: '/services#practices',
    copy: 'Tarot, Reiki, face reading and other traditional practices.',
  },
] as const;
export function Home() {
  return (
    <>
      <HomeHero />
      <section id="offerings" className="section wrap first-section">
        <div className="section-head">
          <h2>Explore consultations</h2>
          <Button secondary href="/services">
            All consultations
          </Button>
        </div>
        <div className="service-tiles">
          {groups.map((g) => (
            <a className="service-tile" key={g.name} href={g.href}>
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
      <section className="objects-band">
        <div className="wrap band-content">
          <figure>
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
          <h2>From the journal</h2>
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
