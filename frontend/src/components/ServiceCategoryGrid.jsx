import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Utensils, ShoppingBasket, Home, Pill, Package, Bike } from "lucide-react";
import restaurantImg from "../assets/restaurant_food_photography.jpg";
import groceryImg from "../assets/grocery_delivery_fresh_vegetables.jpg";
import homeImg from "../assets/home_services_professional_cleaning.jpg";
import pharmacyImg from "../assets/pharmacy_medicine_delivery.jpg";
import retailImg from "../assets/modern_marketplace_app.jpg";
import courierImg from "../assets/city_delivery_courier.jpg";

const categories = [
  {
    id: "food",
    title: "Food Delivery",
    description: "Crave it? Get it. From local favourites to national chains, delivered fast.",
    icon: Utensils,
    image: restaurantImg,
    size: "large",
  },
  {
    id: "grocery",
    title: "Grocery",
    description: "Fresh produce, pantry staples, and essentials delivered same-day.",
    icon: ShoppingBasket,
    image: groceryImg,
    size: "medium",
  },
  {
    id: "home",
    title: "Home Services",
    description: "Trusted pros for cleaning, repairs, and maintenance at your door.",
    icon: Home,
    image: homeImg,
    size: "medium",
  },
  {
    id: "pharmacy",
    title: "Pharmacy",
    description: "Medicines and wellness products delivered discreetly and quickly.",
    icon: Pill,
    image: pharmacyImg,
    size: "small",
  },
  {
    id: "retail",
    title: "Retail",
    description: "Shop local stores and get packages delivered in hours, not days.",
    icon: Package,
    image: retailImg,
    size: "small",
  },
  {
    id: "courier",
    title: "Courier",
    description: "Send packages across town with real-time tracking and proof of delivery.",
    icon: Bike,
    image: courierImg,
    size: "small",
  },
];

const displayFont = "'UberMove', 'UberMoveText', system-ui, 'Helvetica Neue', Arial, sans-serif";
const bodyFont = "'UberMoveText', system-ui, 'Helvetica Neue', Arial, sans-serif";

function CategoryCard({ category, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isLarge = category.size === "large";
  const isMedium = category.size === "medium";
  const Icon = category.icon;

  const handleClick = () => {
    const sectionId = category.id === "food" ? "restaurants" : category.id === "grocery" ? "grocery" : "home-services";
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -4, scale: 1.01 }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleClick()}
      aria-label={`Explore ${category.title}`}
      className={`relative overflow-hidden cursor-pointer group ${
        isLarge ? "md:col-span-2 md:row-span-2" : ""
      } ${isMedium ? "md:col-span-1 md:row-span-2" : ""} ${
        !isLarge && !isMedium ? "md:col-span-1 md:row-span-1" : ""
      }`}
      style={{ borderRadius: "16px", backgroundColor: "#ffffff", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
    >
      <div className="relative w-full overflow-hidden" style={{ height: isLarge ? "320px" : isMedium ? "240px" : "180px" }}>
        <img
          src={category.image}
          alt={category.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0) 100%)" }}
        />
        <div
          className="absolute top-4 left-4 flex items-center justify-center"
          style={{ width: "40px", height: "40px", borderRadius: "12px", backgroundColor: "rgba(255,255,255,0.95)", backdropFilter: "blur(8px)" }}
        >
          <Icon size={20} color="#000000" strokeWidth={2} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 style={{ fontFamily: displayFont, fontSize: isLarge ? "28px" : isMedium ? "24px" : "20px", fontWeight: 700, lineHeight: 1.2, color: "#ffffff", letterSpacing: "-0.01em" }}>
            {category.title}
          </h3>
        </div>
      </div>
      <div className="p-5">
        <p style={{ fontFamily: bodyFont, fontSize: "15px", fontWeight: 400, lineHeight: "22px", color: "#5e5e5e" }}>
          {category.description}
        </p>
        <div className="mt-4 flex items-center gap-1">
          <span style={{ fontFamily: bodyFont, fontSize: "14px", fontWeight: 500, lineHeight: "20px", color: "#000000" }}>
            Explore
          </span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-200 group-hover:translate-x-1">
            <path d="M6 4L10 8L6 12" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

export default function ServiceCategoryGrid() {
  const sectionRef = useRef(null);
  const headerInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={sectionRef} className="w-full" style={{ backgroundColor: "#ffffff", padding: "96px 0" }}>
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="mb-16 md:mb-20 max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            style={{ fontFamily: bodyFont, fontSize: "12px", fontWeight: 500, lineHeight: "16px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#5e5e5e", display: "block", marginBottom: "16px" }}
          >
            What we deliver
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.05 }}
            style={{ fontFamily: displayFont, fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, lineHeight: 1.15, color: "#000000", letterSpacing: "-0.02em" }}
          >
            Everything you need,{" "}
            <span style={{ color: "#1a56db" }}>delivered</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-5"
            style={{ fontFamily: bodyFont, fontSize: "18px", fontWeight: 400, lineHeight: "28px", color: "#5e5e5e", maxWidth: "480px" }}
          >
            One app for food, groceries, home services, and more — all at your doorstep in minutes.
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5" style={{ gridAutoRows: "minmax(180px, auto)" }}>
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
