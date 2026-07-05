import { motion } from 'framer-motion';
import { ArrowRight, Clock, Tag, Truck, ShoppingBasket, Leaf, Zap } from 'lucide-react';
import groceryImg from '../assets/grocery_delivery_fresh_vegetables.jpg';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const displayFont = "UberMove, UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";
const bodyFont = "UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";

const categories = [
  { icon: Leaf, label: 'Fresh Fruits & Veg', count: '200+ items' },
  { icon: ShoppingBasket, label: 'Dairy & Bakery', count: '150+ items' },
  { icon: Zap, label: 'Snacks & Beverages', count: '300+ items' },
];

export default function GroceryHighlightsGrid() {
  return (
    <section id="grocery" className="w-full bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={container}
          className="mb-14 md:mb-20"
        >
          <motion.p variants={fadeUp} className="mb-3 text-xs font-medium uppercase tracking-[0.08em]" style={{ fontFamily: bodyFont, color: "#5e5e5e" }}>
            Grocery Delivery
          </motion.p>
          <motion.h2 variants={fadeUp} className="max-w-2xl font-bold text-black" style={{ fontFamily: displayFont, fontSize: "clamp(28px, 4vw, 40px)", lineHeight: 1.2, letterSpacing: "-0.02em" }}>
            Fresh essentials, delivered in minutes
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 max-w-lg text-base leading-relaxed" style={{ fontFamily: bodyFont, color: "#5e5e5e" }}>
            From farm-fresh produce to pantry staples — get everything you need delivered to your door, same day.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={container}
          className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6"
        >
          {/* Dominant featured store tile */}
          <motion.div
            variants={fadeUp}
            className="group relative overflow-hidden rounded-2xl md:col-span-7"
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}
          >
            <div className="relative h-72 w-full overflow-hidden md:h-96">
              <img
                src={groceryImg}
                alt="Fresh vegetables and groceries"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute left-5 top-5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-black" style={{ fontFamily: bodyFont }}>
                Featured Store
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="mb-2 font-bold text-white" style={{ fontFamily: displayFont, fontSize: "clamp(20px, 3vw, 28px)", lineHeight: 1.2 }}>
                  Fresh Market Express
                </h3>
                <p className="mb-4 max-w-md text-sm leading-6 text-white/90 md:text-base" style={{ fontFamily: bodyFont }}>
                  Farm-fresh produce, pantry staples, and everyday essentials from trusted local grocers.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm" style={{ fontFamily: bodyFont }}>
                    <Clock className="h-3.5 w-3.5" />
                    25–40 min
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm" style={{ fontFamily: bodyFont }}>
                    <Truck className="h-3.5 w-3.5" />
                    Free delivery above ₹499
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column */}
          <div className="flex flex-col gap-5 md:col-span-5 md:gap-6">
            {/* Offer tile */}
            <motion.div
              variants={fadeUp}
              className="group relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl bg-[#f3f3f3] p-6 md:p-8 cursor-pointer"
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            >
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-black px-3 py-1.5 text-xs font-semibold text-white" style={{ fontFamily: bodyFont }}>
                  <Tag className="h-3.5 w-3.5" />
                  Limited Offer
                </div>
                <h3 className="mb-2 font-bold leading-7 text-black" style={{ fontFamily: displayFont, fontSize: "clamp(18px, 2.5vw, 22px)" }}>
                  20% off your first grocery order
                </h3>
                <p className="text-sm leading-6 text-[#5e5e5e]" style={{ fontFamily: bodyFont }}>
                  Stock up on fresh produce, dairy, and pantry essentials with instant savings on your first order.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-black transition-colors group-hover:text-[#1a56db]" style={{ fontFamily: bodyFont }}>
                Shop now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.div>

            {/* Quick stats tile */}
            <motion.div
              variants={fadeUp}
              className="group relative overflow-hidden rounded-2xl bg-black p-6 md:p-8"
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            >
              <h3 className="mb-5 font-bold text-white" style={{ fontFamily: displayFont, fontSize: "18px" }}>
                Why shoppers choose Kivora
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "30 min", label: "Avg. delivery" },
                  { value: "500+", label: "Local stores" },
                  { value: "99.2%", label: "Order accuracy" },
                  { value: "Fresh", label: "Quality guarantee" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-bold text-white" style={{ fontFamily: displayFont }}>{stat.value}</p>
                    <p className="mt-1 text-xs text-white/70" style={{ fontFamily: bodyFont }}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Category chips */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={container}
          className="mt-8 flex flex-wrap gap-3"
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <motion.button
                key={cat.label}
                variants={fadeUp}
                whileHover={{ y: -2 }}
                className="flex items-center gap-2 rounded-full border border-[#efefef] bg-white px-4 py-2.5 text-sm font-medium text-black transition-all duration-200 hover:border-black hover:shadow-sm"
                style={{ fontFamily: bodyFont }}
              >
                <Icon className="h-4 w-4 text-[#5e5e5e]" />
                {cat.label}
                <span className="text-xs text-[#afafaf]">{cat.count}</span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
