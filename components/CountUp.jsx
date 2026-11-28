'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

// "20+", "+20", "3.1", "2": counts the digits up once when scrolled into view.
export default function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const [text, setText] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    const m = String(value).match(/^(\D*)(\d+(?:\.\d+)?)(\D*)$/);
    if (!m) return;
    const [, pre, num, post] = m;
    const decimals = (num.split('.')[1] || '').length;
    const controls = animate(0, parseFloat(num), {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setText(`${pre}${v.toFixed(decimals)}${post}`),
      onComplete: () => setText(value),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} dir="ltr">
      {text}
    </span>
  );
}
