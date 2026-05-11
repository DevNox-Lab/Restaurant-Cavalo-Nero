import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Phone, Navigation } from "lucide-react";
import { businessData } from "../data/businessData";
import { images } from "../data/images";

export default function FinalCTA() {
  const [imgLoaded, setImgLoaded] = useState(false);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${businessData.location.lat},${businessData.location.lng}`;

  return (
    <section className="relative overflow-hidden">
      <img
        src={images.finalCta}
        alt=""
        onLoad={() => setImgLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${imgLoaded ? "opacity-20" : "opacity-0"}`}
      />
      <div className="absolute inset-0 bg-charcoal/90" />

      <div className="relative py-16 sm:py-24">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/20 blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gold/70 text-xs sm:text-sm mb-4 sm:mb-6 italic max-w-xl mx-auto">
              "Give Cavalo Nero a digital home customers can find, trust, and contact."
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-cream mb-4 sm:mb-6">
              Reserve your table at{" "}
              <span className="text-gold">Cavalo Nero</span>{" "}
              today.
            </h2>
            <p className="text-cream/50 text-base sm:text-lg max-w-xl mx-auto mb-8 sm:mb-10">
              Open daily from 10 AM to 1 AM. Halal food, cosy atmosphere, and table service for everyone.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <a
                href="#reservations"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-charcoal px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base transition-all hover:shadow-xl hover:shadow-gold/20 hover:scale-105"
              >
                <CalendarDays size={18} />
                Reserve a Table
              </a>
              <a
                href={businessData.contact.phoneHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-gold/50 text-gold hover:bg-gold/10 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base transition-all hover:border-gold"
              >
                <Phone size={18} />
                Call Now
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-cream/20 text-cream/70 hover:text-cream hover:border-cream/40 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base transition-all"
              >
                <Navigation size={18} />
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20 pt-8 border-t border-cream/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-cream/30 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                <span className="text-charcoal font-bold text-[10px]">CN</span>
              </div>
              <span>Cavalo Nero — Meknes, Morocco</span>
            </div>
            <div>Sales demo — designed to showcase digital potential</div>
          </div>
        </div>
      </div>
    </section>
  );
}
