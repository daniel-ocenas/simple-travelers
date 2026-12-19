import { WeddingContact } from '@/data/wedding';

export default function RsvpContacts({
  deadline,
  contacts,
}: {
  deadline: string;
  contacts: readonly WeddingContact[];
}) {
  return (
    <div>
      <p className="mb-8 text-lg">
        Prosíme, potvrďte nám svoju účasť do
        <span className="font-wedding-script mt-2 block text-4xl">
          {deadline}
        </span>
      </p>
      <ul className="flex flex-col justify-center gap-6 sm:flex-row sm:gap-12">
        {contacts.map((contact) => (
          <li key={contact.name}>
            <p className="text-xl tracking-[0.15em] uppercase">
              {contact.name}
            </p>
            <a
              href={`tel:${contact.phone.replace(/\s/g, '')}`}
              className="text-wedding-muted hover:text-wedding-ink text-lg tabular-nums underline-offset-4 hover:underline"
            >
              {contact.phone}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
