import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";
import { businessData } from "../data/businessData";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Reservations", href: "#reservations" },
  { label: "Reviews", href: "#reviews" },
  { label: "Hours", href: "#hours" },
  { label: "Location", href: "#location" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal/95 backdrop-blur-md border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
              <span className="text-charcoal font-heading font-bold text-sm sm:text-lg">CN</span>
            </div>
            <span className="font-heading text-lg sm:text-xl font-semibold text-cream group-hover:text-gold transition-colors">
              {businessData.name}
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-cream/70 hover:text-gold transition-colors text-sm font-medium tracking-wide uppercase"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={businessData.contact.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-charcoal px-4 py-2 rounded-full text-sm font-semibold transition-all hover:shadow-lg hover:shadow-gold/20"
            >
              <Phone size={16} />
              Call Now
            </a>
            <a
              href={businessData.contact.phoneHref}
              className="sm:hidden inline-flex items-center justify-center w-10 h-10 bg-gold hover:bg-gold-dark text-charcoal rounded-full transition-all"
            >
              <Phone size={18} />
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-cream/70 hover:text-gold transition-colors p-1"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-charcoal border-t border-gold/20 overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-4 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-cream/70 hover:text-gold hover:bg-charcoal-light transition-colors py-3 px-3 rounded-lg text-sm font-medium tracking-wide uppercase"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
