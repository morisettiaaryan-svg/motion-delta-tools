import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const displayFont = "UberMove, UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";
const bodyFont = "UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";

export default function FinalCTABand() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="w-full" style={{ backgroundColor: '#000000', padding: '96px 0' }}>
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            className="lg:col-start-2 lg:col-span-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <h2
              style={{
                fontFamily: displayFont,
                fontSize: 'clamp(32px, 5vw, 52px)',
                fontWeight: 700,
                lineHeight: 1.15,
                color: '#ffffff',
                letterSpacing: '-0.02em',
              }}
            >
              Ready when you are.
            </h2>
            <p
              className="mt-5"
              style={{
                fontFamily: bodyFont,
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: '28px',
                color: '#afafaf',
                maxWidth: '520px',
              }}
            >
              Download Kivora and get food, groceries, and home services delivered in minutes across India.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                onClick={() => scrollTo('app-download')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 font-medium transition-all duration-200"
                style={{
                  backgroundColor: '#ffffff',
                  color: '#000000',
                  fontFamily: bodyFont,
                  fontWeight: 500,
                  fontSize: '16px',
                  lineHeight: '20px',
                }}
              >
                <Download size={16} />
                Get the app
              </motion.button>
              <motion.button
                onClick={() => scrollTo('services')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 font-medium transition-all duration-200"
                style={{
                  backgroundColor: 'transparent',
                  color: '#ffffff',
                  border: '1px solid #4b4b4b',
                  fontFamily: bodyFont,
                  fontWeight: 500,
                  fontSize: '16px',
                  lineHeight: '20px',
                }}
              >
                Explore services
                <ArrowRight size={16} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
