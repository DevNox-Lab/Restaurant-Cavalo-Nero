import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Check } from "lucide-react";

const diningPreferences = [
  "Quiet table",
  "Family table",
  "Group table",
  "Late-night table",
];

export default function ReservationSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    preference: "Quiet table",
    request: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="reservations" className="py-16 sm:py-24 bg-cream-dark">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-block text-gold text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3">Book Your Visit</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Reserve a Table
          </h2>
          <p className="text-charcoal/60 text-base sm:text-lg max-w-xl mx-auto">
            Dinner and late evening hours can get busy — reserve ahead for a smoother visit.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-charcoal/5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-sm transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="+212..."
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-sm transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Date</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-sm transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Time</label>
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-sm transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Number of Guests</label>
              <select
                name="guests"
                value={form.guests}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-sm transition-all"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Dining Preference</label>
              <select
                name="preference"
                value={form.preference}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-sm transition-all"
              >
                {diningPreferences.map((pref) => (
                  <option key={pref} value={pref}>{pref}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 sm:mt-5">
            <label className="block text-sm font-medium text-charcoal/70 mb-1.5">Special Request</label>
            <textarea
              name="request"
              value={form.request}
              onChange={handleChange}
              rows="3"
              placeholder="Any dietary needs, celebrations, or seating requests..."
              className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-sm transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-6 inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-charcoal px-8 py-4 rounded-xl font-semibold text-base transition-all hover:shadow-xl hover:shadow-gold/20 disabled:opacity-50"
            disabled={submitted}
          >
            {submitted ? (
              <>
                <Check size={20} />
                Reservation Confirmed!
              </>
            ) : (
              <>
                <CalendarDays size={20} />
                Confirm Reservation
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
