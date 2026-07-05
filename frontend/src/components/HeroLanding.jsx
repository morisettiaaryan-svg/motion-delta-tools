import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, ArrowRight, ChevronDown } from 'lucide-react';
import heroImg from '../assets/food_delivery_app_hero.jpg';

const displayFont = "UberMove, UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";
const bodyFont = "UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";

const CATEGORIES = [
  { label: 'Food', target: 'restaurants' },
  { label: 'Groceries', target: 'grocery' },
  { label: 'Home Services', target: 'home-services' },
  { label: 'Pharmacy', target: 'services' },
];

const POPULAR_CITIES = ['Bengaluru', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Pune'];

export default function HeroLanding() {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [showCities, setShowCities] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const target = query.trim() ? 'restaurants' : 'services';
    scrollTo(target);
  };

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: '#ffffff', fontFamily: bodyFont }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Kivora delivery service"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.88) 50%, rgba(0,0,0,0.25) 100%)' }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[80vh] lg:min-h-[88vh] py-16 lg:py-24">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#efefef] bg-white px-4 py-2 mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium text-[#5e5e5e]" style={{ fontFamily: bodyFont }}>
                Now delivering in {city}
              </span>
            </motion.div>

            <h1
              className="font-bold leading-[1.08] tracking-tight"
              style={{ fontFamily: displayFont, fontSize: 'clamp(38px, 6vw, 68px)', color: '#000000', letterSpacing: '-0.025em' }}
            >
              Everything you need,
              <br />
              <span style={{ color: '#1a56db' }}>delivered fast.</span>
            </h1>

            <p
              className="mt-5 text-base sm:text-lg leading-relaxed max-w-xl"
              style={{ color: '#5e5e5e', fontFamily: bodyFont }}
            >
              Food, groceries, home services, and essentials — all in one place. Order now and get it at your door in minutes across India.
            </p>

            {/* Search form */}
            <motion.form
              onSubmit={handleSearch}
              className="mt-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
              role="search"
              aria-label="Search for services"
            >
              <div
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-2xl"
                style={{ backgroundColor: '#ffffff', boxShadow: '0 8px 32px rgba(0,0,0,0.15)' }}
              >
                {/* Search input */}
                <div className="flex items-center gap-2 flex-1 px-3 py-2.5 rounded-xl" style={{ backgroundColor: '#f3f3f3' }}>
                  <Search className="w-5 h-5 shrink-0" style={{ color: '#5e5e5e' }} />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search food, grocery, services…"
                    className="w-full bg-transparent outline-none text-sm sm:text-base placeholder:text-[#afafaf]"
                    style={{ color: '#000000', fontFamily: bodyFont }}
                    aria-label="Search query"
                  />
                </div>

                {/* City selector */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowCities(v => !v)}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors hover:bg-[#efefef]"
                    style={{ backgroundColor: '#f3f3f3', color: '#000000', fontFamily: bodyFont, whiteSpace: 'nowrap' }}
                    aria-label="Select city"
                    aria-expanded={showCities}
                  >
                    <MapPin className="w-4 h-4 shrink-0" style={{ color: '#5e5e5e' }} />
                    {city}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showCities ? 'rotate-180' : ''}`} style={{ color: '#5e5e5e' }} />
                  </button>
                  {showCities && (
                    <div
                      className="absolute top-full left-0 mt-1 w-44 rounded-xl bg-white border border-[#efefef] overflow-hidden z-20"
                      style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
                    >
                      {POPULAR_CITIES.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => { setCity(c); setShowCities(false); }}
                          className="w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-[#f3f3f3]"
                          style={{ fontFamily: bodyFont, color: c === city ? '#000000' : '#5e5e5e', fontWeight: c === city ? 600 : 400 }}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="shrink-0 flex items-center justify-center gap-2 px-6 py-3 text-white font-medium text-sm sm:text-base rounded-full transition-all duration-200"
                  style={{ backgroundColor: '#000000', fontFamily: bodyFont }}
                >
                  <span>Search</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.form>

            {/* Quick category chips */}
            <motion.div
              className="mt-5 flex flex-wrap items-center gap-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
              aria-label="Quick category shortcuts"
            >
              <span className="text-xs text-[#afafaf]" style={{ fontFamily: bodyFont }}>Popular:</span>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.label}
                  onClick={() => scrollTo(cat.target)}
                  className="px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 hover:shadow-sm"
                  style={{ backgroundColor: '#f3f3f3', color: '#000000', fontFamily: bodyFont }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#e5e5e5'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#f3f3f3'; }}
                  aria-label={`Browse ${cat.label}`}
                >
                  {cat.label}
                </button>
              ))}
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              className="mt-8 flex flex-wrap items-center gap-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {[
                { value: '10M+', label: 'Deliveries' },
                { value: '4.9★', label: 'App rating' },
                { value: '30 min', label: 'Avg. delivery' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-base font-bold text-black" style={{ fontFamily: displayFont }}>{stat.value}</span>
                  <span className="text-xs text-[#5e5e5e]" style={{ fontFamily: bodyFont }}>{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <div className="hidden lg:block lg:col-span-5" />
        </div>
      </div>
    </section>
  );
}
