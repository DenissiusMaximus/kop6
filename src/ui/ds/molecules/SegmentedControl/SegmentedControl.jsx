import { cx } from '../../cx.js';

export default function SegmentedControl({ options, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="inline-flex overflow-hidden rounded-md border border-border">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          className={cx(
            'cursor-pointer px-md py-xs text-sm font-medium transition-colors',
            option.value === value ? 'bg-primary text-on-primary' : 'bg-surface text-fg hover:bg-surface-muted',
          )}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
