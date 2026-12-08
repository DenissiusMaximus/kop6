import { cx } from '../../cx.js';

export default function FormField({ label, hint, error, className, children }) {
  return (
    <label className={cx('flex flex-col gap-xs text-sm text-muted', className)}>
      <span className="font-medium">{label}</span>
      {children}
      {error && <span className="text-xs text-danger">{error}</span>}
      {!error && hint && <span className="text-xs text-muted">{hint}</span>}
    </label>
  );
}
