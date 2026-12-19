export default function Heart({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 22"
      className={`mx-auto h-5 w-5 fill-none stroke-current ${className}`}
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <path d="M12 20.5C6 16 1.5 12.2 1.5 7.2 1.5 4 3.9 1.5 7 1.5c2.1 0 3.8 1.2 5 3 1.2-1.8 2.9-3 5-3 3.1 0 5.5 2.5 5.5 5.7 0 5-4.5 8.8-10.5 13.3Z" />
    </svg>
  );
}
