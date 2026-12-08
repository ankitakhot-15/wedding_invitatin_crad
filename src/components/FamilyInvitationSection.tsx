import React from 'react';
import { motion } from 'motion/react';
import type { WeddingData } from '../types/wedding';
import { BodhiLeaf, DharmaChakra, LotusDivider, SacredLotus } from './BuddhistMotifs';

interface FamilyInvitationProps {
  data: WeddingData;
}

export const FamilyInvitationSection: React.FC<FamilyInvitationProps> = ({ data }) => {
  return (
    <section
      id="family"
      className="w-full py-16 sm:py-24 px-4 sm:px-10 lg:px-16 royal-navy-canvas border-b border-[#D8B568]/40 text-[#FFFFFF]"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="heirloom-frame-dark rounded-2xl bg-[#123B70]/75 backdrop-blur-sm px-6 py-10 sm:px-12 sm:py-14"
        >
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <SacredLotus className="w-8 h-6" tone="sky" />
              <DharmaChakra className="w-10 h-10" />
              <SacredLotus className="w-8 h-6" tone="gold" />
            </div>

            <p className="mt-4 text-xs tracking-[0.26em] uppercase text-[#8DBCE5] font-medium">
              Family Invitation · निमंत्रक परिवार
            </p>
            <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#FFFFFF]">
              {data.marathiInviteHeading}
            </h2>
            <LotusDivider className="mt-4" dark />

            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#EAF3FA] font-medium">
              {data.marathiInviteBody}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Bride's Family */}
            <div className="rounded-xl border border-[#D8B568]/65 bg-[#071B49]/80 p-6 sm:p-7 text-center shadow-[0_8px_24px_rgba(3,10,30,0.35)]">
              <BodhiLeaf className="w-7 h-7 mx-auto text-[#D8B568]" />
              <p className="mt-2 text-[11px] tracking-[0.22em] uppercase text-[#8DBCE5]">
                {data.brideFamily.title}
              </p>
              <h3 className="mt-2 font-display-serif text-2xl font-semibold text-[#FFFFFF]">
                {data.brideFamily.parentsNames}
              </h3>
              <div className="my-3 gold-divider" aria-hidden="true" />
              <p className="text-sm text-[#EAF3FA] leading-relaxed">
                {data.brideFamily.grandparentsLine}
              </p>
              {data.brideFamily.eldersAndSiblings && (
                <p className="mt-2 text-xs text-[#8DBCE5]">
                  {data.brideFamily.eldersAndSiblings}
                </p>
              )}
              <p className="mt-3 text-xs font-medium text-[#D8B568]">
                {data.brideFamily.residenceLine}
              </p>
            </div>

            {/* Groom's Family */}
            <div className="rounded-xl border border-[#D8B568]/65 bg-[#071B49]/80 p-6 sm:p-7 text-center shadow-[0_8px_24px_rgba(3,10,30,0.35)]">
              <BodhiLeaf className="w-7 h-7 mx-auto text-[#D8B568]" />
              <p className="mt-2 text-[11px] tracking-[0.22em] uppercase text-[#8DBCE5]">
                {data.groomFamily.title}
              </p>
              <h3 className="mt-2 font-display-serif text-2xl font-semibold text-[#FFFFFF]">
                {data.groomFamily.parentsNames}
              </h3>
              <div className="my-3 gold-divider" aria-hidden="true" />
              <p className="text-sm text-[#EAF3FA] leading-relaxed">
                {data.groomFamily.grandparentsLine}
              </p>
              {data.groomFamily.eldersAndSiblings && (
                <p className="mt-2 text-xs text-[#8DBCE5]">
                  {data.groomFamily.eldersAndSiblings}
                </p>
              )}
              <p className="mt-3 text-xs font-medium text-[#D8B568]">
                {data.groomFamily.residenceLine}
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#D8B568]/40 text-center">
            <p className="font-display-serif italic text-lg sm:text-xl text-[#D8B568]">
              {data.eldersBlessingsLine}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
