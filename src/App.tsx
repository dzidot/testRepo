import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StateExplorer } from './components/StateExplorer';
import {
  PackagesShowcase,
  type TravelPackage,
} from './components/PackagesShowcase';
import { PackageModal } from './components/PackageModal';
import { PhilosophySection } from './components/PhilosophySection';
import { FieldJournalSection } from './components/FieldJournalSection';
import {
  TravelGuidesAndBuilder,
  type TripPrefill,
} from './components/TravelGuidesAndBuilder';
import { TravelerStories } from './components/TravelerStories';
import { AboutAndNewsletter } from './components/AboutAndNewsletter';
import { Footer } from './components/Footer';
import { RouteTrailDivider } from './components/RouteTrailDivider';

export default function App() {
  const [selectedState, setSelectedState] = useState<string>('All');
  const [selectedVibe, setSelectedVibe] = useState<string>('All Vibes');
  const [activePackage, setActivePackage] = useState<TravelPackage | null>(null);
  const [tripPrefill, setTripPrefill] = useState<TripPrefill | null>(null);

  const scrollToSection = useCallback((href: string) => {
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const id = href.replace(/^#/, '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleQuickSearch = useCallback(
    (state: string, vibe: string) => {
      setSelectedState(state);
      setSelectedVibe(vibe);
      setTimeout(() => scrollToSection('#packages'), 60);
    },
    [scrollToSection]
  );

  const handleSelectStateAndScroll = useCallback(
    (stateName: string) => {
      setSelectedState(stateName);
      setSelectedVibe('All Vibes');
      setTimeout(() => scrollToSection('#packages'), 60);
    },
    [scrollToSection]
  );

  const handleRequestSecondaryRegion = useCallback(
    (regionName: string) => {
      setTripPrefill({
        states: [regionName],
        vibe: 'Mix of Everything',
        notes: `Interested in a bespoke add-on circuit covering ${regionName}.`,
        timestamp: Date.now(),
      });
      setTimeout(() => scrollToSection('#custom-trip'), 60);
    },
    [scrollToSection]
  );

  const handleRequestPackage = useCallback(
    (pkg: TravelPackage) => {
      setActivePackage(null);
      setTripPrefill({
        states: [pkg.state],
        vibe: pkg.vibes[0] || 'Mix of Everything',
        notes: `Requesting dates & details for "${pkg.title}" (${pkg.duration}, starting ₹${pkg.price.toLocaleString('en-IN')}/person).`,
        timestamp: Date.now(),
      });
      setTimeout(() => scrollToSection('#custom-trip'), 160);
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="linen-grain relative min-h-screen bg-[#ECE3D3] text-[#2B2B2B]">
        {/* Subtle fixed paper-grain noise overlay (3-4% opacity, pointer-events-none) */}
        <div
          aria-hidden="true"
          className="paper-noise pointer-events-none fixed inset-0 z-30 opacity-80"
        />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar onNavigate={scrollToSection} />

          <main className="flex-1">
            <HeroSection onQuickSearch={handleQuickSearch} />

            <RouteTrailDivider variant="gentle" label="01 · Four Southern Regions" />

            <StateExplorer
              onSelectState={handleSelectStateAndScroll}
              onRequestSecondaryRegion={handleRequestSecondaryRegion}
            />

            <RouteTrailDivider variant="loop" label="02 · Hidden Routes" />

            <PackagesShowcase
              selectedState={selectedState}
              selectedVibe={selectedVibe}
              onChangeState={setSelectedState}
              onChangeVibe={setSelectedVibe}
              onOpenPackage={setActivePackage}
            />

            <RouteTrailDivider variant="dip" />

            <PhilosophySection />

            <RouteTrailDivider variant="gentle" label="03 · Field Notes" />

            <FieldJournalSection onOpenPackage={setActivePackage} />

            <RouteTrailDivider variant="loop" label="04 · Plan & Pack" />

            <TravelGuidesAndBuilder tripPrefill={tripPrefill} />

            <RouteTrailDivider variant="gentle" />

            <TravelerStories />

            <RouteTrailDivider variant="dip" />

            <AboutAndNewsletter />
          </main>

          <Footer
            onNavigate={scrollToSection}
            onSelectState={handleSelectStateAndScroll}
          />
        </div>

        {/* Interactive Package Itinerary Modal */}
        <PackageModal
          pkg={activePackage}
          onClose={() => setActivePackage(null)}
          onRequestPackage={handleRequestPackage}
        />
      </div>
    </MotionConfig>
  );
}
