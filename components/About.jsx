'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, GraduationCap, Layers, MapPin, School, Server, Sparkles } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import SectionHeading from './SectionHeading';
import Bidi from './Bidi';
import CountUp from './CountUp';

const EASE = [0.22, 1, 0.36, 1];
const STAT_ICONS = [Layers, GraduationCap, Server, Cpu];
const CHIP_ICONS = [MapPin, School, Sparkles];

export default function About() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const rtl = t.dir === 'rtl';
  const sign = rtl ? -1 : 1;
  const [lead, ...rest] = t.about.paragraphs;

  return (
    <section id="about" className="section container">
      <SectionHeading title={t.about.title} subtitle={t.about.subtitle} index="01" />
      <div className="about-grid">
        <motion.div
          className="about-text glass-card"
          initial={reduce ? false : { opacity: 0, x: -32 * sign }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="about-lead">
            <Bidi text={lead} active={rtl} />
          </p>
          {rest.map((p, i) => (
            <p key={i} className="about-body">
              <Bidi text={p} active={rtl} />
            </p>
          ))}
          <ul className="about-chips">
            {t.about.chips.map((label, i) => {
              const Icon = CHIP_ICONS[i];
              return (
                <li key={label} className={i === 2 ? 'is-open' : ''}>
                  {i === 2 ? <span className="pulse-dot" /> : <Icon size={15} />}
                  {label}
                </li>
              );
            })}
          </ul>
        </motion.div>
        <div className="stats-grid">
          {t.stats.map((s, i) => {
            const Icon = STAT_ICONS[i];
            return (
              <motion.div
                key={s.label}
                className="stat-card glass-card"
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.1 }}
              >
                <span className="stat-icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <span className="stat-value">
                  <CountUp value={s.value} />
                </span>
                <span className="stat-label">
                  <Bidi text={s.label} active={rtl} />
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
