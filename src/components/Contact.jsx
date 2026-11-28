import { useState } from 'react';

export default function Contact({ contact }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: 'loading', text: 'Sending message...' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const payload = await response.json();

      if (!response.ok) {
        setStatus({ type: 'error', text: payload.error || 'Could not send message.' });
        return;
      }

      setStatus({ type: 'success', text: payload.message || 'Message received!' });
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus({ type: 'error', text: 'Unable to reach server right now. Try Email or LinkedIn below.' });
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
              {status.text}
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

