import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { OWNER_PROFILE } from '../../data/portfolioData';

const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT ||
  `https://formsubmit.co/ajax/${OWNER_PROFILE.email}`;

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ type: 'submitting', message: 'Transmitting message...' });
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _subject: `[Portfolio] ${form.subject.trim()}`,
          message: form.message.trim(),
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => ({}));
      const isOk = response.ok && (data.success === true || data.success === 'true' || data.ok === true);

      if (!isOk) {
        throw new Error(
          data.message || 'The mail relay rejected or could not verify this submission.'
        );
      }

      setStatus({
        type: 'success',
        message: 'Message delivered to Rishi Pandey via FormSubmit.',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err?.message ||
          'Unable to reach the submission server right now. You can send directly via your email client below.',
      });
    }
  };

  const mailtoFallback = `mailto:${OWNER_PROFILE.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Rishi,\n\n${form.message || ''}\n\nBest,\n${form.name || ''}`
  )}`;

  const fieldStyle = {
    width: '100%',
    padding: '0.72rem 0.9rem',
    borderRadius: '10px',
    border: '1px solid rgba(245, 245, 250, 0.16)',
    background: 'rgba(8, 11, 24, 0.85)',
    color: 'var(--soft-white)',
    fontSize: '0.9rem',
  };

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '0.85rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.8rem' }}>
        <div>
          <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.76rem', marginBottom: '0.35rem', color: 'var(--text-muted)' }}>
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Alex Rivera"
            style={fieldStyle}
            required
          />
          {errors.name && <div style={{ color: '#ff7b9c', fontSize: '0.74rem', marginTop: '0.25rem' }}>{errors.name}</div>}
        </div>

        <div>
          <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.76rem', marginBottom: '0.35rem', color: 'var(--text-muted)' }}>
            Your Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="alex@company.com"
            style={fieldStyle}
            required
          />
          {errors.email && <div style={{ color: '#ff7b9c', fontSize: '0.74rem', marginTop: '0.25rem' }}>{errors.email}</div>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" style={{ display: 'block', fontSize: '0.76rem', marginBottom: '0.35rem', color: 'var(--text-muted)' }}>
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          placeholder="Software Engineering / Full Stack Opportunity"
          style={fieldStyle}
          required
        />
        {errors.subject && <div style={{ color: '#ff7b9c', fontSize: '0.74rem', marginTop: '0.25rem' }}>{errors.subject}</div>}
      </div>

      <div>
        <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.76rem', marginBottom: '0.35rem', color: 'var(--text-muted)' }}>
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell Rishi about your team, role, or project..."
          style={{ ...fieldStyle, resize: 'vertical' }}
          required
        />
        {errors.message && <div style={{ color: '#ff7b9c', fontSize: '0.74rem', marginTop: '0.25rem' }}>{errors.message}</div>}
      </div>

      {status.type === 'success' && (
        <div
          role="status"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 0.9rem',
            borderRadius: '10px',
            background: 'rgba(0, 217, 255, 0.14)',
            border: '1px solid rgba(0, 217, 255, 0.45)',
            fontSize: '0.84rem',
          }}
        >
          <CheckCircle2 size={16} color="#00D9FF" />
          <span>{status.message}</span>
        </div>
      )}

      {status.type === 'error' && (
        <div
          role="alert"
          style={{
            display: 'grid',
            gap: '0.5rem',
            padding: '0.75rem 0.9rem',
            borderRadius: '10px',
            background: 'rgba(255, 56, 184, 0.12)',
            border: '1px solid rgba(255, 56, 184, 0.45)',
            fontSize: '0.84rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={16} color="#FF38B8" />
            <span>{status.message}</span>
          </div>
          <a
            href={mailtoFallback}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--electric-cyan)',
              fontWeight: 600,
              fontSize: '0.82rem',
            }}
          >
            <Mail size={14} />
            Open prefilled email to {OWNER_PROFILE.email}
          </a>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
        <button
          type="submit"
          disabled={status.type === 'submitting'}
          className="btn-primary-glow"
          style={{ opacity: status.type === 'submitting' ? 0.7 : 1 }}
        >
          <Send size={15} />
          <span>{status.type === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}</span>
        </button>

        <a href={mailtoFallback} className="hud-pill-btn" style={{ textDecoration: 'none' }}>
          <Mail size={14} />
          <span>EMAIL CLIENT</span>
        </a>
      </div>
    </form>
  );
}
