import { useState } from "react";
import { motion } from "framer-motion";
import { Star, MessageSquare, ThumbsUp, ThumbsDown, DollarSign, Clock } from "lucide-react";
import { businessData } from "../data/businessData";
import { images } from "../data/images";

const stats = [
  { icon: Star, value: businessData.rating.toString(), label: "Rating", sub: "out of 5" },
  { icon: MessageSquare, value: businessData.totalReviews.toString(), label: "Reviews", sub: "total" },
  { icon: ThumbsUp, value: businessData.reviewDistribution[5].toString(), label: "Five-Star", sub: "reviews" },
  { icon: ThumbsDown, value: businessData.reviewDistribution[1].toString(), label: "One-Star", sub: "reviews" },
  { icon: DollarSign, value: "50–100", label: "Price Range", sub: "MAD" },
  { icon: Clock, value: "1 AM", label: "Open Until", sub: "daily" },
];

export default function TrustStats() {
  const [bgLoaded, setBgLoaded] = useState(false);

  return (
    <section className="py-16 sm:py-24 bg-charcoal relative overflow-hidden">
      <img
        src={images.ambiance.dining}
        alt=""
        onLoad={() => setBgLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${bgLoaded ? "opacity-10" : "opacity-0"}`}
      />
      <div className="absolute inset-0 bg-charcoal/85" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-gold text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3">Proven Trust</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-cream mb-4">
            Numbers That Speak
          </h2>
          <p className="text-cream/50 text-base sm:text-lg max-w-2xl mx-auto">
            Real ratings from real customers. Cavalo Nero's reputation is already built — it just needs to be seen.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="bg-charcoal-light/50 backdrop-blur-sm border border-gold/10 rounded-2xl p-5 sm:p-6 text-center hover:border-gold/30 transition-colors"
            >
              <stat.icon size={24} className="text-gold mx-auto mb-3" />
              <div className="font-heading text-2xl sm:text-3xl font-bold text-cream mb-1">{stat.value}</div>
              <div className="text-cream/70 text-sm font-medium">{stat.label}</div>
              <div className="text-cream/40 text-xs mt-0.5">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
