import { cx } from '../../cx.js';

const tones = {
  default: 'text-fg',
  muted: 'text-muted',
  danger: 'text-danger',
};

const sizes = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg font-semibold',
};

export default function Text({ as: Tag = 'p', tone = 'default', size = 'md', className, children }) {
  return <Tag className={cx(tones[tone], sizes[size], className)}>{children}</Tag>;
}
