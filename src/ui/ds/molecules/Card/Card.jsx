import { cx } from '../../cx.js';
import Heading from '../../atoms/Heading/Heading.jsx';

const paddings = {
  sm: 'p-sm',
  md: 'p-lg',
};

export default function Card({ title, actions, padding = 'md', className, children }) {
  return (
    <section className={cx('rounded-lg border border-border bg-surface shadow-sm', paddings[padding], className)}>
      {(title || actions) && (
        <div className="mb-md flex flex-wrap items-center justify-between gap-sm">
          {title && <Heading level={3}>{title}</Heading>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}
