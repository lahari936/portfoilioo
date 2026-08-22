import { forwardRef } from 'react';
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Base = {
  label: string;
  error?: string;
};

type InputProps = Base & InputHTMLAttributes<HTMLInputElement> & { as?: 'input' };
type TextareaProps = Base & TextareaHTMLAttributes<HTMLTextAreaElement> & { as: 'textarea' };

const FIELD =
  'peer w-full rounded-soft border border-white/70 bg-white/60 px-4 pb-3 pt-6 font-body text-sm text-plum shadow-inset outline-none backdrop-blur transition-all duration-300 placeholder-transparent focus:border-blush focus:bg-white/85 focus:shadow-petal';

const LABEL =
  'pointer-events-none absolute left-4 top-4 origin-left font-body text-sm text-plum/50 transition-all duration-300 peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:tracking-wide peer-focus:text-blush-deep peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold';

/**
 * Text field whose label floats up on focus (or when the field has content).
 * The placeholder is intentionally a single space so the CSS
 * :placeholder-shown trick works without showing placeholder text.
 */
const FloatingField = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps | TextareaProps>(
  function FloatingField({ label, error, ...rest }, ref) {
    const isTextarea = rest.as === 'textarea';
    const { as: _as, ...fieldProps } = rest as { as?: string } & Record<string, unknown>;
    void _as;

    return (
      <div className="relative">
        {isTextarea ? (
          <textarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            placeholder=" "
            rows={5}
            className={`${FIELD} resize-none`}
            aria-invalid={Boolean(error)}
            {...(fieldProps as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            ref={ref as React.Ref<HTMLInputElement>}
            placeholder=" "
            className={FIELD}
            aria-invalid={Boolean(error)}
            {...(fieldProps as InputHTMLAttributes<HTMLInputElement>)}
          />
        )}

        <label className={LABEL} htmlFor={rest.id}>
          {label}
        </label>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-1.5 pl-1 font-body text-xs font-medium text-blush-deep"
              role="alert"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

export default FloatingField;
