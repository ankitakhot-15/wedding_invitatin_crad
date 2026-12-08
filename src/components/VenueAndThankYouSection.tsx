import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import type { WeddingData } from '../types/wedding';
import {
  BuddhistMandala,
  DharmaChakra,
  LotusDivider,
  SacredLotus,
} from './BuddhistMotifs';

interface VenueAndThankYouProps {
  data: WeddingData;
}

export const VenueAndThankYouSection: React.FC<VenueAndThankYouProps> = ({
  data,
}) => {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    data.mapEmbedQuery || data.venueAddress
  )}`;

  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    data.mapEmbedQuery || data.venueAddress
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
      {/* 1. Venue & Location + Couple Keepsake — Light Ice Blue Band */}
      <section id="venue" className="w-full py-16 sm:py-24 px-4 sm:px-10 lg:px-16 vihara-paper">
        <div className="mx-auto w-full max-w-7xl">
          <div className="text-center">
            <p className="text-xs tracking-[0.26em] uppercase text-[#8A651A] font-medium">
              Celebrate With Us in {data.city}
            </p>
            <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#071B49]">
              Venue &amp; Location
            </h2>
            <LotusDivider className="mt-4" />
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Left Card: Venue Info + Map + Directions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-between rounded-2xl border border-[#D8B568]/75 bg-[#FFFFFF] overflow-hidden shadow-[0_14px_38px_rgba(7,27,73,0.12)]"
            >
              <div>
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-gradient-to-br from-[#071B49] to-[#123B70]">
                  <img
                    src={data.venueImage}
                    alt={`${data.venueName}, ${data.venueAddress}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#040E2B]/90 via-[#071B49]/35 to-transparent"
                  />
                  <div className="absolute bottom-4 left-5 right-5 text-[#FFFFFF]">
                    <p className="text-[11px] tracking-[0.22em] uppercase text-[#D8B568]">
                      Wedding Celebrations Held At
                    </p>
                    <h3 className="mt-0.5 font-display-serif text-2xl sm:text-3xl font-semibold">
                      {data.venueName}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#8A651A] font-semibold">
                      Wedding Venue
                    </p>
                    <p className="mt-0.5 font-display-serif text-xl font-semibold text-[#071B49]">
                      {data.venueName}
                    </p>
                    <p className="text-sm text-[#123B70] mt-0.5">{data.venueAddress}</p>
                  </div>

                  <div className="gold-divider" aria-hidden="true" />

                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#8A651A] font-semibold">
                      Family Residence (Pre-Wedding Gatherings)
                    </p>
                    <p className="text-sm font-medium text-[#071B49] mt-0.5">
                      {data.homeGatheringAddress}
                    </p>
                  </div>

                  <div className="gold-divider" aria-hidden="true" />

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#8A651A] font-semibold">
                        Wedding Day
                      </p>
                      <p className="mt-0.5 font-medium text-[#071B49]">
                        {data.weddingDayDisplay}, {data.weddingDateDisplay}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#8A651A] font-semibold">
                        Ceremony Time
                      </p>
                      <p className="mt-0.5 font-medium text-[#071B49] tabular-nums">
                        {data.ceremonyTimeDisplay}
                      </p>
                    </div>
                  </div>

                  {/* Embedded Google Map */}
                  <div className="pt-2">
                    <div className="overflow-hidden rounded-xl border border-[#D8B568]/65 bg-[#EAF3FA] h-48 w-full">
                      <iframe
                        title={`${data.venueName} map`}
                        src={embedUrl}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-full w-full border-0"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-7 sm:px-8 flex flex-wrap gap-3">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#071B49] px-5 py-3 text-sm font-medium text-[#FFFFFF] hover:bg-[#123B70] transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 shrink-0 text-[#D8B568]" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={data.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D8B568] bg-[#EAF3FA] px-4 py-3 text-sm font-medium text-[#071B49] hover:bg-[#DCEAF7] transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 shrink-0 text-[#123B70]" aria-hidden="true" />
                  <span>Open Map</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* Right Card: Couple Portrait & Invitation Keepsake */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-[#D8B568]/75 bg-[#FFFFFF] overflow-hidden shadow-[0_14px_38px_rgba(7,27,73,0.12)]"
            >
              <div className="w-full">
                <div className="relative w-full aspect-[4/5] sm:aspect-[4/4.3] overflow-hidden bg-[#071B49]">
                  <img
                    src={data.coupleHeroImage}
                    alt={`${data.brideShortName} and ${data.groomShortName} wedding keepsake portrait`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[50%_22%]"
                  />
                </div>
                <div className="border-t border-[#D8B568]/45 px-6 pt-5 text-center">
                  <p className="font-display-serif italic text-3xl sm:text-4xl font-semibold text-[#071B49]">
                    {data.brideShortName} &amp; {data.groomShortName}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm tracking-[0.2em] uppercase text-[#8A651A] font-medium">
                    {data.weddingDateDisplay} · {data.city}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7 text-center">
                <p className="font-display-serif italic text-lg sm:text-xl text-[#071B49]">
                  “Your presence and warm blessings are the most precious gift for us.”
                </p>
                <p className="mt-2 text-xs tracking-[0.18em] uppercase text-[#8A651A] font-semibold">
                  With Warm Regards · {data.hostsPrimary}
                </p>
                <p className="mt-1 text-xs text-[#123B70]">{data.hostsSecondary}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Final Thank You Ending Screen & Closing Curtain Trigger — Royal Navy Blue Band */}
      <footer
        id="thank-you"
        className="relative w-full px-6 py-16 sm:py-24 text-center text-[#FFFFFF] overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #123B70 0%, #071B49 52%, #030D26 100%)',
        }}
      >
        {/* Glowing sky-blue & gold radial backdrop & Mandala */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(141, 188, 229, 0.24) 0%, rgba(216, 181, 104, 0.1) 42%, transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center text-[#8DBCE5]/14"
        >
          <BuddhistMandala className="w-[480px] h-[480px] animate-slow-spin-reverse" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mx-auto max-w-2xl flex flex-col items-center"
        >
          <div className="flex items-center justify-center gap-4">
            <SacredLotus className="w-10 h-8 animate-lotus-breathe" tone="sky" />
            <DharmaChakra className="w-16 h-16 animate-slow-spin drop-shadow-[0_0_22px_rgba(216,181,104,0.5)]" />
            <SacredLotus className="w-10 h-8 animate-lotus-breathe" tone="gold" />
          </div>

          <h2 className="mt-6 font-display-serif italic text-3xl sm:text-5xl font-semibold text-[#FFFFFF] leading-tight [text-wrap:balance]">
            {data.thankYouHeading}
          </h2>

          <LotusDivider className="my-6 w-full max-w-xs" dark />

          <p className="text-sm sm:text-base text-[#EAF3FA] max-w-xl leading-relaxed">
            {data.thankYouMessage}
          </p>

          <p className="mt-7 font-display-serif italic text-3xl font-semibold text-[#D8B568]">
            {data.brideShortName} &amp; {data.groomShortName}
          </p>
          <p className="mt-2 text-sm text-[#FFFFFF]">
            With Warm Regards — {data.hostsPrimary}
          </p>
          <p className="mt-1 text-xs tracking-[0.2em] uppercase text-[#8DBCE5]">
            {data.weddingDateDisplay} · {data.city}
          </p>
        </motion.div>
      </footer>
    </>
  );
};
