import React from 'react';
import { Button as AstryxButton } from '@astryxdesign/core/Button';
import { serviceGuides } from './service-guides';
import { illustrationCaptions, profile, photos, type Photo } from './profile';
import { offerings, servicePath, type Offering } from './offerings';
export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      className="link-arrow"
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {diagonal ? <path d="M5 19 19 5M6 5h13v13" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}
    </svg>
  );
}
export function Icon({
  kind,
}: {
  kind:
    'pin' | 'clock' | 'menu' | 'close' | 'calendar' | 'spark' | 'home' | 'office' | 'plan' | 'adjust';
}) {
  const paths = {
    pin: 'M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
    clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v5l3 2',
    menu: 'M3 6h18M3 12h18M3 18h18',
    close: 'm5 5 14 14M19 5 5 19',
    calendar: 'M4 6h16v15H4zM8 3v5m8-5v5M4 11h16',
    home: 'M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6',
    office: 'M4 20h16M6 20V5h8v15m0-10h4v10M9 8h2m-2 4h2m-2 4h2',
    plan: 'M4 4h16v16H4zM4 11h8V4m0 7v5m0 0h4v4',
    adjust: 'M3 6h18M3 12h18M3 18h18M8 3v6m8 0v6m-6 0v6',
    spark: 'm12 2 2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1Z',
  };
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[kind]} />
    </svg>
  );
}
export function Brand() {
  return (
    <a className="brand" href="/" aria-label="Swamimai Vaastu home">
      <img src="/images/wordmark.webp" width="320" height="203" alt="Swamimai Vaastu" />
    </a>
  );
}
const primaryNav = [
  ['About', '/about'],
  ['Contact', '/contact'],
];
const active = (path: string, href: string) => path === href || path.startsWith(href + '/');
const consultations = offerings.filter((offering) => offering.group !== 'Objects');
const consultationGroups = ['Numerology', 'Vaastu', 'Readings & practices'] as const;

function ServicesDropdown({ path }: { path: string }) {
  return (
    <details className="services-dropdown">
      <summary>
        Services <span className="services-chevron" aria-hidden="true" />
      </summary>
      <div className="services-panel" data-lenis-prevent="">
        <a
          className="services-overview"
          href="/services"
          aria-current={path === '/services' ? 'page' : undefined}
        >
          All services <Arrow />
        </a>
        <div className="services-groups">
          {consultationGroups.map((group) => (
            <div key={group} className="services-group">
              <p>{group}</p>
              <ul aria-label={group}>
                {consultations
                  .filter((offering) => offering.group === group)
                  .map((offering) => {
                    const href = servicePath(offering);
                    return (
                      <li key={href}>
                        <a href={href} aria-current={path === href ? 'page' : undefined}>
                          {offering.name}
                        </a>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
        <a
          className="services-collection"
          href="/products"
          aria-current={path === '/products' ? 'page' : undefined}
        >
          Crystals &amp; Rudraksha
        </a>
      </div>
    </details>
  );
}

export function Header({ path }: { path: string }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="mast">
        <div className="wrap mast-inner">
          <Brand />
          <nav className="wide-nav" aria-label="Main navigation">
            <ServicesDropdown path={path} />
            <a
              className="nav-collection"
              href="/products"
              aria-current={active(path, '/products') ? 'page' : undefined}
            >
              Crystals &amp; Rudraksha
            </a>
            {primaryNav.map(([n, h]) => (
              <a key={h} href={h} aria-current={active(path, h) ? 'page' : undefined}>
                {n}
              </a>
            ))}
          </nav>
          <StudioAction className="nav-cta" href="/appointment" label="Request a consultation" />
          <details className="mobile-menu">
            <summary aria-label="Navigation menu">
              <span>Menu</span>
              <Icon kind="menu" />
            </summary>
            <nav aria-label="Mobile navigation" data-lenis-prevent="">
              <a href="/">Home</a>
              <ServicesDropdown path={path} />
              <a
                className="nav-collection"
                href="/products"
                aria-current={active(path, '/products') ? 'page' : undefined}
              >
                Crystals &amp; Rudraksha <Arrow />
              </a>
              {primaryNav.map(([n, h]) => (
                <a key={h} href={h} aria-current={active(path, h) ? 'page' : undefined}>
                  {n}
                  <Arrow />
                </a>
              ))}
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
function ConsultationBeam() {
  return <span className="consultation-beam" aria-hidden="true" />;
}
export function StudioAction({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className: string;
}) {
  return (
    <AstryxButton
      className={`button studio-action consultation-action ${className}`}
      variant="primary"
      href={href}
      label={label}
    >
      <ConsultationBeam />
      <span className="studio-action-label">
        {label} <Arrow diagonal />
      </span>
    </AstryxButton>
  );
}
export function Button({
  href,
  children,
  secondary = false,
  consultation = false,
  className,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
  consultation?: boolean;
  className?: string;
}) {
  const classes = [secondary ? 'text-link' : 'button', consultation && 'consultation-action', className];
  return (
    <a href={href} className={classes.filter(Boolean).join(' ')}>
      {consultation && <ConsultationBeam />}
      {children}
      <Arrow diagonal={!secondary} />
    </a>
  );
}
export function EnquirySubmit() {
  return (
    <button className="button enquiry-submit" type="submit">
      <span>Send enquiry</span>
      <span className="enquiry-pending">Sending…</span>
    </button>
  );
}
export function Picture({
  name,
  priority = false,
  decorative = false,
  className = '',
  sizes = '(max-width: 700px) 96vw, 45vw',
}: {
  name: Photo;
  priority?: boolean;
  decorative?: boolean;
  className?: string;
  sizes?: string;
}) {
  const widths =
    name === 'still-life'
      ? [520, 680, 850, 1380]
      : name === 'architecture'
        ? [520, 760, 1120]
        : name === 'practice'
          ? [520, 850, 1380]
          : [420, 760];
  const size = widths.at(-1)!;
  return (
    <img
      className={className}
      src={'/images/' + name + '-' + size + '.webp'}
      srcSet={widths.map((w) => '/images/' + name + '-' + w + '.webp ' + w + 'w').join(', ')}
      sizes={sizes}
      width={name === 'architecture' ? 1120 : 1500}
      height={name === 'architecture' ? 1400 : 1000}
      alt={decorative ? '' : photos[name]}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );
}
export const requestPath = (o?: Offering) => '/appointment' + (o ? '?topic=' + o.slug : '');
export function IllustrationCaption({ name }: { name: Photo }) {
  const caption = illustrationCaptions[name];
  return caption ? <figcaption>{caption}</figcaption> : null;
}
export function Faq({ entries }: { entries: [string, string][] }) {
  return (
    <div className="accordion">
      {entries.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <span className="plus" aria-hidden="true" />
          </summary>
          <div className="disclosure-body">
            <p>{a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
export function Crumbs({ items }: { items: [string, string][] }) {
  return (
    <nav className="crumb wrap" aria-label="Breadcrumb">
      <ol>
        {items.map(([n, h], i) => (
          <li key={h}>
            {i === items.length - 1 ? <span aria-current="page">{n}</span> : <a href={h}>{n}</a>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
export function OfferingList({ items = offerings }: { items?: Offering[] }) {
  return (
    <div className="offering-list">
      {items.map((o) => (
        <a
          className="offer-row"
          key={o.slug}
          href={servicePath(o)}
          data-search={serviceGuides[o.slug].search}
        >
          <span>
            <strong>{o.name}</strong>
            <span>{o.summary}</span>
          </span>
          <Arrow />
        </a>
      ))}
    </div>
  );
}
export function PageTop({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="page-intro">
      <div className="wrap page-top">
        <h1>{title}</h1>
        <p>{intro}</p>
        {children}
      </div>
    </header>
  );
}
export function EndNote({
  heading = 'Ask about a consultation',
  copy = 'Tell us what you would like to explore and when you would prefer to meet.',
  href = '/appointment',
  label = 'Start an enquiry',
  consultation = true,
}: {
  heading?: string;
  copy?: string;
  href?: string;
  label?: string;
  consultation?: boolean;
}) {
  return (
    <section className="end-note wrap">
      <div>
        <h2>{heading}</h2>
        <p>{copy}</p>
      </div>
      <Button href={href} consultation={consultation}>
        {label}
      </Button>
    </section>
  );
}
export function Footer() {
  return (
    <>
      <footer className="foot">
        <div className="wrap foot-top">
          <div>
            <Brand />
            <p>
              Consultations, crystals and Rudraksha
              <br />
              {profile.locality}, {profile.region}
              <br />
              {profile.hours}
            </p>
          </div>
          <div>
            <h2>Explore</h2>
            {[
              ['Consultations', '/services'],
              ['Numerology consultations', '/services#numerology'],
              ['Crystals & Rudraksha', '/products'],
              ['Gallery', '/gallery'],
              ['Journal', '/blog'],
              ['Reviews', '/reviews'],
            ].map(([n, h]) => (
              <a href={h} key={h}>
                {n}
              </a>
            ))}
          </div>
          <div>
            <h2>Visit & enquire</h2>
            <a href="/about">About the practice</a>
            <Button href="/appointment" secondary consultation>
              Request a consultation
            </Button>
            {[
              ['How we work', '/#approach'],
              ['Contact', '/contact'],
              ['Frequently asked questions', '/faq'],
            ].map(([n, h]) => (
              <a href={h} key={h}>
                {n}
              </a>
            ))}
            <WhatsAppLink />
            <a href={profile.map}>
              Google Maps <Arrow diagonal />
            </a>
          </div>
        </div>
        <div className="wrap foot-base">
          <span>
            © <span data-year="">{new Date().getFullYear()}</span> Swamimai Vaastu
          </span>
          <nav aria-label="Policies">
            {[
              ['Privacy', '/privacy'],
              ['Terms', '/terms'],
              ['Cancellations & refunds', '/cancellation-refunds'],
              ['Disclaimer', '/disclaimer'],
            ].map(([n, h]) => (
              <a key={h} href={h}>
                {n}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
export const whatsappHref = profile.whatsapp
  ? 'https://wa.me/' + profile.whatsapp.replace(/\D/g, '')
  : '';

export function WhatsAppLink() {
  return whatsappHref ? (
    <a className="text-link" data-track="whatsapp" href={whatsappHref}>
      Chat on WhatsApp <Arrow diagonal />
    </a>
  ) : null;
}

export function ContactChannels() {
  return (
    <div className="channel-list">
      {profile.phone && (
        <a data-track="phone" href={'tel:' + profile.phone}>
          Call {profile.phone}
        </a>
      )}
      {whatsappHref && (
        <a data-track="whatsapp" href={whatsappHref}>
          Message on WhatsApp <Arrow diagonal />
        </a>
      )}
      {profile.email && (
        <a data-track="email" href={'mailto:' + profile.email}>
          {profile.email}
        </a>
      )}
      <a href={profile.map}>
        View the business on Google Maps <Arrow diagonal />
      </a>
    </div>
  );
}
