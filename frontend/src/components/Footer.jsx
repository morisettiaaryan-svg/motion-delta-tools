import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone } from "lucide-react";

const displayFont = "UberMove, UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";
const bodyFont = "UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";

const companyLinks = [
  { label: "About us", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Press", href: "#" },
];

const serviceLinks = [
  { label: "Food Delivery", href: "#restaurants" },
  { label: "Grocery", href: "#grocery" },
  { label: "Home Services", href: "#home-services" },
  { label: "Pharmacy", href: "#" },
  { label: "Courier", href: "#" },
];

const supportLinks = [
  { label: "Help Center", href: "#" },
  { label: "Contact Support", href: "#" },
  { label: "Safety", href: "#" },
  { label: "Accessibility", href: "#" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Cookie Policy", href: "#" },
  { label: "Sitemap", href: "#" },
];

const scrollTo = (href) => {
  if (href.startsWith('#') && href.length > 1) {
    const el = document.getElementById(href.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

function FooterLink({ label, href }) {
  return (
    <li>
      <a
        href={href}
        onClick={(e) => { if (href.startsWith('#')) { e.preventDefault(); scrollTo(href); } }}
        className="text-sm transition-colors duration-200 hover:text-black"
        style={{ fontFamily: bodyFont, color: "#5e5e5e" }}
      >
        {label}
      </a>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="w-full border-t" style={{ borderColor: "#efefef", backgroundColor: "#ffffff", fontFamily: bodyFont }}>
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <motion.div
            className="md:col-span-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-black no-underline mb-4"
              style={{ fontFamily: displayFont, fontWeight: 700, fontSize: 20 }}
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black text-white text-sm font-bold">K</span>
              Kivora
            </Link>
            <p className="mt-2 max-w-xs text-sm leading-relaxed" style={{ color: "#5e5e5e" }}>
              India's everyday super-app for food delivery, grocery shopping, and home services. Built for speed, trust, and simplicity.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm" style={{ color: "#5e5e5e" }}>
                <MapPin size={14} className="shrink-0" />
                <span>Bengaluru, Karnataka, India</span>
              </div>
              <div className="flex items-center gap-2 text-sm" style={{ color: "#5e5e5e" }}>
                <Mail size={14} className="shrink-0" />
                <span>support@kivora.in</span>
              </div>
              <div className="flex items-center gap-2 text-sm" style={{ color: "#5e5e5e" }}>
                <Phone size={14} className="shrink-0" />
                <span>1800-123-4567 (Toll-free)</span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Twitter / X", href: "https://twitter.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 text-xs font-medium transition-all duration-200 rounded-full"
                  style={{ backgroundColor: "#f3f3f3", color: "#000000" }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#e2e2e2"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#f3f3f3"; }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Links grid */}
          <div className="md:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              { heading: "Company", links: companyLinks },
              { heading: "Services", links: serviceLinks },
              { heading: "Support", links: supportLinks },
              { heading: "Legal", links: legalLinks },
            ].map((col, i) => (
              <motion.div
                key={col.heading}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.05 * i }}
              >
                <h3
                  className="text-xs font-semibold uppercase tracking-[0.08em] mb-4"
                  style={{ fontFamily: displayFont, color: "#000000" }}
                >
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <FooterLink key={link.label} label={link.label} href={link.href} />
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* India badge + bottom bar */}
        <div className="mt-12 flex flex-col items-start gap-4 border-t pt-8 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: "#efefef" }}>
          <div className="flex items-center gap-4">
            <p className="text-xs" style={{ color: "#afafaf" }}>
              &copy; {new Date().getFullYear()} Kivora Technologies Pvt. Ltd. All rights reserved.
            </p>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#efefef] px-2.5 py-1 text-xs font-medium" style={{ color: "#5e5e5e" }}>
              🇮🇳 Made in India
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs" style={{ color: "#afafaf" }}>
            <span>Currency: INR (₹)</span>
            <span className="mx-2">·</span>
            <span>Timezone: IST (UTC+5:30)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
