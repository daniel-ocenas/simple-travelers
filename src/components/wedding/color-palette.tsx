import { WeddingPaletteColor } from '@/data/wedding';

export default function ColorPalette({
  colors,
}: {
  colors: readonly WeddingPaletteColor[];
}) {
  return (
    <ul className="flex flex-wrap justify-center gap-4">
      {colors.map((color) => (
        <li key={color.name} className="flex w-16 flex-col items-center gap-2">
          <span
            className={`h-11 w-11 rounded-full ${color.className}`}
            aria-hidden="true"
          />
          <span className="text-wedding-muted text-xs leading-tight">
            {color.name}
          </span>
        </li>
      ))}
    </ul>
  );
}
