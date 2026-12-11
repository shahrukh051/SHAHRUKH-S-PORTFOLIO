import { useState } from 'react';

function buildAutomatedMessage({ name, email, message }) {
  return [
    'Hello Shahrukh,',
    '',
    'You received a new inquiry from your portfolio contact form:',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    'Message:',
    message
  ].join('\n');
}

export default function Contact({ contact }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '', gmailFallbackUrl: '' });

  const recipientEmail = contact.recipientEmail || 'shahrukh4what@gmail.com';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2 || !trimmedEmail || trimmedMessage.length < 5) {
      setStatus({
        type: 'error',
        text: 'Please fill in your name, email, and a message of at least 5 characters.',
        gmailFallbackUrl: ''
      });
      return;
    }

    const subject = `Portfolio Inquiry from ${trimmedName}`;
    const automatedBody = buildAutomatedMessage({
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage
    });
    const gmailFallbackUrl = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(
      recipientEmail
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(automatedBody)}`;

    setStatus({ type: 'loading', text: 'Sending your message...', gmailFallbackUrl: '' });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          _subject: subject,
          _template: 'table',
          message: automatedBody
        })
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok || payload.success === false || payload.success === 'false') {
        setStatus({
          type: 'error',
          text: payload.message || 'Could not deliver automatically right now.',
          gmailFallbackUrl
        });
        return;
      }

      // Best-effort local Node API log when running in dev/Node mode
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage
        })
      }).catch(() => {});

      setStatus({
        type: 'success',
        text: 'Message sent directly to Shahrukh! Thank you for reaching out.',
        gmailFallbackUrl: ''
      });
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        text: 'Automatic delivery was blocked or offline.',
        gmailFallbackUrl
      });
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
              {status.gmailFallbackUrl && (
                <a
                  href={status.gmailFallbackUrl}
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
