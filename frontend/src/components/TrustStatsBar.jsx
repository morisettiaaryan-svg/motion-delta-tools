import React from 'react';
import { motion } from 'framer-motion';

const displayFont = "UberMove, UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";
const bodyFont = "UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";

const stats = [
  { value: '10M+', label: 'Deliveries completed' },
  { value: '50K+', label: 'Local partners' },
  { value: '4.9', label: 'Average app rating' },
  { value: '30 min', label: 'Average delivery time' },
];

export default function TrustStatsBar() {
  return (
    <section className="w-full" style={{ backgroundColor: '#000000', padding: '72px 0' }}>
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center md:text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
            >
              <div
                style={{
                  fontFamily: displayFont,
                  fontSize: 'clamp(36px, 5vw, 52px)',
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: '#ffffff',
                  letterSpacing: '-0.02em',
                }}
              >
                {stat.value}
              </div>
              <div
                className="mt-2"
                style={{
                  fontFamily: bodyFont,
                  fontSize: '14px',
                  fontWeight: 400,
                  lineHeight: '20px',
                  color: '#afafaf',
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
