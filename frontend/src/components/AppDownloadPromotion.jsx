import React from "react";
import { motion } from "framer-motion";
import { Smartphone, Star, Shield, Zap, Bell } from "lucide-react";

const displayFont = "UberMove, UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";
const bodyFont = "UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";

const features = [
  { icon: Zap, text: "Real-time order tracking" },
  { icon: Bell, text: "Instant delivery alerts" },
  { icon: Shield, text: "Secure UPI & card payments" },
];

export default function AppDownloadPromotion() {
  return (
    <section id="app-download" className="w-full bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center"
        >
          {/* Left content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#f3f3f3] px-4 py-2 mb-6">
              <Smartphone className="w-4 h-4 text-black" />
              <span className="text-sm font-medium text-black" style={{ fontFamily: bodyFont }}>
                Download the app
              </span>
            </div>

            <h2
              className="font-bold text-black mb-5"
              style={{ fontFamily: displayFont, fontSize: "clamp(28px, 4vw, 48px)", lineHeight: 1.15, letterSpacing: "-0.02em" }}
            >
              Get more on the app
            </h2>

            <p className="text-base md:text-lg text-[#5e5e5e] leading-relaxed mb-6 max-w-xl" style={{ fontFamily: bodyFont }}>
              Order faster, track in real time, and unlock exclusive rewards. The Kivora app is the easiest way to get what you need, when you need it — anywhere in India.
            </p>

            {/* Feature list */}
            <ul className="mb-8 flex flex-col gap-3">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <li key={f.text} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f3f3f3]">
                      <Icon size={16} className="text-black" />
                    </div>
                    <span className="text-sm text-[#5e5e5e]" style={{ fontFamily: bodyFont }}>{f.text}</span>
                  </li>
                );
              })}
            </ul>

            {/* Store buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <motion.a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="inline-flex items-center gap-3 rounded-full bg-black text-white px-6 py-3.5 text-sm font-medium transition-all duration-300 hover:brightness-110"
                style={{ fontFamily: bodyFont }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                App Store
              </motion.a>

              <motion.a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="inline-flex items-center gap-3 rounded-full bg-black text-white px-6 py-3.5 text-sm font-medium transition-all duration-300 hover:brightness-110"
                style={{ fontFamily: bodyFont }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                  <path d="M3.18 23.76c.37.2.8.22 1.2.04L15.34 12 4.38.2C3.98.02 3.55.04 3.18.24 2.46.64 2 1.4 2 2.23v19.54c0 .83.46 1.59 1.18 1.99zM16.34 13l2.7 2.7-11.42 6.44 8.72-9.14zM20.8 10.45l-2.7-2.7-8.72-9.14 11.42 6.44c.72.4 1.18 1.16 1.18 1.99 0 .83-.46 1.59-1.18 1.41zM7.62 12L16.34 3l2.7 2.7-11.42 6.3z" />
                </svg>
                Google Play
              </motion.a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {['R', 'P', 'A', 'S'].map((initial, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-xs font-semibold text-white"
                    style={{ backgroundColor: ['#1a56db', '#16a34a', '#dc2626', '#7c3aed'][i] }}
                  >
                    {initial}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-black text-black" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-black" style={{ fontFamily: bodyFont }}>4.9</span>
                <span className="text-sm text-[#afafaf]" style={{ fontFamily: bodyFont }}>(1.2L+ reviews)</span>
              </div>
            </div>
          </div>

          {/* Right — phone mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="relative"
            >
              {/* Phone shell */}
              <div className="relative w-60 md:w-72 rounded-[2.5rem] bg-black p-3 shadow-[0_24px_64px_rgba(0,0,0,0.2)]">
                <div className="rounded-[2rem] bg-white overflow-hidden">
                  {/* Notch */}
                  <div className="flex justify-center pt-2 pb-1">
                    <div className="w-20 h-1.5 rounded-full bg-black" />
                  </div>
                  {/* App UI mock */}
                  <div className="px-4 pb-6 pt-2">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1.5">
                        <div className="h-5 w-5 rounded-full bg-black flex items-center justify-center">
                          <span className="text-white text-[8px] font-bold">K</span>
                        </div>
                        <span className="text-xs font-bold text-black" style={{ fontFamily: displayFont }}>Kivora</span>
                      </div>
                      <div className="w-6 h-6 rounded-full bg-[#f3f3f3]" />
                    </div>

                    <div className="rounded-xl bg-[#f3f3f3] p-3 mb-3">
                      <div className="text-[9px] font-medium text-[#5e5e5e] mb-1.5" style={{ fontFamily: bodyFont }}>Good morning, Priya!</div>
                      <div className="h-2.5 w-3/4 bg-[#e2e2e2] rounded mb-1.5" />
                      <div className="h-2.5 w-1/2 bg-[#e2e2e2] rounded" />
                    </div>

                    <div className="grid grid-cols-2 gap-2 mb-3">
                      {[
                        { label: 'Food', color: '#fef3c7' },
                        { label: 'Grocery', color: '#dcfce7' },
                        { label: 'Services', color: '#dbeafe' },
                        { label: 'Pharmacy', color: '#fce7f3' },
                      ].map((item) => (
                        <div key={item.label} className="rounded-xl p-2.5" style={{ backgroundColor: item.color }}>
                          <div className="w-6 h-6 rounded-lg bg-white/60 mb-1.5" />
                          <div className="text-[8px] font-medium text-black" style={{ fontFamily: bodyFont }}>{item.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl bg-black text-white p-3 flex items-center justify-between">
                      <div>
                        <div className="text-[8px] text-white/60 mb-0.5" style={{ fontFamily: bodyFont }}>Active order</div>
                        <div className="text-[9px] font-medium" style={{ fontFamily: bodyFont }}>Biryani House — 15 min</div>
                      </div>
                      <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3 -right-4 md:-right-6 bg-white rounded-2xl px-4 py-3"
                style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.15)" }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-black flex items-center justify-center">
                    <Star className="w-3.5 h-3.5 text-white fill-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-black" style={{ fontFamily: displayFont }}>4.9 rating</div>
                    <div className="text-[10px] text-[#afafaf]" style={{ fontFamily: bodyFont }}>Top Lifestyle App</div>
                  </div>
                </div>
              </motion.div>

              {/* Delivery badge */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-3 -left-4 md:-left-6 bg-white rounded-2xl px-4 py-3"
                style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.15)" }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center">
                    <span className="text-white text-[10px] font-bold">✓</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-black" style={{ fontFamily: displayFont }}>Delivered!</div>
                    <div className="text-[10px] text-[#afafaf]" style={{ fontFamily: bodyFont }}>In 28 minutes</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
