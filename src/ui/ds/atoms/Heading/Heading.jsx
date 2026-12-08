import { cx } from '../../cx.js';

const levels = {
  1: 'text-3xl font-bold',
  2: 'text-2xl font-semibold',
  3: 'text-lg font-semibold',
};

export default function Heading({ level = 2, className, children }) {
  const Tag = `h${level}`;

  return <Tag className={cx('text-fg', levels[level], className)}>{children}</Tag>;
}
