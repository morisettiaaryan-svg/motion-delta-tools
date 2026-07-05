import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, EyeOff, Mail, Lock, User, Phone, CheckCircle } from 'lucide-react';

const displayFont = "UberMove, UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";
const bodyFont = "UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";

function InputField({ label, type = 'text', value, onChange, placeholder, icon: Icon, error, autoComplete }) {
  const [showPass, setShowPass] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-black" style={{ fontFamily: bodyFont }}>
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#afafaf]">
            <Icon size={16} />
          </div>
        )}
        <input
          type={isPassword && showPass ? 'text' : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="w-full rounded-xl border px-4 py-3 text-sm text-black placeholder:text-[#afafaf] outline-none transition-all duration-200"
          style={{
            fontFamily: bodyFont,
            paddingLeft: Icon ? '40px' : '16px',
            borderColor: error ? '#ef4444' : '#e5e5e5',
            backgroundColor: '#fafafa',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#000000'; e.currentTarget.style.backgroundColor = '#ffffff'; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = error ? '#ef4444' : '#e5e5e5'; e.currentTarget.style.backgroundColor = '#fafafa'; }}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPass(v => !v)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#afafaf] hover:text-black transition-colors"
            aria-label={showPass ? 'Hide password' : 'Show password'}
          >
            {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-500" style={{ fontFamily: bodyFont }}>{error}</p>}
    </div>
  );
}

export default function AuthModal({ isOpen, onClose, initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode);
  const [step, setStep] = useState('form'); // 'form' | 'success'
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => { setMode(initialMode); }, [initialMode]);
  useEffect(() => {
    if (isOpen) { setStep('form'); setErrors({}); setForm({ name: '', email: '', phone: '', password: '', confirmPassword: '' }); }
  }, [isOpen, mode]);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (mode === 'signup' && !form.name.trim()) errs.name = 'Full name is required.';
    if (!form.email.trim()) errs.email = 'Email address is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (mode === 'signup' && form.phone && !/^[6-9]\d{9}$/.test(form.phone)) errs.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!form.password) errs.password = 'Password is required.';
    else if (form.password.length < 8) errs.password = 'Password must be at least 8 characters.';
    if (mode === 'signup' && form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setStep('success');
  };

  const switchMode = () => {
    setMode(m => m === 'login' ? 'signup' : 'login');
    setErrors({});
    setForm({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
    setStep('form');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="auth-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            key="auth-panel"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative w-full max-w-md rounded-2xl bg-white overflow-hidden"
            style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.2)' }}
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-[#f3f3f3]"
              aria-label="Close"
            >
              <X size={18} className="text-[#5e5e5e]" />
            </button>

            <div className="p-8">
              {step === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center text-center py-6"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-black">
                    <CheckCircle size={32} className="text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-black mb-2" style={{ fontFamily: displayFont }}>
                    {mode === 'signup' ? 'Welcome to Kivora!' : 'Welcome back!'}
                  </h2>
                  <p className="text-sm text-[#5e5e5e] mb-6 max-w-xs" style={{ fontFamily: bodyFont }}>
                    {mode === 'signup'
                      ? 'Your account has been created. Start exploring food, groceries, and home services near you.'
                      : 'You have been signed in successfully. Explore everything Kivora has to offer.'}
                  </p>
                  <button
                    onClick={onClose}
                    className="w-full rounded-full bg-black py-3 text-white font-medium text-base transition-all hover:brightness-110"
                    style={{ fontFamily: bodyFont }}
                  >
                    Start exploring
                  </button>
                </motion.div>
              ) : (
                <>
                  {/* Brand */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black text-white text-sm font-bold" style={{ fontFamily: displayFont }}>K</span>
                      <span className="font-bold text-black text-lg" style={{ fontFamily: displayFont }}>Kivora</span>
                    </div>
                    <h2 className="text-2xl font-bold text-black" style={{ fontFamily: displayFont }}>
                      {mode === 'login' ? 'Sign in to your account' : 'Create your account'}
                    </h2>
                    <p className="mt-1 text-sm text-[#5e5e5e]" style={{ fontFamily: bodyFont }}>
                      {mode === 'login'
                        ? 'Welcome back! Enter your details below.'
                        : 'Join millions using Kivora for everyday needs.'}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                    {mode === 'signup' && (
                      <InputField
                        label="Full name"
                        value={form.name}
                        onChange={set('name')}
                        placeholder="Rahul Sharma"
                        icon={User}
                        error={errors.name}
                        autoComplete="name"
                      />
                    )}
                    <InputField
                      label="Email address"
                      type="email"
                      value={form.email}
                      onChange={set('email')}
                      placeholder="you@example.com"
                      icon={Mail}
                      error={errors.email}
                      autoComplete="email"
                    />
                    {mode === 'signup' && (
                      <InputField
                        label="Mobile number (optional)"
                        type="tel"
                        value={form.phone}
                        onChange={set('phone')}
                        placeholder="9876543210"
                        icon={Phone}
                        error={errors.phone}
                        autoComplete="tel"
                      />
                    )}
                    <InputField
                      label="Password"
                      type="password"
                      value={form.password}
                      onChange={set('password')}
                      placeholder={mode === 'signup' ? 'Minimum 8 characters' : '••••••••'}
                      icon={Lock}
                      error={errors.password}
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    />
                    {mode === 'signup' && (
                      <InputField
                        label="Confirm password"
                        type="password"
                        value={form.confirmPassword}
                        onChange={set('confirmPassword')}
                        placeholder="Re-enter your password"
                        icon={Lock}
                        error={errors.confirmPassword}
                        autoComplete="new-password"
                      />
                    )}

                    {mode === 'login' && (
                      <div className="flex justify-end">
                        <button type="button" className="text-xs text-[#5e5e5e] hover:text-black transition-colors" style={{ fontFamily: bodyFont }}>
                          Forgot password?
                        </button>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="mt-2 w-full rounded-full bg-black py-3.5 text-white font-medium text-base transition-all hover:brightness-110 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                      style={{ fontFamily: bodyFont }}
                    >
                      {loading ? (
                        <span className="inline-flex items-center gap-2">
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          {mode === 'login' ? 'Signing in…' : 'Creating account…'}
                        </span>
                      ) : (
                        mode === 'login' ? 'Sign in' : 'Create account'
                      )}
                    </button>
                  </form>

                  {mode === 'signup' && (
                    <p className="mt-4 text-xs text-[#afafaf] text-center leading-relaxed" style={{ fontFamily: bodyFont }}>
                      By creating an account, you agree to Kivora's{' '}
                      <button className="underline hover:text-black transition-colors">Terms of Service</button>
                      {' '}and{' '}
                      <button className="underline hover:text-black transition-colors">Privacy Policy</button>.
                    </p>
                  )}

                  <div className="mt-5 text-center text-sm" style={{ fontFamily: bodyFont, color: '#5e5e5e' }}>
                    {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
                    <button
                      onClick={switchMode}
                      className="font-semibold text-black hover:underline transition-colors"
                    >
                      {mode === 'login' ? 'Sign up free' : 'Log in'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
