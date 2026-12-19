import { Metadata } from 'next';

import ColorPalette from '@/components/wedding/color-palette';
import Countdown from '@/components/wedding/countdown';
import GiftsCard from '@/components/wedding/gifts-card';
import Heart from '@/components/wedding/heart';
import MountainHero from '@/components/wedding/mountain-hero';
import ProgramTimeline from '@/components/wedding/program-timeline';
import RsvpContacts from '@/components/wedding/rsvp-contacts';
import VenueMap from '@/components/wedding/venue-map';
import Verse from '@/components/wedding/verse';
import WeddingSection from '@/components/wedding/wedding-section';
import { WEDDING } from '@/data/wedding';

export const metadata: Metadata = {
  title: {
    absolute: `${WEDDING.bride} ♡ ${WEDDING.groom} — ${WEDDING.dateLabel}`,
  },
  description: `Pozvánka na svadbu — ${WEDDING.dateLabel}, ${WEDDING.venue.name}, ${WEDDING.venue.town}`,
  robots: { index: false, follow: false },
};

export default function WeddingPage() {
  return (
    <main>
      <header>
        <MountainHero />
        <div className="px-6 pt-4 pb-16 text-center">
          <h1 className="text-5xl leading-none tracking-[0.14em] uppercase md:text-7xl">
            <span className="block">{WEDDING.bride}</span>
            <Heart className="my-4 md:h-7 md:w-7" />
            <span className="block">{WEDDING.groom}</span>
          </h1>
          <p className="font-wedding-script mt-10 text-5xl md:text-6xl">
            {WEDDING.dateLabel}
          </p>
          <p className="mt-4 text-sm tracking-[0.25em] uppercase md:text-base">
            {WEDDING.timeLabel}
            <span className="block">
              {WEDDING.venue.name}, {WEDDING.venue.town}
            </span>
          </p>
          <div className="mt-10">
            <Countdown date={WEDDING.date} />
          </div>
          <a
            href="#rsvp"
            className="border-wedding-ink hover:bg-wedding-ink hover:text-wedding-paper mt-10 inline-block border px-6 py-3 text-sm tracking-[0.25em] uppercase transition-colors"
          >
            Potvrdiť účasť
          </a>
        </div>
      </header>

      <WeddingSection>
        <Verse lines={WEDDING.poem} />
      </WeddingSection>

      <WeddingSection label="Program dňa">
        <ProgramTimeline blocks={WEDDING.program} />
      </WeddingSection>

      <WeddingSection label="Miesto">
        <VenueMap />
      </WeddingSection>

      <WeddingSection label="Dress code" className="bg-wedding-paper-dark">
        <p className="mb-2 text-2xl">{WEDDING.dressCode.title}</p>
        <p className="text-wedding-muted mb-10 text-lg">
          {WEDDING.dressCode.text}
        </p>
        <ColorPalette colors={WEDDING.dressCode.palette} />
      </WeddingSection>

      <WeddingSection label="Dary">
        <GiftsCard lines={WEDDING.gifts} />
      </WeddingSection>

      <WeddingSection label="Ubytovanie">
        <p className="text-lg">{WEDDING.accommodation}</p>
      </WeddingSection>

      <WeddingSection id="rsvp" label="Potvrdenie účasti">
        <RsvpContacts
          deadline={WEDDING.rsvp.deadlineLabel}
          contacts={WEDDING.rsvp.contacts}
        />
        <Heart className="text-wedding-muted mt-16" />
      </WeddingSection>
    </main>
  );
}
