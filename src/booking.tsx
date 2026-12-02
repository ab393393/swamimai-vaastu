import React from 'react';
import { offerings } from './offerings';
import { dateInIndia, profile } from './profile';
import { ContactChannels, Icon, PageTop } from './components';
import { timeSlots } from './enquiry';
export function Booking({
  topic = '',
  values = {},
  error = '',
}: {
  topic?: string;
  values?: Record<string, string>;
  error?: string;
}) {
  const tomorrowLimit = dateInIndia(new Date(Date.now() + 365 * 86400000));
  return (
    <>
      <PageTop
        title="Request a consultation"
        intro="Tell us what you’d like to discuss and how to contact you. You can include a preferred date and time."
      />
      <div className="wrap booking-layout">
        <form id="enquiry" action="/api/enquiries" method="post" className="enquiry-form">
          <h2>Your enquiry</h2>
          <p className="small">Required fields are marked with an asterisk.</p>
          <label htmlFor="topic">What would you like to enquire about? *</label>
          <select id="topic" name="topic" required defaultValue={values.topic || topic}>
            <option value="" disabled>
              Select a consultation or product
            </option>
            {['Numerology', 'Vastu', 'Readings & practices', 'Objects'].map((g) => (
              <optgroup key={g} label={g}>
                {offerings
                  .filter((o) => o.group === g)
                  .map((o) => (
                    <option value={o.slug} key={o.slug}>
                      {o.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          <label htmlFor="name">Your name *</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            maxLength={80}
            required
            defaultValue={values.name}
          />
          <div className="form-pair">
            <div>
              <label htmlFor="method">Reply by *</label>
              <select id="method" name="method" defaultValue={values.method || 'email'}>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </div>
            <div>
              <label htmlFor="contact" id="contact-label">
                Email or mobile number *
              </label>
              <input
                id="contact"
                name="contact"
                type="text"
                maxLength={180}
                required
                defaultValue={values.contact}
              />
            </div>
          </div>
          <div className="form-pair schedule">
            <div>
              <label htmlFor="date">Preferred date</label>
              <input
                id="date"
                name="date"
                type="date"
                min={dateInIndia()}
                max={tomorrowLimit}
                defaultValue={values.date}
              />
              <div className="festival" data-festival="">
                <span data-festival-message="" role="status"></span>
                <span className="festival-effects" aria-hidden="true">
                  {Array.from({ length: 6 }, (_, i) => (
                    <i key={i} />
                  ))}
                </span>
              </div>
            </div>
            <div>
              <label htmlFor="time">Preferred time (IST)</label>
              <select name="time" id="time" defaultValue={values.time || ''}>
                <option value="">No preference</option>
                {timeSlots.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <details className="appointment-calendar" data-calendar="" hidden>
            <summary>Browse the calendar</summary>
            <div className="calendar-header">
              <button type="button" data-calendar-prev="" aria-label="Previous month">
                ‹
              </button>
              <p data-calendar-month="" aria-live="polite"></p>
              <button type="button" data-calendar-next="" aria-label="Next month">
                ›
              </button>
            </div>
            <div
              className="calendar-grid"
              data-calendar-days=""
              aria-label="Choose a preferred date"
            ></div>
          </details>
          <p className="field-help">The practice confirms availability before booking a session.</p>
          <label htmlFor="message">Anything you’d like to ask?</label>
          <textarea id="message" name="message" rows={3} maxLength={800} defaultValue={values.message} />
          <details className="field-advice">
            <summary>What should I include?</summary>
            <p>
              For a product, include the item name or reference. For a reading, share the question you
              want to explore. Keep birth details and photos for a private conversation.
            </p>
          </details>
          <div hidden aria-hidden="true">
            <label>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <input type="hidden" name="requestId" defaultValue={values.requestId || ''} />
          <div id="turnstile" data-turnstile=""></div>
          <p className="small">
            We use your details to reply to this request. <a href="/privacy">Read our privacy policy</a>.
          </p>
          <p className="form-status" role="status" aria-live="polite" tabIndex={-1}>
            {error}
          </p>
          <button className="button" type="submit">
            Send enquiry
          </button>
        </form>
        <aside className="booking-next">
          <h2>What happens next</h2>
          <p>
            We’ll reply using your chosen contact method to confirm availability, the format and the fee.
          </p>
          <div className="aside-rule">
            <p>
              <Icon kind="pin" /> {profile.locality}, {profile.region}
            </p>
            <p>
              <Icon kind="clock" /> {profile.hours}
            </p>
          </div>
          <ContactChannels />
        </aside>
      </div>
    </>
  );
}
