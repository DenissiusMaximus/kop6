import { cx } from '../../cx.js';

export default function Select({ options, invalid = false, disabled = false, className, ...rest }) {
  return (
    <select
      disabled={disabled}
      aria-invalid={invalid || undefined}
      className={cx(
        'w-full rounded-md border bg-surface px-sm py-sm text-sm text-fg',
        'focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50',
        invalid ? 'border-danger' : 'border-border',
        className,
      )}
      {...rest}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
