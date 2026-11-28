'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Clock,
  Copy,
  Download,
  Handshake,
  Hand,
  Languages,
  Laptop,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FacebookIcon, GithubIcon, LinkedinIcon } from './icons';
import { profile } from '@/lib/data';
import { useLanguage } from '@/components/providers/LanguageProvider';
import SectionHeading from './SectionHeading';

const EMPTY = { name: '', email: '', subject: '', message: '', company: '', type: 'job' };
const DRAFT_KEY = 'contact-draft-v1';
const TYPE_ICONS = { job: Briefcase, freelance: Laptop, collab: Handshake, hello: Hand };
const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EASE = [0.22, 1, 0.36, 1];

// Where the form posts. Defaults to the built-in route handler, which only
// exists on a host with server functions (Vercel). Set NEXT_PUBLIC_CONTACT_ENDPOINT
// to a form service URL (for example Formspree) when the site is exported
// statically for GitHub Pages.
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || '/api/contact';

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: EASE } },
};

const fact = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const stack = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } },
};

// Cursor spotlight: cards read the pointer position from CSS variables.
function spot(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

// The send button leans toward the pointer.
function pull(e) {
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - (r.left + r.width / 2)) * 0.18;
  const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
  e.currentTarget.style.setProperty('--bx', `${x}px`);
  e.currentTarget.style.setProperty('--by', `${y}px`);
}
function release(e) {
  e.currentTarget.style.setProperty('--bx', '0px');
  e.currentTarget.style.setProperty('--by', '0px');
}

const BURST = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2 + (i % 2 ? 0.2 : 0);
  const d = 46 + (i % 3) * 14;
  return { x: Math.cos(a) * d, y: Math.sin(a) * d, c: ['#a86f4b', '#6b5d4d', '#5f8f6a'][i % 3], s: 5 + (i % 3) * 2 };
});

export default function Contact() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const sign = t.dir === 'rtl' ? -1 : 1;
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [copied, setCopied] = useState('');
  const [clock, setClock] = useState('');
  const [draft, setDraft] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const formRef = useRef(null);
  const loaded = useRef(false);

  // Live Cairo time.
  useEffect(() => {
    const tick = () =>
      setClock(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Cairo',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);

  // Restore and save a draft on this device only.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
      if (saved) setValues((v) => ({ ...v, ...saved, company: '' }));
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    const { company, ...rest } = values;
    const has = ['name', 'email', 'subject', 'message'].some((k) => rest[k]);
    try {
      if (has) {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(rest));
        setDraft(true);
      } else {
        localStorage.removeItem(DRAFT_KEY);
        setDraft(false);
      }
    } catch {}
  }, [values]);

  const update = (field) => (e) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  const filled = ['name', 'email', 'subject', 'message'].filter(
    (f) => values[f].trim().length > 0
  ).length;
  const progress = status === 'sent' ? 100 : (filled / 4) * 100;

  async function onSubmit(e) {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error('send failed');
      const when = new Intl.DateTimeFormat(t.dir === 'rtl' ? 'ar-EG-u-nu-latn' : 'en-GB', {
        timeZone: 'Africa/Cairo',
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date());
      const ref = 'AR-' + Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + String(Date.now()).slice(-3);
      setReceipt({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        type: t.contact.types.find((x) => x.key === values.type)?.label || '',
        when,
        ref,
      });
      setValues(EMPTY);
      try { localStorage.removeItem(DRAFT_KEY); } catch {}
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  const onKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') formRef.current?.requestSubmit();
  };
  const emailValid = EMAIL_OK.test(values.email.trim());

  async function copy(value, key) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(''), 1600);
    } catch {
      /* clipboard blocked: the link still works */
    }
  }

  return (
    <section id="contact" className="section container">
      <div className="contact-bg" aria-hidden="true">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
      </div>
      <SectionHeading
        title={t.contact.title}
        subtitle={t.contact.subtitle}
        index="05"
      />
      <div className="contact-grid">
        <motion.form
          className="contact-card glass-card contact-form"
          initial={reduce ? false : { opacity: 0, y: 48, scale: 0.97, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: EASE }}
          onPointerMove={spot}
          onSubmit={onSubmit}
          onKeyDown={onKeyDown}
          ref={formRef}
        >
          <span className="form-progress" aria-hidden="true">
            <motion.span
              className="form-progress-fill"
              animate={{ scaleX: progress / 100 }}
              initial={false}
              transition={{ duration: 0.6, ease: EASE }}
            />
          </span>

          {status !== 'sent' && <p className="contact-lead">{t.contact.lead}</p>}

          <AnimatePresence mode="wait" initial={false}>
            {status === 'sent' ? (
              <motion.div
                key="sent"
                className="form-success"
                initial={reduce ? false : { opacity: 0, y: 16, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <span className="success-badge">
                  {!reduce &&
                    BURST.map((d, i) => (
                      <motion.i
                        key={i}
                        className="burst"
                        style={{ background: d.c, width: d.s, height: d.s }}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                        animate={{ x: d.x, y: d.y, opacity: 0, scale: 0.4 }}
                        transition={{ duration: 0.9 + (i % 3) * 0.12, ease: EASE, delay: 0.2 }}
                      />
                    ))}
                  <span className="success-ring" />
                  <svg viewBox="0 0 52 52" width="64" height="64" aria-hidden="true">
                    <motion.circle
                      cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="2"
                      initial={reduce ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.7, ease: EASE }}
                    />
                    <motion.path
                      d="M15 27 l8 8 l14 -16" fill="none" stroke="currentColor" strokeWidth="3"
                      strokeLinecap="round" strokeLinejoin="round"
                      initial={reduce ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, ease: EASE, delay: 0.45 }}
                    />
                  </svg>
                </span>
                <h3 className="success-title" role="status">{t.contact.sent.title}</h3>
                <p className="success-lead">
                  {t.contact.sent.lead}{' '}
                  {receipt && <strong dir="ltr">{receipt.email}</strong>}
                </p>
                {receipt && (
                  <motion.dl
                    className="receipt"
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5, ease: EASE }}
                  >
                    <div><dt>{t.contact.sent.receipt.to}</dt><dd>{profile.name}</dd></div>
                    <div><dt>{t.contact.sent.receipt.topic}</dt><dd>{receipt.type}</dd></div>
                    <div className="receipt-wide"><dt>{t.contact.sent.receipt.subject}</dt><dd dir="auto">{receipt.subject}</dd></div>
                    <div><dt>{t.contact.sent.receipt.time}</dt><dd>{receipt.when}</dd></div>
                    <div><dt>{t.contact.sent.receipt.ref}</dt><dd dir="ltr" className="receipt-ref">{receipt.ref}</dd></div>
                  </motion.dl>
                )}
                <div className="steps">
                  <h4 className="contact-details-title">{t.contact.steps.title}</h4>
                  <ol>
                    {t.contact.steps.items.map((label, i) => (
                      <motion.li
                        key={label}
                        initial={reduce ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 + i * 0.15, duration: 0.45, ease: EASE }}
                      >
                        <span className="step-n">{i + 1}</span>
                        <span>{label}</span>
                      </motion.li>
                    ))}
                  </ol>
                </div>
                <div className="success-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setStatus('idle')}
                  >
                    {t.contact.form.again}
                  </button>
                  <a href={profile.cv.en} download className="btn btn-ghost btn-sm">
                    <Download size={16} /> {t.contact.cvEn}
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="fields"
                className="form-fields"
                variants={list}
                initial={reduce ? false : 'hidden'}
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
              >
                <motion.div className="field" variants={item} role="group" aria-label={t.contact.typeLabel}>
                  <span className="field-label">{t.contact.typeLabel}</span>
                  <div className="type-chips">
                    {t.contact.types.map((ty) => {
                      const Icon = TYPE_ICONS[ty.key];
                      const on = values.type === ty.key;
                      return (
                        <button
                          type="button"
                          key={ty.key}
                          className={`type-chip ${on ? 'is-on' : ''}`}
                          aria-pressed={on}
                          onClick={() => setValues((v) => ({ ...v, type: ty.key }))}
                        >
                          {on && (
                            <motion.span
                              layoutId="chip-pill"
                              className="chip-pill"
                              transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                            />
                          )}
                          <span className="chip-body">
                            <Icon size={15} />
                            {ty.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
                <motion.div className="field-row" variants={item}>
                  <label className="field">
                    <span className="field-label">{t.contact.form.name}</span>
                    <input
                      type="text"
                      name="name"
                      dir="auto"
                      required
                      maxLength={120}
                      autoComplete="name"
                      value={values.name}
                      onChange={update('name')}
                    />
                  </label>
                  <label className="field field-has-ok">
                    <span className="field-label">{t.contact.form.email}</span>
                    <input
                      type="email"
                      name="email"
                      dir="ltr"
                      required
                      maxLength={160}
                      autoComplete="email"
                      value={values.email}
                      onChange={update('email')}
                    />
                    {emailValid && (
                      <span className="field-ok" title={t.contact.valid}>
                        <Check size={13} />
                      </span>
                    )}
                  </label>
                </motion.div>
                <motion.label className="field" variants={item}>
                  <span className="field-label">{t.contact.form.subject}</span>
                  <input
                    type="text"
                    name="subject"
                    dir="auto"
                    required
                    maxLength={160}
                    value={values.subject}
                    onChange={update('subject')}
                  />
                </motion.label>
                <motion.label className="field" variants={item}>
                  <span className="field-label">
                    {t.contact.form.message}
                    <span className={`field-count ${values.message ? 'is-on' : ''}`}>
                      {values.message.length} / 4000
                    </span>
                  </span>
                  <textarea
                    name="message"
                    dir="auto"
                    required
                    rows={5}
                    maxLength={4000}
                    value={values.message}
                    onChange={update('message')}
                  />
                </motion.label>
                <motion.div className="contact-submit" variants={item}>
                  <span className="magnet" onPointerMove={pull} onPointerLeave={release}>
                  <button
                    type="submit"
                    className={`btn btn-primary contact-send is-${status}`}
                    disabled={status === 'sending'}
                  >
                    <Send
                      size={17}
                      className={`send-plane ${status === 'sending' ? 'is-flying' : ''}`}
                    />
                    <span>
                      {status === 'sending'
                        ? t.contact.form.sending
                        : t.contact.form.send}
                    </span>
                  </button>
                  </span>
                  <span className="submit-hint" dir="auto">
                    <kbd>Ctrl</kbd>
                    <kbd>Enter</kbd>
                    <span>{t.contact.hint.replace(/^Ctrl \+ Enter\s*/, '').replace('Ctrl + Enter', '')}</span>
                  </span>
                  {status === 'error' && (
                    <p className="form-note form-note-error" role="alert">
                      {t.contact.form.error}{' '}
                      <a href={`mailto:${profile.email}`} dir="ltr">
                        {profile.email}
                      </a>
                    </p>
                  )}
                </motion.div>
                <motion.p className="form-privacy" variants={item}>
                  <span>{t.contact.privacy}</span>
                  <span className={`draft-tag ${draft ? 'is-on' : ''}`}>{t.contact.draftSaved}</span>
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          <input
            className="field-trap"
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={values.company}
            onChange={update('company')}
          />
        </motion.form>

        <motion.div
          className="contact-details glass-card"
          initial={reduce ? false : { opacity: 0, x: 56 * sign, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          onPointerMove={spot}
        >
          <div className="contact-id">
            <span className="contact-avatar" aria-hidden="true">AR</span>
            <div>
              <p className="contact-name">{profile.name}</p>
              <p className="contact-place">
                <MapPin size={13} /> {profile.location}
              </p>
            </div>
          </div>
          <p className="contact-avail">
            <span className="pulse-dot" /> {t.hero.eyebrow}
          </p>
          <motion.ul className="contact-facts" variants={stack} initial={reduce ? false : 'hidden'} whileInView="show" viewport={{ once: true }}>
            <motion.li variants={fact}>
              <Clock size={16} />
              <span className="fact-label">{t.contact.facts.reply.label}</span>
              <strong>{t.contact.facts.reply.value}</strong>
            </motion.li>
            <motion.li variants={fact}>
              <MapPin size={16} />
              <span className="fact-label">{t.contact.facts.time.label}</span>
              <strong dir="ltr" className="fact-clock">{clock || '--:--'}</strong>
            </motion.li>
            <motion.li variants={fact}>
              <Languages size={16} />
              <span className="fact-label">{t.contact.facts.langs.label}</span>
              <strong>{t.contact.facts.langs.value}</strong>
            </motion.li>
          </motion.ul>
          <div>
            <h3 className="contact-details-title">{t.contact.channels.title}</h3>
            <motion.ul className="channel-grid" variants={stack} initial={reduce ? false : 'hidden'} whileInView="show" viewport={{ once: true }}>
              {[
                { key: 'email', icon: <Mail size={18} />, href: `mailto:${profile.email}`, text: profile.email, copy: profile.email },
                { key: 'phone', icon: <Phone size={18} />, href: `tel:${profile.phone.replace(/\s/g, '')}`, text: profile.phone, copy: profile.phone },
                { key: 'github', icon: <GithubIcon size={18} />, href: profile.github, text: 'ahmedramzy321', ext: true },
                { key: 'linkedin', icon: <LinkedinIcon size={18} />, href: profile.linkedin, text: 'ahmed-ramzy-mosallam', ext: true },
                { key: 'facebook', icon: <FacebookIcon size={18} />, href: profile.facebook, text: 'Ahmed Ramzy', ext: true },
              ].map((c) => (
                <motion.li
                  key={c.key}
                  className="channel"
                  variants={{
                    hidden: { opacity: 0, x: 28 * sign },
                    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
                  }}
                >
                  <a onPointerMove={spot} href={c.href} target={c.ext ? '_blank' : undefined} rel={c.ext ? 'noreferrer' : undefined}>
                    <span className="channel-icon">{c.icon}</span>
                    <span className="channel-text">
                      <span className="channel-label">{t.contact.channels[c.key]}</span>
                      <span className="channel-value" dir="ltr">{c.text}</span>
                    </span>
                    {c.ext && <ArrowUpRight size={15} className="channel-arrow" />}
                  </a>
                  {c.copy && (
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => copy(c.copy, c.key)}
                      aria-label={t.contact.form.copy}
                      title={t.contact.form.copy}
                    >
                      {copied === c.key ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          </div>
          <div className="contact-cv">
            <a href={profile.cv.en} download className="btn btn-ghost btn-sm">
              <Download size={16} /> {t.contact.cvEn}
            </a>
            <a href={profile.cv.ar} download className="btn btn-ghost btn-sm">
              <Download size={16} /> {t.contact.cvAr}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
