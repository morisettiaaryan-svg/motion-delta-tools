import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Clock, Truck, Heart } from 'lucide-react';
import restaurantImg from '../assets/restaurant_food_photography.jpg';
import groceryImg from '../assets/grocery_delivery_fresh_vegetables.jpg';
import homeImg from '../assets/home_services_professional_cleaning.jpg';
import cityImg from '../assets/city_delivery_courier.jpg';
import modernImg from '../assets/modern_marketplace_app.jpg';
import heroImg from '../assets/food_delivery_app_hero.jpg';

const restaurants = [
  { id: 1, name: 'Spice Garden', cuisine: 'North Indian • Curry', rating: 4.8, reviews: 2140, time: '25–35 min', deliveryFee: '₹29', image: restaurantImg, featured: true, offer: '20% off' },
  { id: 2, name: 'Biryani House', cuisine: 'Hyderabadi • Biryani', rating: 4.7, reviews: 1850, time: '30–45 min', deliveryFee: '₹39', image: heroImg, featured: false, offer: null },
  { id: 3, name: 'South Spice', cuisine: 'South Indian • Dosa', rating: 4.6, reviews: 940, time: '20–30 min', deliveryFee: '₹19', image: groceryImg, featured: false, offer: 'Free delivery' },
  { id: 4, name: 'The Pasta Co.', cuisine: 'Italian • Pasta & Pizza', rating: 4.9, reviews: 3200, time: '35–50 min', deliveryFee: '₹49', image: modernImg, featured: true, offer: null },
  { id: 5, name: 'Green Bowl', cuisine: 'Healthy • Salads & Bowls', rating: 4.5, reviews: 630, time: '20–30 min', deliveryFee: '₹29', image: homeImg, featured: false, offer: '10% off' },
  { id: 6, name: 'Burger Republic', cuisine: 'American • Burgers', rating: 4.7, reviews: 1180, time: '15–25 min', deliveryFee: '₹0', image: cityImg, featured: false, offer: 'Free delivery' },
];

const displayFont = "UberMove, UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";
const bodyFont = "UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif";

function RestaurantCard({ restaurant, index }) {
  const [saved, setSaved] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="relative flex-shrink-0 w-[280px] sm:w-[300px] cursor-pointer group"
    >
      <div className="relative overflow-hidden" style={{ borderRadius: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
        <div className="relative h-[180px] overflow-hidden">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)" }} />

          {restaurant.featured && (
            <div
              className="absolute top-3 left-3 px-3 py-1 text-white text-xs font-medium"
              style={{ fontFamily: bodyFont, backgroundColor: "#000000", borderRadius: 999 }}
            >
              Featured
            </div>
          )}
          {restaurant.offer && (
            <div
              className="absolute top-3 right-10 px-2.5 py-1 text-white text-xs font-medium"
              style={{ fontFamily: bodyFont, backgroundColor: "#1a56db", borderRadius: 999 }}
            >
              {restaurant.offer}
            </div>
          )}

          <button
            onClick={(e) => { e.stopPropagation(); setSaved(v => !v); }}
            aria-label={saved ? "Remove from favourites" : "Save to favourites"}
            className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full transition-all duration-200"
            style={{ backgroundColor: "rgba(255,255,255,0.9)" }}
          >
            <Heart size={14} className={saved ? "fill-red-500 text-red-500" : "text-gray-600"} />
          </button>
        </div>

        <div className="p-4" style={{ backgroundColor: "#ffffff" }}>
          <h3 className="text-base font-bold truncate" style={{ fontFamily: displayFont, color: "#000000" }}>
            {restaurant.name}
          </h3>
          <p className="text-sm mt-0.5 truncate" style={{ fontFamily: bodyFont, color: "#5e5e5e" }}>
            {restaurant.cuisine}
          </p>

          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-current" style={{ color: "#000000" }} />
              <span className="text-sm font-semibold" style={{ fontFamily: bodyFont, color: "#000000" }}>
                {restaurant.rating}
              </span>
              <span className="text-xs" style={{ fontFamily: bodyFont, color: "#afafaf" }}>
                ({restaurant.reviews.toLocaleString('en-IN')})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-2">
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" style={{ color: "#5e5e5e" }} />
              <span className="text-xs" style={{ fontFamily: bodyFont, color: "#5e5e5e" }}>{restaurant.time}</span>
            </div>
            <div className="flex items-center gap-1">
              <Truck className="w-3.5 h-3.5" style={{ color: "#5e5e5e" }} />
              <span className="text-xs" style={{ fontFamily: bodyFont, color: restaurant.deliveryFee === '₹0' ? "#16a34a" : "#5e5e5e" }}>
                {restaurant.deliveryFee === '₹0' ? 'Free delivery' : `${restaurant.deliveryFee} delivery`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedRestaurantsCarousel() {
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    return () => el.removeEventListener('scroll', checkScroll);
  }, []);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === 'left' ? -320 : 320, behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="restaurants" className="w-full py-20 md:py-24" style={{ backgroundColor: "#f8f8f8" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-medium uppercase tracking-widest mb-2" style={{ fontFamily: bodyFont, color: "#5e5e5e", letterSpacing: "0.08em" }}>
              Food Delivery
            </p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: displayFont, color: "#000000", lineHeight: 1.15 }}>
              Featured restaurants
            </h2>
            <p className="text-base mt-2 max-w-md" style={{ fontFamily: bodyFont, color: "#5e5e5e", lineHeight: 1.6 }}>
              Top-rated local spots, hand-picked for you. Delivered fast.
            </p>
          </motion.div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className="w-10 h-10 flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
              style={{ backgroundColor: canScrollLeft ? "#000000" : "#efefef", borderRadius: 999 }}
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" style={{ color: canScrollLeft ? "#ffffff" : "#000000" }} />
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className="w-10 h-10 flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
              style={{ backgroundColor: canScrollRight ? "#000000" : "#efefef", borderRadius: 999 }}
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" style={{ color: canScrollRight ? "#ffffff" : "#000000" }} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {restaurants.map((restaurant, index) => (
            <div key={restaurant.id} style={{ scrollSnapAlign: 'start' }}>
              <RestaurantCard restaurant={restaurant} index={index} />
            </div>
          ))}
        </div>

        <div className="flex sm:hidden items-center justify-center gap-3 mt-4">
          <button onClick={() => scroll('left')} disabled={!canScrollLeft} className="w-10 h-10 flex items-center justify-center transition-all duration-200 disabled:opacity-30" style={{ backgroundColor: canScrollLeft ? "#000000" : "#efefef", borderRadius: 999 }} aria-label="Scroll left">
            <ChevronLeft className="w-5 h-5" style={{ color: canScrollLeft ? "#ffffff" : "#000000" }} />
          </button>
          <button onClick={() => scroll('right')} disabled={!canScrollRight} className="w-10 h-10 flex items-center justify-center transition-all duration-200 disabled:opacity-30" style={{ backgroundColor: canScrollRight ? "#000000" : "#efefef", borderRadius: 999 }} aria-label="Scroll right">
            <ChevronRight className="w-5 h-5" style={{ color: canScrollRight ? "#ffffff" : "#000000" }} />
          </button>
        </div>
      </div>
    </section>
  );
}
