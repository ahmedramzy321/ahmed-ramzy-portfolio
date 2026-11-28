'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Award, CalendarDays, GraduationCap } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import SectionHeading from './SectionHeading';
import Bidi from './Bidi';

const EASE = [0.22, 1, 0.36, 1];

export default function Education() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const rtl = t.dir === 'rtl';
  const ed = t.education;

  const items = [
    {
      key: 'degree',
      kind: ed.kinds.degree,
      icon: <GraduationCap size={26} />,
      title: ed.degree,
      org: ed.school,
      meta: [ed.year, ed.detail],
    },
    ...ed.training.map((tr, i) => ({
      key: tr.title,
      kind: ed.kinds.training,
      icon: <Award size={25} />,
      alt: true,
      current: i === 0,
      title: tr.title,
      org: tr.org,
      meta: [tr.period],
    })),
  ];

  return (
    <section id="education" className="section container">
      <SectionHeading title={ed.title} subtitle={ed.subtitle} index="04" />
      <div className="education-grid">
        {items.map((it, i) => (
          <motion.article
            key={it.key}
            className={`education-card glass-card ${it.current ? 'is-current' : ''}`}
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.12 * i }}
          >
            <span className="edu-dot" aria-hidden="true" />
            <div className="education-top">
              <span className={`education-icon ${it.alt ? 'education-icon-alt' : ''}`}>
                {it.icon}
              </span>
              <span className="education-kind">{it.kind}</span>
            </div>
            <h3 dir="auto">
              <Bidi text={it.title} active={rtl} />
            </h3>
            <p className="education-school">
              <Bidi text={it.org} active={rtl} />
            </p>
            <ul className="education-meta">
              {it.meta.map((m, j) => (
                <li key={m} className={it.current ? 'is-live' : ''}>
                  {it.current ? <span className="pulse-dot" /> : j === 0 && <CalendarDays size={14} />}
                  {m}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
