import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Working Mother, Bengaluru",
    avatar: "PS",
    rating: 5,
    text: "Kivora has completely changed how I manage daily chores. I get fresh vegetables delivered in 30 minutes and booked a plumber without any calls. One app truly does it all.",
  },
  {
    id: 2,
    name: "Rahul Mehta",
    role: "Restaurant Owner, Mumbai",
    avatar: "RM",
    rating: 5,
    text: "Partnering with Kivora doubled our delivery orders in the first month. The vendor dashboard is intuitive and the delivery network is very reliable. Highly recommend for any local business.",
  },
  {
    id: 3,
    name: "Ananya Krishnan",
    role: "Software Engineer, Chennai",
    avatar: "AK",
    rating: 5,
    text: "I use Kivora for everything — lunch at the office, late-night grocery runs, and even booking an AC technician. One app for all my needs. Absolutely brilliant.",
  },
  {
    id: 4,
    name: "Suresh Nair",
    role: "Retired Professional, Kochi",
    avatar: "SN",
    rating: 5,
    text: "As someone who doesn't drive much anymore, Kivora gives me independence. I can get my medicines and groceries delivered safely. The delivery partners are always polite and on time.",
  },
  {
    id: 5,
    name: "Kavitha Reddy",
    role: "Small Business Owner, Hyderabad",
    avatar: "KR",
    rating: 5,
    text: "The home services feature saved me during a plumbing emergency. I booked a verified professional through Kivora and the issue was fixed within two hours. Incredible response time!",
  },
];

const displayFont = "UberMove, UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";
const bodyFont = "UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback((newDirection) => {
    setDirection(newDirection);
    setIndex((prev) => {
      const next = prev + newDirection;
      if (next < 0) return testimonials.length - 1;
      if (next >= testimonials.length) return 0;
      return next;
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [paginate]);

  const current = testimonials[index];

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 280 : -280, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -280 : 280, opacity: 0 }),
  };

  return (
    <section id="testimonials" className="w-full py-20 md:py-28" style={{ backgroundColor: "#f8f8f8" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-xs font-medium uppercase tracking-[0.08em] mb-3" style={{ fontFamily: bodyFont, color: "#5e5e5e" }}>
            Loved across India
          </p>
          <h2 className="font-bold leading-tight" style={{ fontFamily: displayFont, color: "#000000", fontSize: "clamp(28px, 4vw, 40px)", letterSpacing: "-0.02em" }}>
            What our users say
          </h2>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl" style={{ minHeight: "280px" }}>
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current.id}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
                className="w-full"
              >
                <div className="rounded-2xl p-8 md:p-12 bg-white" style={{ fontFamily: bodyFont, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                  <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="shrink-0">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "#000000" }}>
                        <Quote className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex gap-1 mb-4">
                        {Array.from({ length: current.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" style={{ color: "#000000" }} />
                        ))}
                      </div>
                      <blockquote
                        className="text-base md:text-lg font-medium leading-relaxed mb-8"
                        style={{ fontFamily: bodyFont, color: "#000000", lineHeight: "1.7" }}
                      >
                        "{current.text}"
                      </blockquote>
                      <div className="flex items-center gap-4">
                        <div
                          className="w-11 h-11 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                          style={{ backgroundColor: "#000000", fontFamily: bodyFont }}
                        >
                          {current.avatar}
                        </div>
                        <div>
                          <p className="font-semibold text-sm" style={{ fontFamily: bodyFont, color: "#000000" }}>
                            {current.name}
                          </p>
                          <p className="text-xs" style={{ fontFamily: bodyFont, color: "#5e5e5e" }}>
                            {current.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}
                  className="transition-all duration-300 focus-visible:outline-none"
                  style={{ width: i === index ? "32px" : "8px", height: "8px", borderRadius: "9999px", backgroundColor: i === index ? "#000000" : "#d1d1d1" }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => paginate(-1)}
                className="w-11 h-11 rounded-full flex items-center justify-center transition-colors duration-200"
                style={{ backgroundColor: "#efefef", color: "#000000" }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => paginate(1)}
                className="w-11 h-11 rounded-full flex items-center justify-center transition-colors duration-200"
                style={{ backgroundColor: "#000000", color: "#ffffff" }}
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
