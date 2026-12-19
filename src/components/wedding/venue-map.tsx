import Image from 'next/image';

import { WEDDING, WeddingPlace } from '@/data/wedding';

const ZOOM = 16;
const TILE_SIZE = 256;
const VIEW = { width: 960, height: 560 };
const WORLD_SIZE = TILE_SIZE * 2 ** ZOOM;

function project({ lat, lon }: WeddingPlace['coordinates']) {
  const latRad = (lat * Math.PI) / 180;
  return {
    x: ((lon + 180) / 360) * WORLD_SIZE,
    y:
      ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) *
      WORLD_SIZE,
  };
}

function range(from: number, to: number) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

export default function VenueMap() {
  const { places } = WEDDING.venue;
  const points = places.map((place) => project(place.coordinates));
  const center = {
    x: points.reduce((sum, p) => sum + p.x, 0) / points.length,
    y: points.reduce((sum, p) => sum + p.y, 0) / points.length,
  };
  const origin = {
    x: center.x - VIEW.width / 2,
    y: center.y - VIEW.height / 2,
  };
  const tilesX = range(
    Math.floor(origin.x / TILE_SIZE),
    Math.floor((origin.x + VIEW.width) / TILE_SIZE),
  );
  const tilesY = range(
    Math.floor(origin.y / TILE_SIZE),
    Math.floor((origin.y + VIEW.height) / TILE_SIZE),
  );

  return (
    <div>
      <p className="text-wedding-muted mb-8 tracking-[0.2em] uppercase">
        {WEDDING.venue.town}
      </p>

      <div
        className="border-wedding-line relative h-[420px] w-full overflow-hidden border md:h-[460px]"
        role="img"
        aria-label={`Mapa — ${places.map((place) => `${place.label}: ${place.description}`).join(', ')}`}
      >
        <div
          className="absolute top-1/2 left-1/2"
          style={{
            width: VIEW.width,
            height: VIEW.height,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="absolute inset-0 opacity-80 saturate-50 sepia-[.25]">
            {tilesX.flatMap((tx) =>
              tilesY.map((ty) => (
                <Image
                  key={`${tx}-${ty}`}
                  src={`https://tile.openstreetmap.org/${ZOOM}/${tx}/${ty}.png`}
                  alt=""
                  width={TILE_SIZE}
                  height={TILE_SIZE}
                  className="absolute max-w-none"
                  style={{
                    left: tx * TILE_SIZE - origin.x,
                    top: ty * TILE_SIZE - origin.y,
                  }}
                />
              )),
            )}
          </div>

          {places.map((place, index) => (
            <a
              key={place.id}
              href={place.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`${place.label} — otvoriť v Mapy.com`}
              className={`${place.markerClassName} text-wedding-paper absolute flex h-9 w-9 items-center justify-center rounded-full rounded-br-none border-2 border-white text-base shadow-md`}
              style={{
                left: points[index].x - origin.x,
                top: points[index].y - origin.y,
                transform: 'translate(-50%, -125%) rotate(45deg)',
              }}
            >
              <span style={{ transform: 'rotate(-45deg)' }}>{index + 1}</span>
            </a>
          ))}
        </div>

        <p className="absolute right-1 bottom-1 bg-white/80 px-1 font-sans text-[10px] text-gray-600">
          ©{' '}
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            OpenStreetMap
          </a>
        </p>
      </div>

      <ul className="mt-8 flex flex-col gap-5 text-left sm:flex-row sm:justify-center sm:gap-12">
        {places.map((place, index) => (
          <li key={place.id} className="flex items-start gap-3">
            <span
              className={`${place.markerClassName} text-wedding-paper mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm`}
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div>
              <p className="text-xl">{place.label}</p>
              <p className="text-wedding-muted">{place.description}</p>
              <a
                href={place.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-wedding-muted hover:text-wedding-ink text-xs tracking-[0.2em] uppercase underline underline-offset-4"
              >
                Navigovať
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
