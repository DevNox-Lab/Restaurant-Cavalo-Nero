import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Baby, UtensilsCrossed, Heart, DollarSign, Armchair } from "lucide-react";
import { images } from "../data/images";

const highlights = [
  { icon: Users, title: "Groups Welcome", desc: "Comfortable seating for groups of all sizes" },
  { icon: Baby, title: "Good for Kids", desc: "Family-friendly menu and atmosphere" },
  { icon: UtensilsCrossed, title: "Table Service", desc: "Attentive service for every table" },
  { icon: Heart, title: "Halal Food", desc: "Fully halal menu for the whole family" },
  { icon: DollarSign, title: "Affordable", desc: "MAD 50–100 price range fits any budget" },
  { icon: Armchair, title: "Cosy Dining", desc: "Warm, quiet, and welcoming space" },
];

export default function FamilyGroupSection() {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section className="py-16 sm:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="order-2 lg:order-1"
          >
            <div className="rounded-3xl overflow-hidden shadow-xl border border-charcoal/5">
              <div className="relative aspect-[4/5] sm:aspect-[3/4] bg-cream-dark">
                <img
                  src={images.familyDining}
                  alt="Family dining atmosphere"
                  onLoad={() => setImgLoaded(true)}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-opacity duration-700 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
                />
                {!imgLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-br from-cream-dark to-charcoal/10 animate-pulse" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Heart size={16} className="text-gold fill-gold" />
                    <span className="text-gold text-sm font-semibold">For Everyone</span>
                  </div>
                  <p className="text-cream/80 text-sm">Families, groups, and solo diners — all welcome.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="order-1 lg:order-2"
          >
            <span className="inline-block text-gold text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3">For Everyone</span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-4 sm:mb-6">
              Family & Group <span className="text-brown-light">Dining</span>
            </h2>
            <p className="text-charcoal/60 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
              Whether it's a family dinner, a gathering with friends, or a quiet solo meal — Cavalo Nero welcomes everyone.
              Halal food, table service, affordable prices, and a cosy atmosphere make it easy to plan your visit.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                  className="bg-white rounded-xl p-3 sm:p-4 border border-charcoal/5 hover:border-gold/30 hover:shadow-md transition-all"
                >
                  <item.icon size={22} className="text-gold mb-2" />
                  <h3 className="font-heading text-sm font-semibold text-charcoal mb-0.5">{item.title}</h3>
                  <p className="text-charcoal/50 text-xs leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <a
              href="#reservations"
              className="inline-flex items-center gap-2 bg-charcoal hover:bg-brown text-cream px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base transition-all hover:shadow-xl hover:scale-105"
            >
              <Users size={18} />
              Plan a Group Visit
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
