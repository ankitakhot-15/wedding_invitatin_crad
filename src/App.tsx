import React, { useCallback, useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import { DEFAULT_WEDDING_DATA } from './data/defaultWeddingData';
import type { CeremonyItem, WeddingData } from './types/wedding';
import { buddhistAudio } from './utils/buddhistAudio';
import { OpeningScreen } from './components/OpeningScreen';
import { ClosingCurtain } from './components/ClosingCurtain';
import { GoldenParticleCanvas } from './components/ParticleCanvases';
import { HeroSection } from './components/HeroSection';
import { CoupleAndDetailsSection } from './components/CoupleAndDetailsSection';
import { CeremonySection } from './components/CeremonySection';
import { CeremonyRevealModal } from './components/CeremonyRevealModal';
import { CountdownAndCelebrationSection } from './components/CountdownAndCelebrationSection';
import { GallerySection } from './components/GallerySection';
import { FamilyInvitationSection } from './components/FamilyInvitationSection';
import { VenueAndThankYouSection } from './components/VenueAndThankYouSection';

export default function App() {
  const [weddingData, setWeddingData] = useState<WeddingData>(DEFAULT_WEDDING_DATA);
  const [doorOpen, setDoorOpen] = useState(false);
  const [doorSwinging, setDoorSwinging] = useState(false);
  const [closingCurtain, setClosingCurtain] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const [musicOn, setMusicOn] = useState(false);
  const [selectedCeremony, setSelectedCeremony] = useState<CeremonyItem | null>(null);
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});

  // Fetch dynamic wedding configuration from Express API
  useEffect(() => {
    fetch('/api/wedding')
      .then((res) => (res.ok ? res.json() : null))
      .then((json: WeddingData | null) => {
        if (json && json.brideShortName) {
          setWeddingData(json);
        }
      })
      .catch(() => {});
  }, []);

  // Sync theme CSS custom properties, document title & fixed background track
  useEffect(() => {
    document.title = `${weddingData.brideShortName} & ${weddingData.groomShortName} — Royal Buddhist Wedding Invitation`;
    const root = document.documentElement;
    root.style.setProperty('--royal-navy', weddingData.theme.primaryMaroon || '#071B49');
    root.style.setProperty('--sky-blue', weddingData.theme.saffronAccent || '#8DBCE5');
    root.style.setProperty('--gold-antique', weddingData.theme.antiqueGold || '#D8B568');
    root.style.setProperty('--pure-white', weddingData.theme.warmIvory || '#FFFFFF');
    root.style.setProperty('--ice-blue', weddingData.theme.softCream || '#EAF3FA');
    root.style.setProperty('--deep-blue', weddingData.theme.deepBrown || '#123B70');

    buddhistAudio.configure({
      mode: weddingData.music.sourceType,
      customUrl: weddingData.music.customAudioUrl,
      volume: weddingData.music.volume,
    });
  }, [weddingData]);

  // Pause audio gently when tab is hidden, resume only if invitation is open and not closed
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) {
        buddhistAudio.stop(false);
      } else if (musicOn && doorOpen && !closingCurtain) {
        buddhistAudio.start(false);
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [musicOn, doorOpen, closingCurtain]);

  useEffect(() => {
    return () => {
      buddhistAudio.stop(true);
    };
  }, []);

  const handleStartOpening = () => {
    setDoorSwinging(true);
    setClosingCurtain(false);
    setBurstKey((k) => k + 1);

    if (weddingData.music.enabled) {
      const started = buddhistAudio.start(true);
      if (started) {
        setMusicOn(true);
      }
    }
  };

  const handleOpenComplete = () => {
    setDoorOpen(true);
  };

  const handleCloseCurtain = useCallback(() => {
    // Immediately stop song when closing curtain closes
    buddhistAudio.stop(true);
    setMusicOn(false);
    setClosingCurtain(true);
  }, []);

  const handleStartReopening = useCallback(() => {
    setBurstKey((k) => k + 1);
    if (weddingData.music.enabled) {
      const started = buddhistAudio.start(true);
      if (started) {
        setMusicOn(true);
      }
    }
  }, [weddingData.music.enabled]);

  const handleReopenCurtain = useCallback(() => {
    setClosingCurtain(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Automatically close curtain & stop song after visitor reaches the Thank You end section
  useEffect(() => {
    if (!doorOpen || closingCurtain) return;

    let closeTimer: number | null = null;
    let armed = false;
    const armTimer = window.setTimeout(() => {
      armed = true;
    }, 900);

    const scheduleAutoClose = () => {
      if (closeTimer !== null) return;
      closeTimer = window.setTimeout(() => {
        closeTimer = null;
        const footerEl = document.getElementById('thank-you');
        const atBottom =
          window.scrollY > 300 &&
          window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 40;
        const footerRect = footerEl?.getBoundingClientRect();
        const footerWellInView =
          footerRect != null &&
          window.scrollY > 300 &&
          footerRect.top < window.innerHeight * 0.55 &&
          footerRect.bottom <= window.innerHeight + 60;

        if ((atBottom || footerWellInView) && !selectedCeremony) {
          handleCloseCurtain();
        }
      }, 2200);
    };

    const cancelAutoClose = () => {
      if (closeTimer !== null) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
    };

    const checkPosition = () => {
      if (!armed || selectedCeremony || window.scrollY <= 300) {
        cancelAutoClose();
        return;
      }
      const footerEl = document.getElementById('thank-you');
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 40;
      const footerRect = footerEl?.getBoundingClientRect();
      const footerWellInView =
        footerRect != null &&
        footerRect.top < window.innerHeight * 0.55 &&
        footerRect.bottom <= window.innerHeight + 60;

      if (atBottom || footerWellInView) {
        scheduleAutoClose();
      } else {
        cancelAutoClose();
      }
    };

    window.addEventListener('scroll', checkPosition, { passive: true });
    window.addEventListener('resize', checkPosition);

    return () => {
      window.clearTimeout(armTimer);
      cancelAutoClose();
      window.removeEventListener('scroll', checkPosition);
      window.removeEventListener('resize', checkPosition);
    };
  }, [doorOpen, closingCurtain, selectedCeremony, handleCloseCurtain]);

  const handleCelebrateBurst = useCallback(() => {
    setBurstKey((k) => k + 1);
  }, []);

  const handleCeremonyRevealed = useCallback((id: string) => {
    setRevealedMap((prev) => ({ ...prev, [id]: true }));
    setBurstKey((k) => k + 1);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen w-full bg-[#071B49] text-[#FFFFFF] overflow-x-clip">
      {/* Cinematic Opening Screen with Lord Gautam Buddha & Dr. Babasaheb Ambedkar HD transition */}
      <OpeningScreen
        isOpen={doorOpen}
        brideName={weddingData.brideShortName}
        groomName={weddingData.groomShortName}
        blessingLine={weddingData.blessingLine}
        doorsImage={weddingData.entranceDoorsImage}
        buddhaImage={weddingData.buddhaImage}
        ambedkarImage={weddingData.ambedkarImage}
        onStartOpening={handleStartOpening}
        onOpenComplete={handleOpenComplete}
      />

      {/* Closing Curtain at end of invitation — stops background song when closed */}
      <ClosingCurtain
        isClosed={closingCurtain}
        brideName={weddingData.brideShortName}
        groomName={weddingData.groomShortName}
        weddingDateDisplay={weddingData.weddingDateDisplay}
        city={weddingData.city}
        doorsImage={weddingData.entranceDoorsImage}
        onStartReopening={handleStartReopening}
        onReopen={handleReopenCurtain}
      />

      {/* Ambient Golden Particles & Floating Bodhi Leaves */}
      <GoldenParticleCanvas
        active={(doorSwinging || doorOpen) && !closingCurtain}
        burstKey={burstKey}
        enableParticles={weddingData.theme.enableGoldenParticles}
        enableLeaves={weddingData.theme.enableFloatingBodhi}
      />

      {/* Sticky 3-Zone Top Navigation Header */}
      <header
        className={`sticky top-0 z-30 w-full border-b border-[#D8B568]/40 bg-[#071B49]/95 backdrop-blur-md transition-opacity duration-500 ${
          doorOpen && !closingCurtain ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex w-full items-center justify-between gap-8 px-4 sm:px-8 lg:px-12 py-3">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#welcome"
            className="font-display-serif italic text-xl sm:text-2xl font-semibold tracking-tight text-[#D8B568] whitespace-nowrap shrink-0"
          >
            {weddingData.brideShortName} &amp; {weddingData.groomShortName}
          </a>

          {/* Zone 2: Single-line Nav Links */}
          <nav
            aria-label="Wedding sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#EAF3FA]"
          >
            <a
              href="#couple"
              className="hover:text-[#FFFFFF] hover:underline underline-offset-4 decoration-[#D8B568] transition-colors whitespace-nowrap shrink-0"
            >
              Couple
            </a>
            <a
              href="#ceremonies"
              className="hover:text-[#FFFFFF] hover:underline underline-offset-4 decoration-[#D8B568] transition-colors whitespace-nowrap shrink-0"
            >
              Ceremonies
            </a>
            <a
              href="#gallery"
              className="hover:text-[#FFFFFF] hover:underline underline-offset-4 decoration-[#D8B568] transition-colors whitespace-nowrap shrink-0"
            >
              Gallery
            </a>
            <a
              href="#family"
              className="hover:text-[#FFFFFF] hover:underline underline-offset-4 decoration-[#D8B568] transition-colors whitespace-nowrap shrink-0"
            >
              Family
            </a>
            <a
              href="#venue"
              className="hover:text-[#FFFFFF] hover:underline underline-offset-4 decoration-[#D8B568] transition-colors whitespace-nowrap shrink-0"
            >
              Venue
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <a
              href={weddingData.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#D8B568] px-4 py-2 text-xs sm:text-sm font-semibold text-[#071B49] hover:bg-[#E7CA85] transition-colors whitespace-nowrap shrink-0"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Venue Map</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Wedding Invitation Flow (Alternating Royal Navy Blue & Ice Blue sections) */}
      <main>
        <HeroSection
          data={weddingData}
          doorOpen={doorOpen}
          onScrollDown={() => scrollToSection('couple')}
        />

        <CoupleAndDetailsSection data={weddingData} />

        <CeremonySection
          data={weddingData}
          revealedMap={revealedMap}
          onSelectCeremony={(c) => setSelectedCeremony(c)}
        />

        <CountdownAndCelebrationSection
          data={weddingData}
          onCelebrateBurst={handleCelebrateBurst}
        />

        <GallerySection
          photos={weddingData.gallery}
          coupleNames={`${weddingData.brideShortName} & ${weddingData.groomShortName}`}
        />

        <FamilyInvitationSection data={weddingData} />

        <VenueAndThankYouSection data={weddingData} />
      </main>

      {/* Interactive Ceremony Reveal Modal with Animated Buddhist Ceremony Video */}
      <CeremonyRevealModal
        ceremony={selectedCeremony}
        weddingData={weddingData}
        onClose={() => setSelectedCeremony(null)}
        onRevealed={handleCeremonyRevealed}
      />
    </div>
  );
}
