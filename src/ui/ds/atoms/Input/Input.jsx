import { cx } from '../../cx.js';

export default function Input({ invalid = false, disabled = false, className, ...rest }) {
  return (
    <input
      disabled={disabled}
      aria-invalid={invalid || undefined}
      className={cx(
        'w-full rounded-md border bg-surface px-sm py-sm text-sm text-fg placeholder:text-muted',
        'focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50',
        invalid ? 'border-danger' : 'border-border',
        className,
      )}
      {...rest}
    />
  );
}
