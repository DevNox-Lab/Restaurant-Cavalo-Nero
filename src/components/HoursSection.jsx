import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, CalendarDays, Star } from "lucide-react";
import { businessData } from "../data/businessData";
import { images } from "../data/images";

export default function HoursSection() {
  const [bgLoaded, setBgLoaded] = useState(false);

  return (
    <section id="hours" className="py-16 sm:py-24 bg-charcoal relative overflow-hidden">
      <img
        src={images.ambiance.evening}
        alt=""
        onLoad={() => setBgLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${bgLoaded ? "opacity-10" : "opacity-0"}`}
      />
      <div className="absolute inset-0 bg-charcoal/80" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-block text-gold text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3">Plan Your Visit</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-cream mb-4">
            Opening Hours
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-charcoal-light/60 backdrop-blur-sm border border-gold/15 rounded-3xl p-6 sm:p-10"
        >
          <div className="text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-3 bg-gold/10 rounded-2xl px-6 sm:px-8 py-4 sm:py-5">
              <Clock size={28} className="text-gold" />
              <div className="text-left">
                <div className="text-cream/50 text-xs uppercase tracking-wider">Open {businessData.hours.schedule}</div>
                <div className="font-heading text-2xl sm:text-3xl font-bold text-cream">
                  {businessData.hours.open} — {businessData.hours.close}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg sm:text-xl font-semibold text-cream text-center mb-5 sm:mb-6">
              <Star size={16} className="text-gold fill-gold inline mr-2" />
              Best Reservation Windows
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {businessData.peakTimes.map((peak, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 bg-charcoal/50 backdrop-blur-sm border border-gold/10 rounded-xl p-4 hover:border-gold/25 transition-colors"
                >
                  <CalendarDays size={20} className="text-gold shrink-0" />
                  <div>
                    <div className="text-cream font-medium text-sm">{peak.day}</div>
                    <div className="text-cream/50 text-xs">{peak.time} · {peak.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
