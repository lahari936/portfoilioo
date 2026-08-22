import { useEffect, useState } from 'react';

type Options = {
  typeSpeed?: number;
  deleteSpeed?: number;
  holdTime?: number;
  /** When true the effect is skipped and the first phrase is shown whole. */
  disabled?: boolean;
};

/**
 * Types phrases out character by character, pauses, deletes, then moves to
 * the next phrase. Used for the cycling hero role text.
 */
export function useTypewriter(phrases: string[], options: Options = {}) {
  const { typeSpeed = 75, deleteSpeed = 40, holdTime = 1600, disabled = false } = options;

  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (disabled || phrases.length === 0) return;

    const current = phrases[index % phrases.length];

    // Finished typing: hold for a beat, then start deleting.
    if (!deleting && text === current) {
      const hold = window.setTimeout(() => setDeleting(true), holdTime);
      return () => window.clearTimeout(hold);
    }

    // Finished deleting: advance to the next phrase.
    if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
      return;
    }

    const tick = window.setTimeout(
      () => {
        setText((prev) =>
          deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
        );
      },
      deleting ? deleteSpeed : typeSpeed
    );

    return () => window.clearTimeout(tick);
  }, [text, deleting, index, phrases, typeSpeed, deleteSpeed, holdTime, disabled]);

  // Reduced motion: show the first phrase in full, no cursor churn.
  if (disabled) return { text: phrases[0] ?? '', isDeleting: false };

  return { text, isDeleting: deleting };
}
