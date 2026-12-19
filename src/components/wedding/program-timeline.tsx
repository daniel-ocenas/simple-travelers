import { WeddingProgramBlock } from '@/data/wedding';

export default function ProgramTimeline({
  blocks,
}: {
  blocks: readonly WeddingProgramBlock[];
}) {
  return (
    <div className="space-y-12 text-left">
      {blocks.map((block) => (
        <div key={block.title}>
          <h3 className="mb-6 text-center text-2xl tracking-[0.12em] uppercase">
            {block.title}
          </h3>
          <ol className="border-wedding-taupe mx-auto max-w-sm border-l">
            {block.items.map((item) => (
              <li key={item.title} className="relative pb-6 pl-6 last:pb-0">
                <span
                  className={`bg-wedding-paper border-wedding-taupe absolute -left-[5px] h-2.5 w-2.5 rounded-full border ${item.time ? 'top-1.5' : 'top-2.5'}`}
                />
                {item.time && (
                  <p className="text-wedding-muted text-sm tracking-[0.15em] tabular-nums">
                    {item.time}
                  </p>
                )}
                <p className="text-xl">{item.title}</p>
                {item.description && (
                  <p className="text-wedding-muted text-base">
                    {item.description}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
