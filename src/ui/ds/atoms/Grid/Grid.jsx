import { cx } from '../../cx.js';

const columnClasses = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5',
};

const gaps = {
  sm: 'gap-sm',
  md: 'gap-md',
  lg: 'gap-lg',
};

export default function Grid({ columns = 2, gap = 'md', className, children }) {
  return <div className={cx('grid', columnClasses[columns], gaps[gap], className)}>{children}</div>;
}
