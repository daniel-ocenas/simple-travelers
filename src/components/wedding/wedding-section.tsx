import React from 'react';

interface WeddingSectionProps {
  id?: string;
  label?: string;
  className?: string;
  children: React.ReactNode;
}

export default function WeddingSection({
  id,
  label,
  className = '',
  children,
}: WeddingSectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`border-wedding-line border-t px-6 py-16 text-center md:py-20 ${className}`}
    >
      <div className="mx-auto max-w-xl">
        {label && (
          <h2 className="text-wedding-muted mb-8 text-sm tracking-[0.3em] uppercase">
            {label}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}
