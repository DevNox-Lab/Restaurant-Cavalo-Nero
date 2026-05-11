import Header from "./components/Header";
import Hero from "./components/Hero";
import FirstDigitalPresence from "./components/FirstDigitalPresence";
import TrustStats from "./components/TrustStats";
import MenuSection from "./components/MenuSection";
import ReservationSection from "./components/ReservationSection";
import LateNightDining from "./components/LateNightDining";
import FamilyGroupSection from "./components/FamilyGroupSection";
import ReviewsSection from "./components/ReviewsSection";
import HoursSection from "./components/HoursSection";
import LocationSection from "./components/LocationSection";
import FinalCTA from "./components/FinalCTA";

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <Hero />
      <FirstDigitalPresence />
      <TrustStats />
      <MenuSection />
      <ReservationSection />
      <LateNightDining />
      <FamilyGroupSection />
      <ReviewsSection />
      <HoursSection />
      <LocationSection />
      <FinalCTA />
    </div>
  );
}
