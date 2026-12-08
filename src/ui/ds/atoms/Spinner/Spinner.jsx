import { cx } from '../../cx.js';

const sizes = {
  sm: 'size-md',
  md: 'size-lg',
  lg: 'size-xl',
};

export default function Spinner({ size = 'md', label = 'Завантаження', className }) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cx('inline-block animate-spin rounded-full border-2 border-border border-t-primary', sizes[size], className)}
    />
  );
}
