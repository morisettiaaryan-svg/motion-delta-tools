import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, ChevronDown } from 'lucide-react';
import AuthModal from './AuthModal';

const displayFont = "UberMove, UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";
const bodyFont = "UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";

const navLinks = [
  { label: 'Services', route: '#services' },
  { label: 'Food', route: '#restaurants' },
  { label: 'Grocery', route: '#grocery' },
  { label: 'Home Services', route: '#home-services' },
  { label: 'How it Works', route: '#how-it-works' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleNavClick = (e, route) => {
    if (route.startsWith('#')) {
      e.preventDefault();
      const el = document.getElementById(route.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileOpen(false);
    }
  };

  const openAuth = (mode) => {
    setAuthMode(mode);
    setAuthOpen(true);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="sticky top-0 z-50 w-full"
        style={{
          backgroundColor: scrolled ? 'rgba(255,255,255,0.96)' : '#ffffff',
          borderBottom: scrolled ? '1px solid #efefef' : '1px solid transparent',
          backdropFilter: scrolled ? 'saturate(180%) blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'saturate(180%) blur(12px)' : 'none',
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-black no-underline"
            style={{ fontFamily: displayFont, fontWeight: 700, fontSize: 22, lineHeight: '28px' }}
          >
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black text-white"
              style={{ fontFamily: displayFont, fontWeight: 700, fontSize: 14 }}
            >
              K
            </span>
            Kivora
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.route}
                href={link.route}
                onClick={(e) => handleNavClick(e, link.route)}
                className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200"
                style={{ fontFamily: bodyFont, fontWeight: 500, fontSize: 14, lineHeight: '20px', color: '#5e5e5e' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#000000'; e.currentTarget.style.backgroundColor = '#f3f3f3'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#5e5e5e'; e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Auth CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => openAuth('login')}
              className="rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:bg-[#f3f3f3]"
              style={{ fontFamily: bodyFont, fontWeight: 500, fontSize: 14, color: '#000000' }}
            >
              Log in
            </button>
            <button
              onClick={() => openAuth('signup')}
              className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-white transition-all duration-200 hover:brightness-110 active:scale-95"
              style={{ fontFamily: bodyFont, fontWeight: 500, fontSize: 14, lineHeight: '20px' }}
            >
              Sign up free
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex items-center justify-center rounded-full p-2 md:hidden"
            style={{ color: '#000000' }}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden border-t md:hidden"
              style={{ borderColor: '#efefef', backgroundColor: '#ffffff' }}
            >
              <div className="flex flex-col gap-1 px-6 py-4">
                {navLinks.map((link) => (
                  <a
                    key={link.route}
                    href={link.route}
                    onClick={(e) => handleNavClick(e, link.route)}
                    className="rounded-xl px-4 py-3 text-base font-medium transition-colors"
                    style={{ fontFamily: bodyFont, fontWeight: 500, color: '#5e5e5e' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f3f3f3'; e.currentTarget.style.color = '#000000'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#5e5e5e'; }}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-3 flex flex-col gap-2 pt-3 border-t" style={{ borderColor: '#efefef' }}>
                  <button
                    onClick={() => openAuth('login')}
                    className="w-full rounded-full border border-[#efefef] px-5 py-3 text-center text-base font-medium text-black transition-all hover:bg-[#f3f3f3]"
                    style={{ fontFamily: bodyFont }}
                  >
                    Log in
                  </button>
                  <button
                    onClick={() => openAuth('signup')}
                    className="w-full rounded-full bg-black px-5 py-3 text-center text-base font-medium text-white transition-all hover:brightness-110"
                    style={{ fontFamily: bodyFont }}
                  >
                    Sign up free
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} initialMode={authMode} />
    </>
  );
}
