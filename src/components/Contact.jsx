import { useState } from 'react';
import { buildAutomatedEmail, validateContactPayload } from '../../shared/contactHelper.js';

export default function Contact({ contact }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '', gmailUrl: '' });

  const recipientEmail = contact.recipientEmail || 'shahrukh4what@gmail.com';
  const endpoint =
    contact.formsubmitEndpoint || 'https://formsubmit.co/ajax/617c0be01cd81c7bb2706644affdbec3';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const { data, error } = validateContactPayload(form);
    if (error) {
      setStatus({ type: 'error', text: error, gmailUrl: '' });
      return;
    }

    const { subject, body } = buildAutomatedEmail(data);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(
      recipientEmail
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus({ type: 'loading', text: 'Sending your message...', gmailUrl: '' });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 35000);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          _subject: subject,
          _template: 'table',
          message: body
        })
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok || payload.success === false || payload.success === 'false') {
        setStatus({
          type: 'error',
          text: payload.message || 'Could not deliver automatically right now.',
          gmailUrl
        });
        return;
      }

      // Best-effort local Node log when running in dev mode
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).catch(() => {});

      setStatus({
        type: 'success',
        text: 'Message sent directly to Shahrukh! Check your inbox (and Spam/Promotions on first email).',
        gmailUrl: ''
      });
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        text: 'Delivery timed out or was blocked.',
        gmailUrl
      });
    } finally {
      clearTimeout(timeoutId);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="content-box">
        <h2>{contact.heading}</h2>
        <p>{contact.subtitle}</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-row">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
              minLength={2}
              maxLength={100}
              aria-label="Your Name"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
              maxLength={160}
              aria-label="Your Email"
            />
          </div>
          <textarea
            name="message"
            rows={4}
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            minLength={5}
            maxLength={2000}
            aria-label="Your Message"
          />
          <button
            type="submit"
            className="cta-button"
            disabled={status.type === 'loading'}
          >
            {status.type === 'loading' ? 'Sending...' : 'Send Message'}
          </button>
          {status.text && (
            <p className={`form-status form-status--${status.type}`} role="status">
              {status.text}{' '}
              {status.gmailUrl && (
                <a
                  href={status.gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="form-fallback-link"
                >
                  Send via Gmail instead →
                </a>
              )}
            </p>
          )}
        </form>

        <div className="contact-links">
          {contact.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
