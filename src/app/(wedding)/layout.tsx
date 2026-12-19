import { Cormorant_Garamond, Pinyon_Script } from 'next/font/google';
import React from 'react';

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-cormorant',
});

const pinyon = Pinyon_Script({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  display: 'swap',
  variable: '--font-pinyon',
});

export default function WeddingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${cormorant.variable} ${pinyon.variable} bg-wedding-paper font-wedding-serif text-wedding-ink min-h-screen w-full`}
    >
      {children}
    </div>
  );
}
