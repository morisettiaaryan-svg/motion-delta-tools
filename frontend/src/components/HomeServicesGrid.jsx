import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Wrench, Paintbrush, Droplets, Zap, Wind, ShieldCheck } from 'lucide-react';
import homeServicesImg from '../assets/home_services_professional_cleaning.jpg';

const services = [
  { icon: Droplets, title: 'Deep Cleaning', description: 'Spotless homes with background-checked cleaning professionals.', tag: 'Popular' },
  { icon: Zap, title: 'Electrician', description: 'Certified electricians for wiring, fittings, and repairs.', tag: 'Same-day' },
  { icon: Wrench, title: 'Plumbing', description: 'Leaky taps, pipe repairs, and bathroom fittings — sorted fast.', tag: 'On demand' },
  { icon: Paintbrush, title: 'Painting', description: 'Interior and exterior painting by vetted professionals.', tag: 'Book ahead' },
  { icon: Wind, title: 'AC Service', description: 'AC installation, servicing, and gas refilling at your home.', tag: 'Scheduled' },
  { icon: ShieldCheck, title: 'Pest Control', description: 'Safe and effective pest control for your home or office.', tag: 'Recurring' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

const displayFont = "UberMove, UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";
const bodyFont = "UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";

export default function HomeServicesGrid() {
  return (
    <section id="home-services" className="w-full bg-[#f8f8f8]" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-12 md:mb-16">
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block text-xs font-medium tracking-[0.08em] uppercase mb-3" style={{ fontFamily: bodyFont, color: "#5e5e5e" }}>
              Home Services
            </span>
            <h2 className="font-bold leading-[1.1] text-black" style={{ fontFamily: displayFont, fontSize: "clamp(28px, 4vw, 40px)", letterSpacing: "-0.02em" }}>
              Trusted help for every corner of your home
            </h2>
          </motion.div>
          <motion.div
            className="md:col-span-5 md:col-start-8 flex flex-col justify-end"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-base md:text-lg leading-relaxed" style={{ fontFamily: bodyFont, color: "#5e5e5e" }}>
              Book verified professionals for repairs, cleaning, and maintenance — all in one place.
            </p>
          </motion.div>
        </div>

        {/* Highlight tile + supporting grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {/* Dominant feature tile */}
          <motion.div
            className="md:col-span-7 relative overflow-hidden rounded-2xl group cursor-pointer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
          >
            <div className="absolute inset-0">
              <img
                src={homeServicesImg}
                alt="Professional home cleaning"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            </div>
            <div className="relative z-10 flex flex-col justify-end h-full min-h-[320px] md:min-h-[420px] p-6 md:p-8">
              <span className="inline-flex items-center self-start rounded-full bg-white/90 text-black text-xs font-medium tracking-[0.06em] uppercase px-3 py-1 mb-4" style={{ fontFamily: bodyFont }}>
                Deep Cleaning
              </span>
              <h3 className="font-bold leading-[1.15] text-white mb-2" style={{ fontFamily: displayFont, fontSize: "clamp(20px, 3vw, 30px)" }}>
                A spotless home, without the hassle
              </h3>
              <p className="text-sm md:text-base leading-relaxed text-white/80 max-w-md mb-5" style={{ fontFamily: bodyFont }}>
                Background-checked pros bring supplies, follow your checklist, and leave every room sparkling.
              </p>
              <button
                onClick={() => {
                  const el = document.getElementById('how-it-works');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 self-start rounded-full bg-white text-black text-sm md:text-base font-medium px-5 py-2.5 transition-all duration-300 hover:brightness-95 active:scale-95"
                style={{ fontFamily: bodyFont }}
              >
                Book now
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Supporting tiles */}
          <motion.div
            className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4 md:gap-5"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {services.slice(0, 3).map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  variants={itemVariants}
                  whileHover={{ y: -3, boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}
                  className="flex items-start gap-4 rounded-2xl bg-white border border-[#efefef] p-5 transition-shadow duration-300 cursor-pointer"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#f3f3f3] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-black" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-base font-bold leading-snug text-black truncate" style={{ fontFamily: displayFont }}>
                        {service.title}
                      </h4>
                    </div>
                    <p className="text-sm leading-relaxed text-[#5e5e5e] mb-2" style={{ fontFamily: bodyFont }}>
                      {service.description}
                    </p>
                    <span className="inline-block text-xs font-semibold tracking-[0.06em] uppercase text-[#1a56db]" style={{ fontFamily: bodyFont }}>
                      {service.tag}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Second row */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 mt-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {services.slice(3).map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{ y: -3, boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}
                className="flex items-start gap-4 rounded-2xl bg-white border border-[#efefef] p-5 transition-shadow duration-300 cursor-pointer"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#f3f3f3] flex items-center justify-center">
                  <Icon className="w-5 h-5 text-black" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-base font-bold leading-snug text-black truncate mb-1" style={{ fontFamily: displayFont }}>
                    {service.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#5e5e5e] mb-2" style={{ fontFamily: bodyFont }}>
                    {service.description}
                  </p>
                  <span className="inline-block text-xs font-semibold tracking-[0.06em] uppercase text-[#1a56db]" style={{ fontFamily: bodyFont }}>
                    {service.tag}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
