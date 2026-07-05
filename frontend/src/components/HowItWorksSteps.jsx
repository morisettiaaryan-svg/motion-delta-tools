import React from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingCart, Truck, Star } from 'lucide-react';

const displayFont = "UberMove, UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";
const bodyFont = "UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";

const steps = [
  {
    id: 1,
    title: 'Browse & Discover',
    description: 'Explore restaurants, grocery stores, and home services near you. Filter by category, rating, and delivery time to find exactly what you need.',
    icon: Search,
  },
  {
    id: 2,
    title: 'Add to Cart',
    description: 'Select your favourites, customise orders, and add them to your cart. View real-time pricing and estimated delivery before checkout.',
    icon: ShoppingCart,
  },
  {
    id: 3,
    title: 'Track in Real Time',
    description: 'Place your order and track every step live. From preparation to pickup to your doorstep, stay informed with instant updates.',
    icon: Truck,
  },
  {
    id: 4,
    title: 'Enjoy & Review',
    description: 'Receive your order and enjoy. Rate your experience to help others and earn Kivora reward points for your next delivery.',
    icon: Star,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function HowItWorksSteps() {
  return (
    <section id="how-it-works" className="w-full bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-14 md:mb-20"
        >
          <span
            className="mb-3 inline-block text-xs font-medium uppercase tracking-[0.08em]"
            style={{ fontFamily: bodyFont, color: "#5e5e5e" }}
          >
            How it works
          </span>
          <h2
            className="max-w-2xl font-bold leading-tight"
            style={{ fontFamily: displayFont, color: "#000000", fontSize: "clamp(28px, 4vw, 40px)", letterSpacing: "-0.02em" }}
          >
            Four simple steps to get anything delivered
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:gap-8"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={step.id}
                variants={itemVariants}
                whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                className={`group relative flex flex-col rounded-2xl border border-[#efefef] bg-white p-8 md:p-10 transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] ${isEven ? 'md:mr-2' : 'md:ml-2'}`}
              >
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5 text-white" strokeWidth={2} />
                  </div>
                  <span className="text-sm font-medium" style={{ fontFamily: bodyFont, color: "#d1d1d1" }}>
                    {String(step.id).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mb-3 text-xl font-bold text-black md:text-2xl" style={{ fontFamily: displayFont }}>
                  {step.title}
                </h3>
                <p className="text-sm md:text-base leading-relaxed" style={{ fontFamily: bodyFont, color: "#5e5e5e" }}>
                  {step.description}
                </p>
                {/* Bottom accent */}
                <div className="absolute bottom-0 left-8 right-8 h-[2px] scale-x-0 rounded-full bg-black transition-transform duration-300 group-hover:scale-x-100 md:left-10 md:right-10" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
