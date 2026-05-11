import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, Tag } from "lucide-react";
import { menuItems } from "../data/businessData";
import { menuImageMap } from "../data/images";

const categories = ["All", "Small Plates", "Halal Plates", "Lunch", "Dinner", "Desserts", "Drinks", "Late Night"];

const labelColors = {
  Signature: "bg-gold/20 text-gold-dark",
  Halal: "bg-green-100 text-green-700",
  Popular: "bg-amber-100 text-amber-700",
  Dessert: "bg-pink-100 text-pink-700",
  "Late Night": "bg-purple-100 text-purple-700",
  Family: "bg-blue-100 text-blue-700",
};

function MenuCard({ item }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const imgSrc = menuImageMap[item.id];

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-charcoal/5 hover:border-gold/30 hover:shadow-lg transition-all group">
      <div className="relative h-44 sm:h-48 overflow-hidden bg-cream-dark">
        <img
          src={imgSrc}
          alt={item.name}
          onLoad={() => setImgLoaded(true)}
          loading="lazy"
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
        />
        {!imgLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-cream-dark to-charcoal/10 animate-pulse" />
        )}
        <div className="absolute top-3 right-3">
          <span className="bg-charcoal/80 backdrop-blur-sm text-cream font-heading font-bold text-sm px-3 py-1 rounded-full">
            {item.price}<span className="text-xs text-cream/60 ml-0.5">MAD</span>
          </span>
        </div>
        {item.labels.length > 0 && (
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
            {item.labels.map((label) => (
              <span
                key={label}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium backdrop-blur-sm ${labelColors[label] || "bg-gray-100 text-gray-600"}`}
              >
                <Tag size={10} />
                {label}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="p-4 sm:p-5">
        <h3 className="font-heading text-base sm:text-lg font-semibold text-charcoal group-hover:text-brown-light transition-colors">
          {item.name}
        </h3>
        <p className="text-charcoal/50 text-xs sm:text-sm mt-1 line-clamp-2">{item.description}</p>
        <button className="w-full mt-3 inline-flex items-center justify-center gap-1.5 bg-charcoal/5 hover:bg-gold hover:text-charcoal text-charcoal/60 rounded-xl py-2.5 text-sm font-medium transition-all">
          <Plus size={16} />
          Add to Order
        </button>
      </div>
    </div>
  );
}

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-16 sm:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-block text-gold text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3">Our Offerings</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Digital Menu
          </h2>
          <p className="text-charcoal/60 text-base sm:text-lg max-w-2xl mx-auto">
            From small plates to late-night dining — explore our full menu.
          </p>
        </motion.div>

        <div className="mb-8">
          <div className="relative max-w-md mx-auto mb-6">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-charcoal/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-sm transition-all"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-charcoal text-cream shadow-lg"
                    : "bg-white text-charcoal/60 hover:text-charcoal border border-charcoal/10 hover:border-charcoal/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + searchQuery}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-charcoal/40">
            <p className="text-lg">No items found. Try a different search or category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
