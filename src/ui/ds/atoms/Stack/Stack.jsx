import { cx } from '../../cx.js';

const gaps = {
  none: 'gap-none',
  xs: 'gap-xs',
  sm: 'gap-sm',
  md: 'gap-md',
  lg: 'gap-lg',
  xl: 'gap-xl',
};

const aligns = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

const justifies = {
  start: 'justify-start',
  center: 'justify-center',
  between: 'justify-between',
  end: 'justify-end',
};

export default function Stack({
  as: Tag = 'div',
  direction = 'column',
  gap = 'md',
  align = 'stretch',
  justify = 'start',
  wrap = false,
  className,
  children,
}) {
  return (
    <Tag
      className={cx(
        'flex',
        direction === 'row' ? 'flex-row' : 'flex-col',
        gaps[gap],
        aligns[align],
        justifies[justify],
        wrap && 'flex-wrap',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
