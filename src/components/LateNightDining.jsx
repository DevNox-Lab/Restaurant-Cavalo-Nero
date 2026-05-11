import { useState } from "react";
import { motion } from "framer-motion";
import { Moon, Clock, UtensilsCrossed, Cake, Users, Volume2 } from "lucide-react";
import { images } from "../data/images";

const highlights = [
  { icon: Clock, text: "Open daily until 1 AM" },
  { icon: UtensilsCrossed, text: "Full dinner service" },
  { icon: Moon, text: "Late-night table service" },
  { icon: Cake, text: "Desserts & small plates" },
  { icon: Users, text: "Groups welcome" },
  { icon: Volume2, text: "Quiet & cosy atmosphere" },
];

export default function LateNightDining() {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section className="py-16 sm:py-24 bg-charcoal relative overflow-hidden">
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-gold/20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block text-gold text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3">Key Differentiator</span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-cream mb-4 sm:mb-6">
              Late-Night Dining <span className="text-gold">Until 1 AM</span>
            </h2>
            <p className="text-cream/60 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
              While most restaurants close early, Cavalo Nero stays open until 1 AM every night.
              Enjoy dinner, desserts, small plates, and full table service in a quiet, cosy atmosphere — perfect for late evenings.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {highlights.map((item, i) => (
                <div
                  key={i}
                  className="bg-charcoal-light/60 border border-gold/10 rounded-xl p-3 sm:p-4 flex items-center gap-2 hover:border-gold/30 transition-colors"
                >
                  <item.icon size={18} className="text-gold shrink-0" />
                  <span className="text-cream/80 text-xs sm:text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            <a
              href="#reservations"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-charcoal px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base transition-all hover:shadow-xl hover:shadow-gold/20 hover:scale-105"
            >
              <Moon size={18} />
              Plan a Late-Night Visit
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-black/30 border border-gold/10">
              <div className="relative aspect-[4/5] sm:aspect-[3/4] bg-charcoal-light">
                <img
                  src={images.lateNight}
                  alt="Late night dining atmosphere"
                  onLoad={() => setImgLoaded(true)}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-opacity duration-700 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
                />
                {!imgLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-br from-charcoal-light to-brown/30 animate-pulse" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Moon size={16} className="text-gold" />
                    <span className="text-gold text-sm font-semibold">Late-Night Service</span>
                  </div>
                  <p className="text-cream/80 text-sm">Full menu available until 1 AM, every night.</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gold/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
