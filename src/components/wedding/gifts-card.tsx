import Verse from '@/components/wedding/verse';

const MOUNTAIN_CLIP =
  'polygon(0 22%, 8% 19%, 18% 21%, 30% 13%, 40% 15%, 52% 6%, 58% 9%, 66% 0, 72% 5%, 80% 4%, 88% 12%, 100% 18%, 100% 100%, 0 100%)';

export default function GiftsCard({ lines }: { lines: readonly string[] }) {
  return (
    <div
      className="bg-wedding-sand mx-auto max-w-lg px-6 pt-28 pb-12"
      style={{ clipPath: MOUNTAIN_CLIP }}
    >
      <Verse lines={lines} />
    </div>
  );
}
