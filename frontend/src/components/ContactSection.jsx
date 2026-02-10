import { useState } from 'react';
import { profile } from '../data/profile';

const EMAIL = profile.email;

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="port-section">
      <div className="port-max-sm">
        <h2 className="port-section-title">Contact</h2>
        <div className="port-section-line" />
        <div className="port-contact-card">
          <p className="port-contact-desc">Have a project or want to connect? Send me a message.</p>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Name"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="port-input"
            />
            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="port-input"
            />
            <textarea
              placeholder="Message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              className="port-input"
              style={{ resize: 'vertical' }}
            />
            <button type="submit" className="port-btn-submit">Send message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
