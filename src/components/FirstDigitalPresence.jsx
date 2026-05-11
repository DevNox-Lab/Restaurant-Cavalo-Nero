import { useState } from "react";
import { motion } from "framer-motion";
import { Globe, Share2, Star, Phone, MapPin, Moon } from "lucide-react";
import { images } from "../data/images";

const cards = [
  {
    icon: Globe,
    title: "No Website Found",
    description: "Customers searching online have no dedicated page to learn about the restaurant.",
    accent: "from-red-500/20 to-red-900/10",
    iconColor: "text-red-400",
  },
  {
    icon: Share2,
    title: "No Social Media Found",
    description: "No Facebook, Instagram, or social profiles to engage with potential visitors.",
    accent: "from-red-500/20 to-red-900/10",
    iconColor: "text-red-400",
  },
  {
    icon: Star,
    title: "Strong 4.9 Rating",
    description: "56 five-star reviews prove customers love the experience — but discovery is limited.",
    accent: "from-gold/20 to-gold-dark/10",
    iconColor: "text-gold",
  },
  {
    icon: Phone,
    title: "Direct Call Funnel",
    description: "A website with a prominent call button turns online visitors into real phone calls.",
    accent: "from-green-500/20 to-green-900/10",
    iconColor: "text-green-400",
  },
  {
    icon: MapPin,
    title: "Directions Funnel",
    description: "Embedded maps and one-tap directions guide new customers straight to the door.",
    accent: "from-blue-500/20 to-blue-900/10",
    iconColor: "text-blue-400",
  },
  {
    icon: Moon,
    title: "Late-Night Visibility",
    description: "Being open until 1 AM is a rare advantage — a website makes it discoverable at night.",
    accent: "from-purple-500/20 to-purple-900/10",
    iconColor: "text-purple-400",
  },
];

export default function FirstDigitalPresence() {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section className="py-16 sm:py-24 bg-cream relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={images.ambiance.interior}
          alt=""
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ${imgLoaded ? "opacity-[0.04]" : "opacity-0"}`}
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
          <span className="inline-block text-gold text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3">Digital Opportunity</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-4 sm:mb-6">
            First Digital Presence
          </h2>
          <p className="text-charcoal/60 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Cavalo Nero already has strong customer trust, but no website or social media presence. A simple website can make the restaurant easier to find, easier to call, and easier to visit.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative group bg-white/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-charcoal/5 hover:border-gold/30 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${card.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className="relative">
                <div className={`w-12 h-12 rounded-xl bg-charcoal/5 flex items-center justify-center mb-4 ${card.iconColor}`}>
                  <card.icon size={24} />
                </div>
                <h3 className="font-heading text-lg sm:text-xl font-semibold text-charcoal mb-2">{card.title}</h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
