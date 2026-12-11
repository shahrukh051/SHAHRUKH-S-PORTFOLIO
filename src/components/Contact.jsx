import { useState } from 'react';
import { buildAutomatedEmail, validateContactPayload } from '../../shared/contactHelper.js';

export default function Contact({ contact }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '', gmailUrl: '' });

  const recipientEmail = contact.recipientEmail || 'shahrukh4what@gmail.com';
  const web3formsKey = import.meta.env.VITE_WEB3FORMS_KEY || contact.web3formsKey || '';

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

    if (!web3formsKey) {
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      setStatus({
        type: 'success',
        text: 'Gmail opened with your message pre-filled!',
        gmailUrl
      });
      setForm({ name: '', email: '', message: '' });
      return;
    }

    setStatus({ type: 'loading', text: 'Sending your message...', gmailUrl: '' });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const formData = new FormData();
      formData.append('access_key', web3formsKey);
      formData.append('subject', subject);
      formData.append('from_name', data.name);
      formData.append('name', data.name);
      formData.append('email', data.email);
      formData.append('replyto', data.email);
      formData.append('message', body);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        signal: controller.signal,
        body: formData
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok || !payload.success) {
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
        text: 'Message sent directly to Shahrukh! Thank you for reaching out.',
        gmailUrl: ''
      });
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error or timeout while sending.',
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
