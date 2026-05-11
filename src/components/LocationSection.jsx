import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Navigation, ExternalLink } from "lucide-react";
import { businessData } from "../data/businessData";
import { images } from "../data/images";

export default function LocationSection() {
  const [mapImgLoaded, setMapImgLoaded] = useState(false);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${businessData.location.lat},${businessData.location.lng}`;
  const staticMapUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${businessData.location.lat},${businessData.location.lng}&zoom=15&size=800x600&scale=2&maptype=roadmap&markers=color:0xC8A96E%7C${businessData.location.lat},${businessData.location.lng}`;

  return (
    <section id="location" className="py-16 sm:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-block text-gold text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3">Find Us</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Location & Contact
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-6 sm:p-10 border border-charcoal/5 shadow-sm"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <MapPin size={22} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-charcoal mb-1">Address</h3>
                  <p className="text-charcoal/60 text-sm leading-relaxed">{businessData.location.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Phone size={22} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-charcoal mb-1">Phone</h3>
                  <a
                    href={businessData.contact.phoneHref}
                    className="text-gold hover:text-gold-dark font-medium text-sm transition-colors"
                  >
                    {businessData.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Navigation size={22} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-charcoal mb-1">Coordinates</h3>
                  <p className="text-charcoal/60 text-sm">
                    {businessData.location.lat}, {businessData.location.lng}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-charcoal hover:bg-brown text-cream px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:shadow-lg"
              >
                <Navigation size={16} />
                Open Directions
              </a>
              <a
                href={businessData.contact.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-charcoal px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:shadow-lg"
              >
                <Phone size={16} />
                Call Now
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="rounded-3xl overflow-hidden border border-charcoal/5 shadow-sm min-h-[300px] sm:min-h-[400px]"
          >
            <a
              href={businessData.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full h-full min-h-[300px] sm:min-h-[400px] relative group"
            >
              <img
                src={images.location}
                alt="Meknes, Morocco streetscape"
                onLoad={() => setMapImgLoaded(true)}
                loading="lazy"
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${mapImgLoaded ? "opacity-100" : "opacity-0"}`}
              />
              {!mapImgLoaded && (
                <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-brown animate-pulse" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-charcoal/20 group-hover:from-charcoal/90 transition-all" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-cream/90">
                <div className="bg-gold/90 rounded-full p-3 mb-4 shadow-lg group-hover:scale-110 transition-transform">
                  <MapPin size={28} className="text-charcoal" />
                </div>
                <div className="font-heading text-xl sm:text-2xl font-bold mb-1 drop-shadow-lg">Cavalo Nero</div>
                <div className="text-sm text-cream/70 mb-4">{businessData.location.city}, {businessData.location.country}</div>
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 group-hover:bg-gold/20 group-hover:border-gold/30 transition-all">
                  <ExternalLink size={14} />
                  Open in Google Maps
                </div>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
