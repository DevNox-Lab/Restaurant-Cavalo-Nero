import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Clock, DollarSign, Phone, CalendarDays, UtensilsCrossed } from "lucide-react";
import { businessData } from "../data/businessData";
import { images } from "../data/images";

const badges = [
  { icon: Star, text: `${businessData.rating} Rating`, color: "bg-gold/20 text-gold" },
  { icon: Star, text: `${businessData.totalReviews} Reviews`, color: "bg-gold/20 text-gold" },
  { icon: Star, text: `${businessData.reviewDistribution[5]} Five-Star`, color: "bg-gold/20 text-gold" },
  { icon: Clock, text: "Open until 1 AM", color: "bg-cream/10 text-cream" },
  { icon: DollarSign, text: businessData.priceRange, color: "bg-cream/10 text-cream" },
];

export default function Hero() {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal pt-16 sm:pt-20">
      <img
        src={images.hero}
        alt="Cavalo Nero restaurant interior"
        onLoad={() => setImgLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${imgLoaded ? "opacity-40" : "opacity-0"}`}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal/90" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/50" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-gold/15 border border-gold/30 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 sm:mb-8">
            <Star size={14} className="text-gold fill-gold" />
            <span className="text-gold text-xs sm:text-sm font-medium">Rated {businessData.rating} by {businessData.totalReviews} customers</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight mb-4 sm:mb-6 drop-shadow-lg">
            Highly rated cosy dining{" "}
            <span className="text-gold">in Meknes.</span>
          </h1>

          <p className="text-cream/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed drop-shadow">
            Enjoy halal food, small plates, desserts, lunch, dinner, and late-night table service at one of Meknes' highly rated local restaurants.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10"
        >
          {badges.map((badge, i) => (
            <span key={i} className={`inline-flex items-center gap-1.5 ${badge.color} backdrop-blur-sm rounded-full px-3 py-1.5 text-xs sm:text-sm font-medium`}>
              <badge.icon size={14} className={badge.color.includes("gold") ? "fill-gold" : ""} />
              {badge.text}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href="#reservations"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-charcoal px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base transition-all hover:shadow-xl hover:shadow-gold/20 hover:scale-105"
          >
            <CalendarDays size={18} />
            Reserve a Table
          </a>
          <a
            href={businessData.contact.phoneHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-gold/50 text-gold hover:bg-gold/10 backdrop-blur-sm px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base transition-all hover:border-gold"
          >
            <Phone size={18} />
            Call Now
          </a>
          <a
            href="#menu"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-cream/20 text-cream/70 hover:text-cream hover:border-cream/40 backdrop-blur-sm px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base transition-all"
          >
            <UtensilsCrossed size={18} />
            View Menu
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent" />
    </section>
  );
}
