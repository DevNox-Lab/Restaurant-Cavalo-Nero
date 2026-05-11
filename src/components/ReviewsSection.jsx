import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { businessData, placeholderReviews } from "../data/businessData";
import { images } from "../data/images";

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < rating ? "text-gold fill-gold" : "text-charcoal/20"}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [bgLoaded, setBgLoaded] = useState(false);

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-cream-dark relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={images.ambiance.cosy}
          alt=""
          onLoad={() => setBgLoaded(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ${bgLoaded ? "opacity-[0.06]" : "opacity-0"}`}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-gold text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3">Customer Voice</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-4">
            What Customers Say
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6">
            <div className="text-center">
              <div className="font-heading text-4xl sm:text-5xl font-bold text-charcoal">{businessData.rating}</div>
              <StarRating rating={5} />
              <div className="text-charcoal/50 text-sm mt-1">{businessData.totalReviews} reviews</div>
            </div>
            <div className="hidden sm:block w-px h-16 bg-charcoal/10" />
            <div className="flex gap-3 sm:gap-4 text-center">
              <div>
                <div className="font-heading text-2xl sm:text-3xl font-bold text-gold">{businessData.reviewDistribution[5]}</div>
                <div className="text-charcoal/50 text-xs sm:text-sm">Five-Star</div>
              </div>
              <div>
                <div className="font-heading text-2xl sm:text-3xl font-bold text-green-600">{businessData.reviewDistribution[1]}</div>
                <div className="text-charcoal/50 text-xs sm:text-sm">One-Star</div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {placeholderReviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-charcoal/5 hover:shadow-lg transition-all relative"
            >
              <Quote size={32} className="text-gold/20 absolute top-4 right-4" />
              <StarRating rating={review.rating} />
              <p className="text-charcoal/70 text-sm sm:text-base leading-relaxed mt-4 mb-5">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center shadow-md">
                  <span className="text-charcoal font-bold text-sm">{review.name.charAt(0)}</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-charcoal">{review.name}</div>
                  <div className="text-xs text-charcoal/40">{review.date}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
