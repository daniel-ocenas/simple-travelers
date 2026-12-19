export default function Verse({ lines }: { lines: readonly string[] }) {
  return (
    <p className="text-base leading-relaxed tracking-[0.15em] uppercase md:text-lg">
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </p>
  );
}
