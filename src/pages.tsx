import React from 'react';
import { profile, type Photo } from './profile';
import { offerings, servicePath, findOffering, type Offering } from './offerings';
import { articles, type Article } from './journal';
import { generalFaq, policies } from './information';
import { Home } from './home';
import { Booking } from './booking';
import {
  Arrow,
  Button,
  ContactChannels,
  Crumbs,
  EndNote,
  Faq,
  Footer,
  Header,
  Icon,
  OfferingList,
  PageTop,
  Picture,
  requestPath,
} from './components';
export type Page = {
  path: string;
  title: string;
  desc: string;
  label: string;
  body: React.ReactNode;
  parents?: [string, string][];
  schema?: Record<string, unknown>;
  faq?: [string, string][];
  noindex?: boolean;
};
const bizId = profile.origin + '/#practice';
export const org = {
  '@type': ['Organization', 'LocalBusiness'],
  '@id': bizId,
  name: profile.name,
  url: profile.origin,
  logo: profile.origin + '/images/wordmark.webp',
  image: profile.origin + '/images/social.jpg',
  description: 'Numerology, Vastu and traditional consultations, crystals and Rudraksha in Thane West.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Thane West',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: profile.openingTime,
    closes: profile.closingTime,
  },
  hasMap: profile.map,
  sameAs: [profile.map],
  ...(profile.phone ? { telephone: profile.phone } : {}),
  ...(profile.email ? { email: profile.email } : {}),
};
const finderGroups = [
  ['Numerology', 'numerology'],
  ['Vastu', 'vastu'],
  ['Readings & practices', 'practices'],
];
function Services() {
  return (
    <>
      <PageTop
        title="Consultations"
        intro="Start with the question you want to explore. Each reading explains its focus, what to prepare and how to ask about a session."
      />
      <div className="wrap finder" data-finder="">
        <nav className="topic-nav" aria-label="Browse consultations">
          {finderGroups.map(([g, k]) => (
            <a key={k} href={'#' + k}>
              {g}
            </a>
          ))}
        </nav>
        <div className="search-box" hidden data-search-box="">
          <label htmlFor="search-services">Find a consultation</label>
          <input type="search" id="search-services" autoComplete="off" />
        </div>
        <p role="status" data-result="" className="small"></p>
        {finderGroups.map(([g, k]) => (
          <section data-group="" id={k} className="directory-group" key={k}>
            <h2>{g}</h2>
            <OfferingList items={offerings.filter((o) => o.group === g)} />
          </section>
        ))}
      </div>
      <EndNote />
    </>
  );
}
function Products() {
  return (
    <>
      <PageTop
        title="Crystals & Rudraksha"
        intro="Explore two kinds of objects for your personal practice. Ask about the actual piece, its measurements, availability and price."
      />
      <div className="wrap collection-grid">
        {offerings
          .filter((o) => o.group === 'Objects')
          .map((o) => (
            <a className="service-tile" href={servicePath(o)} key={o.slug}>
              <div className="tile-img">
                <Picture name={o.photo} />
              </div>
              <div className="tile-caption">
                <h2>{o.name}</h2>
                <Arrow diagonal />
              </div>
              <p>{o.summary}</p>
            </a>
          ))}
      </div>
      <p className="wrap image-note">
        Editorial illustrations. Current pieces and photographs are available by enquiry.
      </p>
      <EndNote
        heading="Looking for a particular piece?"
        copy="Describe the material, size or use you have in mind."
        label="Enquire about a piece"
      />
    </>
  );
}
function Detail({ o }: { o: Offering }) {
  const product = o.group === 'Objects';
  return (
    <>
      <section className="wrap detail-hero">
        <div>
          <p className="meta">
            <a href={product ? '/products' : '/services'}>
              {product ? 'Crystals & Rudraksha' : o.group}
            </a>
          </p>
          <h1>{o.name}</h1>
          <p>{o.summary}</p>
          <Button href={requestPath(o)}>
            {product ? 'Ask about ' + o.name : 'Enquire about this session'}
          </Button>
        </div>
        <figure>
          <Picture name={o.photo} priority />
          <figcaption>Illustrative still life</figcaption>
        </figure>
      </section>
      <div className="wrap editorial">
        <aside>
          <h2>On this page</h2>
          <a href="#fit">{product ? 'Choosing a piece' : 'Who it suits'}</a>
          <a href="#expect">{product ? 'What to ask' : 'What to expect'}</a>
          <a href="#prepare">Before you enquire</a>
          <a href="#questions">Questions</a>
        </aside>
        <div>
          <section id="fit">
            <h2>{product ? 'Choosing a piece' : 'Who it suits'}</h2>
            <p>{o.audience}</p>
          </section>
          <section id="expect">
            <h2>{product ? 'What to ask' : 'What to expect'}</h2>
            <p>{o.session}</p>
            <ul>
              {o.prompts.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </section>
          <section id="prepare">
            <h2>Before you enquire</h2>
            <p>{o.prepare}</p>
          </section>
          <section id="questions">
            <h2>Common questions</h2>
            <Faq entries={o.faq} />
          </section>
          <section>
            <h2>Explore related offerings</h2>
            <OfferingList items={o.related.map((s) => findOffering(s)!)} />
          </section>
        </div>
      </div>
      <EndNote
        href={requestPath(o)}
        heading={product ? 'Ask about ' + o.name : 'Request a ' + o.name.toLowerCase() + ' session'}
        copy={
          product
            ? 'Ask for current photographs and the details of the piece you are considering.'
            : 'Choose a preferred date and the best way for the practice to reply.'
        }
      />
    </>
  );
}
function Journal() {
  return (
    <>
      <PageTop
        title="The journal"
        intro="Practical reading for your first consultation, your space and the objects you choose to keep."
      />
      <div className="wrap article-grid">
        {articles.map((a) => (
          <a key={a.slug} className="service-tile" href={'/blog/' + a.slug}>
            <div className="tile-img">
              <Picture name={a.photo} />
            </div>
            <p className="meta">{a.category}</p>
            <h2>{a.name}</h2>
            <p>{a.description}</p>
          </a>
        ))}
      </div>
    </>
  );
}
function Story({ a }: { a: Article }) {
  return (
    <article className="wrap story">
      <header>
        <p className="meta">{a.category}</p>
        <h1>{a.name}</h1>
        <p>{a.description}</p>
        <p className="byline">Swamimai Vaastu / 2 December 2026</p>
      </header>
      <Picture name={a.photo} priority />
      <div className="prose">
        {a.sections.map(([h, p]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </section>
        ))}
        <Button href={servicePath(findOffering(a.related)!)}>
          Explore {findOffering(a.related)!.name.toLowerCase()}
        </Button>
      </div>
    </article>
  );
}
const galleryItems: [Photo, string, string][] = [
  ['still-life', 'Quartz and Rudraksha', 'A study of translucent facets and textured seeds.'],
  ['numbers', 'A numerology journal', 'A number square takes shape on a handwritten page.'],
  ['space', 'Reading a space', 'A compass, a model house and a floor plan.'],
  ['cards', 'Tarot imagery', 'Three illustrated cards as a starting point for conversation.'],
  ['beads', 'Rudraksha beads', 'Natural ridges and the rhythm of a strung piece.'],
];
function Gallery() {
  return (
    <>
      <PageTop
        title="Gallery"
        intro="An illustrated introduction to the materials and practices at Swamimai Vaastu. Ask for current photographs when enquiring about a particular piece."
      />
      <div className="gallery wrap" data-gallery="">
        <div className="gallery-tools" hidden>
          <button className="outline" data-prev="" type="button">
            Previous
          </button>
          <p role="status" aria-live="polite" data-count=""></p>
          <button className="outline" data-next="" type="button">
            Next
          </button>
        </div>
        <div
          className="gallery-track"
          tabIndex={0}
          role="region"
          aria-label="Illustrated gallery. Use the arrow keys to change image."
        >
          {galleryItems.map(([img, n, d], i) => (
            <figure key={img} id={'study-' + (i + 1)}>
              <Picture name={img} priority={i === 0} />
              <figcaption>
                <strong>{n}</strong>
                <span>{d}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="thumbs" hidden>
          {galleryItems.map(([img, n], i) => (
            <button type="button" key={img} data-pick={i} aria-label={'View ' + n}>
              <Picture name={img} sizes="54px" />
            </button>
          ))}
        </div>
      </div>
      <section className="wrap shape-study">
        <div>
          <h2>Explore a crystal shape</h2>
          <p>
            Rotate a simplified crystal model to see how its faces meet. The illustration above is always
            available.
          </p>
          <button className="outline" id="start-model" hidden>
            View the 3D study
          </button>
          <p id="model-status" className="small" role="status"></p>
        </div>
        <div id="model-view"></div>
      </section>
    </>
  );
}
function About() {
  return (
    <>
      <section className="wrap detail-hero">
        <div>
          <h1>About the practice</h1>
          <p>
            Swamimai Vaastu brings numerology, Vastu and traditional readings together in Thane West. The
            practice also welcomes enquiries about crystals and Rudraksha.
          </p>
          <Button href="/services">Find a consultation</Button>
        </div>
        <figure>
          <Picture name="space" priority />
          <figcaption>Illustrated study of a space</figcaption>
        </figure>
      </section>
      <div className="wrap prose">
        <section>
          <h2>A conversation with the practitioner</h2>
          <p>
            You can begin with one practical question. A name, a room or a choice in front of you gives
            the conversation a place to start. The service pages help you decide which kind of reading
            fits and what information to save for your session.
          </p>
        </section>
        <section>
          <h2>Before you commit</h2>
          <p>
            Ask the practitioner about their approach, relevant experience, the session format and its
            fee. For a product, ask to see the specific piece. The practice confirms availability and
            terms directly with you.
          </p>
        </section>
        <section>
          <h2>Find Swamimai Vaastu</h2>
          <p>
            Our Google Business Profile lists the practice in {profile.locality}, {profile.region}.
            Published hours are {profile.hours.toLowerCase()}. Arrange your visit in advance.
          </p>
          <Button secondary href="/contact">
            Contact the practice
          </Button>
        </section>
      </div>
    </>
  );
}
function Contact() {
  return (
    <>
      <PageTop
        title="Contact Swamimai Vaastu"
        intro="Get in touch about a reading, your space, or a crystal or Rudraksha piece."
      />
      <section className="wrap contact-grid">
        <div>
          <h2>Send a request</h2>
          <p>
            Choose a topic and one way for the practitioner to reply. A preferred date helps start the
            conversation.
          </p>
          <Button href="/appointment">Open the enquiry form</Button>
        </div>
        <div>
          <h2>Visit the practice</h2>
          <p>
            <Icon kind="pin" /> Thane West, Maharashtra
          </p>
          <p>
            <Icon kind="clock" /> {profile.hours}
          </p>
          <p>Confirm the appointment and meeting details before travelling.</p>
          <ContactChannels />
        </div>
      </section>
    </>
  );
}
function Reviews() {
  return (
    <>
      <PageTop
        title="Visitor reviews"
        intro="Read feedback on Swamimai Vaastu’s Google Business Profile. If you have visited, you can also share your own experience."
      />
      <div className="wrap review-panel">
        <h2>Swamimai Vaastu on Google</h2>
        <p>Thane West, Maharashtra</p>
        <div className="actions">
          <Button href={profile.map}>Read Google reviews</Button>
          <Button secondary href={profile.review}>
            Write a review
          </Button>
        </div>
        <p className="small">
          When posting publicly, keep the details of your reading and other people’s information private.
        </p>
      </div>
    </>
  );
}
function Policy({ id }: { id: string }) {
  const p = policies[id];
  return (
    <>
      <PageTop title={p.title} intro={p.intro} />
      <div className="wrap prose">
        {p.sections.map(([h, t]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{t}</p>
          </section>
        ))}
        {id === 'privacy' && (
          <section>
            <h2>Visit measurement</h2>
            <p id="privacy-state" role="status">
              Optional measurement is off by default.
            </p>
            <div className="actions" data-choice-tools="" hidden>
              <button className="outline" data-consent="yes">
                Allow optional analytics
              </button>
              <button className="outline" data-consent="no">
                Keep analytics off
              </button>
            </div>
          </section>
        )}
        <Button secondary href="/contact">
          Contact the practice
        </Button>
      </div>
    </>
  );
}
const sp: Page[] = offerings.map((o) => ({
  path: servicePath(o),
  title:
    o.group === 'Objects' ? o.name + ' enquiries in Thane West' : o.name + ' consultation in Thane West',
  desc: o.summary,
  label: o.name,
  parents: [
    o.group === 'Objects' ? ['Crystals & Rudraksha', '/products'] : ['Consultations', '/services'],
  ],
  body: <Detail o={o} />,
  faq: o.faq,
  schema:
    o.group === 'Objects'
      ? { '@type': 'CollectionPage', name: o.name, description: o.summary }
      : {
          '@type': 'Service',
          name: o.name,
          serviceType: o.group,
          description: o.summary,
          provider: { '@id': bizId },
        },
}));
export const pages: Page[] = [
  {
    path: '/',
    title: 'Numerology & Vastu consultations in Thane West',
    label: 'Home',
    desc: 'Explore numerology, Vastu, tarot and traditional consultations at Swamimai Vaastu in Thane West. Enquire about a session, crystals or Rudraksha.',
    body: <Home />,
  },
  {
    path: '/services',
    title: 'Consultations and traditional readings',
    label: 'Consultations',
    desc: 'Compare all twelve consultations, from name numerology to Vastu, Reiki and tarot. Find the focus of each session and prepare your enquiry.',
    body: <Services />,
  },
  {
    path: '/products',
    title: 'Crystals & Rudraksha collections',
    label: 'Crystals & Rudraksha',
    desc: 'Browse crystal and Rudraksha categories, see what to ask about and request current availability directly from Swamimai Vaastu.',
    body: <Products />,
  },
  ...sp,
  {
    path: '/gallery',
    title: 'Gallery of readings, spaces and objects',
    label: 'Gallery',
    desc: 'Explore illustrative studies of numerology, Vastu, tarot, crystals and Rudraksha with an optional interactive crystal model.',
    body: <Gallery />,
  },
  {
    path: '/about',
    title: 'About the Swamimai Vaastu practice',
    label: 'About',
    desc: 'Meet the focus of this independent Thane West practice, discover its approach and learn what to ask before arranging a consultation.',
    body: <About />,
  },
  {
    path: '/contact',
    title: 'Contact and visiting information',
    label: 'Contact',
    desc: 'Find the Thane West practice, check published hours and contact Swamimai Vaastu about a consultation, crystal or Rudraksha bead.',
    body: <Contact />,
  },
  {
    path: '/reviews',
    title: 'Visitor reviews and Google profile',
    label: 'Reviews',
    desc: 'Read feedback on the Swamimai Vaastu Google Business Profile or leave an honest review of your own visit.',
    body: <Reviews />,
  },
  {
    path: '/faq',
    title: 'Frequently asked questions about readings and enquiries',
    label: 'Common questions',
    desc: 'Find answers about choosing a consultation, requesting an appointment and asking about crystals or Rudraksha.',
    faq: generalFaq,
    body: (
      <>
        <PageTop
          title="Common questions"
          intro="Answers about consultations, preferred dates and product enquiries."
        />
        <div className="wrap prose">
          <Faq entries={generalFaq} />
        </div>
        <EndNote />
      </>
    ),
  },
  {
    path: '/appointment',
    title: 'Request a consultation or product enquiry',
    label: 'Request a session',
    desc: 'Send a private enquiry about a consultation or piece, share your preferred time and choose how Swamimai Vaastu can reply.',
    body: <Booking />,
  },
  {
    path: '/blog',
    title: 'Journal and consultation guides',
    label: 'Journal',
    desc: 'Original guides to choosing a numerology reading, sketching a room for Vastu, framing a tarot question and comparing crystals and beads.',
    body: <Journal />,
  },
  ...articles.map((a) => ({
    path: '/blog/' + a.slug,
    title: a.name,
    label: a.name,
    desc: a.description,
    parents: [['Journal', '/blog']] as [string, string][],
    body: <Story a={a} />,
    schema: {
      '@type': 'BlogPosting',
      headline: a.name,
      description: a.description,
      datePublished: '2026-12-02',
      author: { '@id': bizId },
      image: profile.origin + '/images/social.jpg',
    },
  })),
  ...Object.entries(policies).map(([id, p]) => ({
    path: '/' + id,
    title: p.title,
    label: p.title,
    desc: p.intro,
    body: <Policy id={id} />,
  })),
  {
    path: '/thank-you',
    title: 'Your enquiry receipt',
    label: 'Enquiry receipt',
    desc: 'View the confirmation for an accepted Swamimai Vaastu enquiry.',
    noindex: true,
    body: (
      <div className="wrap receipt">
        <h1>Enquiry receipt</h1>
        <p id="receipt-copy">Your receipt appears here after a successful submission.</p>
        <p id="receipt-ref"></p>
        <Button href="/services">Explore consultations</Button>
      </div>
    ),
  },
  {
    path: '/404',
    title: 'Page not found',
    label: 'Page not found',
    desc: 'Find your way back to consultations, the collection and Swamimai Vaastu’s journal.',
    noindex: true,
    body: (
      <div className="wrap receipt">
        <h1>Page not found</h1>
        <p>This address does not lead to a page in the practice’s directory.</p>
        <Button href="/">Return home</Button>
      </div>
    ),
  },
];
export function content(p: Page, override?: React.ReactNode) {
  const crumbs: [string, string][] = [['Home', '/'], ...(p.parents || []), [p.label, p.path]];
  return (
    <>
      <Header path={p.path} />
      <main id="main" tabIndex={-1}>
        {p.path !== '/' && <Crumbs items={crumbs} />} {override ?? p.body}
      </main>
      <Footer path={p.path} />
    </>
  );
}
export function graph(p: Page) {
  const url = profile.origin + p.path;
  const list: Record<string, unknown>[] = [
    org,
    {
      '@type': 'WebSite',
      '@id': profile.origin + '/#website',
      url: profile.origin,
      name: profile.name,
      publisher: { '@id': bizId },
    },
    {
      '@type': 'WebPage',
      '@id': url + '#page',
      url,
      name: p.title,
      description: p.desc,
      isPartOf: { '@id': profile.origin + '/#website' },
    },
  ];
  if (p.path !== '/')
    list.push({
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', '/'], ...(p.parents || []), [p.label, p.path]].map(([n, h], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: n,
        item: profile.origin + h,
      })),
    });
  if (p.schema) list.push({ ...p.schema, url });
  if (p.faq)
    list.push({
      '@type': 'FAQPage',
      mainEntity: p.faq.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  return { '@context': 'https://schema.org', '@graph': list };
}
