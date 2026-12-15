import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, FileDown, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { OWNER_PROFILE } from '../../data/portfolioData';
import ReturnCoreButton from '../layout/ReturnCoreButton';

const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT || `https://formsubmit.co/ajax/${OWNER_PROFILE.email}`;

export default function ContactSection({ onReturnToCore, socialNotice }) {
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
    setStatus({ type: 'submitting', message: 'Sending...' });
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _subject: `[Portfolio] ${form.subject.trim()}`,
          message: form.message.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !(data.success === true || data.success === 'true' || data.ok === true)) {
        throw new Error(data.message || 'Mail relay could not verify submission.');
      }
      setStatus({ type: 'success', message: 'Message delivered to Rishi Pandey.' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err?.message || 'Network unavailable — use direct email link below.',
      });
    }
  };

  const mailtoFallback = `mailto:${OWNER_PROFILE.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(`Hi Rishi,\n\n${form.message || ''}\n\nBest,\n${form.name || ''}`)}`;

  return (
    <section
      id="contact"
      aria-label="Contact Rooftop"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '5.5rem clamp(1.25rem, 4vw, 3.25rem) 3.5rem',
        pointerEvents: 'none',
      }}
    >
      {/* Keep Contact column compact on the left so the floating right-side social hologram stays 100% open & clickable */}
      <div
        className="text-scrim-left float-type"
        style={{
          maxWidth: '410px',
          width: '100%',
          padding: '1rem 1.75rem 1rem 0',
          pointerEvents: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.65rem',
            marginBottom: '0.65rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-hud)',
              fontSize: '0.68rem',
              letterSpacing: '0.18em',
              color: 'var(--cyan)',
            }}
          >
            05 // CONTACT ROOFTOP
          </span>
          <ReturnCoreButton onClick={onReturnToCore} />
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)',
            margin: '0 0 0.75rem',
            letterSpacing: '0.06em',
            lineHeight: 0.94,
          }}
        >
          CONNECT WITH RISHI PANDEY
        </h2>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.55rem 1rem',
            paddingBottom: '0.8rem',
            marginBottom: '0.9rem',
            borderBottom: '1px solid rgba(248, 250, 252, 0.16)',
            fontSize: '0.82rem',
          }}
        >
          <a href={`mailto:${OWNER_PROFILE.email}`} style={{ color: '#fff', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Mail size={13} color="#22d3ee" /> {OWNER_PROFILE.email}
          </a>
          <a href={`tel:${OWNER_PROFILE.phone.replace(/\s+/g, '')}`} style={{ color: '#fff', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Phone size={13} color="#ff7955" /> {OWNER_PROFILE.phone}
          </a>
          <a href={OWNER_PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#fff', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Github size={13} color="#a855f7" /> GitHub
          </a>
          <a href={OWNER_PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#fff', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Linkedin size={13} color="#38bdf8" /> LinkedIn
          </a>
          <a href={OWNER_PROFILE.resumeUrl} download="Rishi-Pandey-Resume.pdf" style={{ color: 'var(--cyan)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <FileDown size={13} /> Resume PDF
          </a>
        </div>

        {socialNotice && (
          <div
            role="status"
            style={{
              marginBottom: '0.7rem',
              paddingLeft: '0.7rem',
              borderLeft: '2px solid #f472b6',
              fontSize: '0.8rem',
              color: '#fbcfe8',
            }}
          >
            {socialNotice}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '0.65rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.65rem' }}>
            <div>
              <input
                id="contact-name"
                type="text"
                aria-label="Your Name"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="utility-glass-input"
                required
              />
              {errors.name && <div style={{ color: '#fda4af', fontSize: '0.72rem', marginTop: '0.2rem' }}>{errors.name}</div>}
            </div>
            <div>
              <input
                type="email"
                aria-label="Your Email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="utility-glass-input"
                required
              />
              {errors.email && <div style={{ color: '#fda4af', fontSize: '0.72rem', marginTop: '0.2rem' }}>{errors.email}</div>}
            </div>
          </div>

          <div>
            <input
              type="text"
              aria-label="Subject"
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="utility-glass-input"
              required
            />
            {errors.subject && <div style={{ color: '#fda4af', fontSize: '0.72rem', marginTop: '0.2rem' }}>{errors.subject}</div>}
          </div>

          <div>
            <textarea
              rows={3}
              aria-label="Message"
              placeholder="Message for Rishi Pandey..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="utility-glass-input"
              style={{ resize: 'vertical' }}
              required
            />
            {errors.message && <div style={{ color: '#fda4af', fontSize: '0.72rem', marginTop: '0.2rem' }}>{errors.message}</div>}
          </div>

          {status.type === 'success' && (
            <div role="status" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--cyan)', fontSize: '0.82rem' }}>
              <CheckCircle2 size={15} /> <span>{status.message}</span>
            </div>
          )}

          {status.type === 'error' && (
            <div role="alert" style={{ display: 'grid', gap: '0.3rem', color: '#fda4af', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <AlertCircle size={15} /> <span>{status.message}</span>
              </div>
              <a href={mailtoFallback} style={{ color: 'var(--cyan)', fontSize: '0.78rem' }}>
                Open prefilled email to {OWNER_PROFILE.email}
              </a>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button type="submit" disabled={status.type === 'submitting'} className="min-pill-btn">
              <Send size={14} />
              <span>{status.type === 'submitting' ? 'Sending...' : 'Send Message'}</span>
            </button>
            <a href={mailtoFallback} className="min-pill-btn min-pill-secondary">
              <Mail size={14} />
              <span>Email Client</span>
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
