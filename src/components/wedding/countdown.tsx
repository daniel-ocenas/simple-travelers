'use client';

import { useEffect, useState } from 'react';

import useMounted from '@/hooks/use-mounted';

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

function remaining(target: number, now: number) {
  const diff = Math.max(0, target - now);
  return [
    { value: Math.floor(diff / DAY), label: 'dní' },
    { value: Math.floor((diff % DAY) / HOUR), label: 'hodín' },
    { value: Math.floor((diff % HOUR) / MINUTE), label: 'minút' },
  ];
}

export default function Countdown({ date }: { date: string }) {
  const mounted = useMounted();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), MINUTE / 2);
    return () => clearInterval(id);
  }, []);

  const parts = remaining(new Date(date).getTime(), now);

  return (
    <div
      className="flex justify-center gap-8"
      aria-label="Odpočítavanie do svadby"
    >
      {parts.map((part) => (
        <div key={part.label} className="min-w-14 text-center">
          <div className="text-3xl tabular-nums md:text-4xl">
            {mounted ? String(part.value).padStart(2, '0') : '–'}
          </div>
          <div className="text-wedding-muted text-[11px] tracking-[0.25em] uppercase">
            {part.label}
          </div>
        </div>
      ))}
    </div>
  );
}
