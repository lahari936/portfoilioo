import { useReducedMotion } from 'framer-motion';

/**
 * Slow horizontal keyword strip. The list is rendered twice and translated by
 * exactly -50%, which makes the loop seamless without any JS.
 *
 * Under prefers-reduced-motion it renders as a static, wrapped row.
 */
export default function Marquee({ items }: { items: string[] }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-6 gap-y-2 px-5 py-5">
        {items.map((item) => (
          <li key={item} className="font-body text-xs uppercase tracking-label text-plum/65">
            {item}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="mask-fade-x overflow-hidden py-5" aria-hidden>
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex items-center">
            {items.map((item) => (
              <li key={`${copy}-${item}`} className="flex items-center">
                <span className="whitespace-nowrap px-6 font-body text-xs uppercase tracking-label text-plum/65">
                  {item}
                </span>
                <span className="h-1 w-1 rotate-45 bg-rose" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
